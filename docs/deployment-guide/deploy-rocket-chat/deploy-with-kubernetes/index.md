---
title: "Deploy with Kubernetes"
slug: /docs/deploy-with-kubernetes
custom_edit_url: null
---

# Deploy with Kubernetes
This guide shows you how to deploy Rocket.Chat on [Kubernetes](https://kubernetes.io/) with [Helm](https://helm.sh/). The [official Rocket.Chat Helm chart](https://github.com/RocketChat/helm-charts/tree/master/rocketchat) deploys a workspace designed for scalability, resilience, and high availability.

Rocket.Chat and its database run as separate parts of the deployment, so you can manage the database independently of the application. You set it up in three phases:

1.  **Set up MongoDB.** This guide uses the [MongoDB Kubernetes operator](https://github.com/mongodb/mongodb-kubernetes/tree/master/docs/mongodbcommunity) to run the database in your cluster. If you already have a MongoDB instance or use a managed service such as Atlas, skip to [Step 5](/docs/deploy-with-kubernetes#step-5-deploy-the-monitoring-stack).

2.  **Add monitoring.** Prometheus, Loki, and Grafana collect your workspace metrics and logs and show them in dashboards.

3.  **Deploy Rocket.Chat.** Once MongoDB and monitoring are running, [deploy Rocket.Chat and connect it to your database](/docs/deploy-with-kubernetes#step-7-deploy-rocketchat).

:::note

If you use the bundled setup with the internal MongoDB chart, see [Moving from Bitnami to Official MongoDB Chart](https://forums.rocket.chat/t/action-required-helm-chart-moving-from-bitnami-to-official-mongodb-chart/22679) on the Rocket.Chat forum for migration steps.

:::

In this guide, you'll learn how to:

- [Deploy Rocket.Chat on Kubernetes](/docs/deploy-with-kubernetes#prerequisites)

- [Configure your deployment with Helm values](/docs/deploy-with-kubernetes#configure-your-deployment)

- [Update Rocket.Chat, MongoDB, and the Helm chart](/docs/deploy-with-kubernetes#update-your-deployment)

- [Check, troubleshoot, and uninstall your deployment](/docs/deploy-with-kubernetes#manage-your-deployment)

## Prerequisites {#prerequisites}

You should be comfortable running `kubectl` and `helm` commands. Before you start, check that your server meets the [server requirements](/docs/deploy-with-kubernetes#server-requirements) and that your cluster has the [Kubernetes resources](/docs/deploy-with-kubernetes#kubernetes-resource-requirements) this guide relies on.

### Server requirements {#server-requirements}

- A domain name that points to your server's external IP address.

- A running Kubernetes cluster on a currently supported Kubernetes version, with kubectl configured to access it. For the list of supported versions, see [Kubernetes releases](https://kubernetes.io/releases/). This guide was tested on K3s v1.37.

- The latest Helm 3 release.

- A firewall that allows HTTP (port 80) and HTTPS (port 443). Let's Encrypt connects on port 80 to verify your domain before it issues a certificate.

### Kubernetes resource requirements {#kubernetes-resource-requirements}

Before you deploy, make sure your cluster has the following resources: a StorageClass for persistent storage, an ingress controller for external traffic, and cert-manager with a ClusterIssuer for TLS certificates.

:::warning

Treat these examples as a starting point and adapt them to your environment.

:::

1.  **StorageClass**: A [StorageClass](https://kubernetes.io/docs/concepts/storage/storage-classes/) provisions the persistent volumes (PVs) that MongoDB uses to store data. To see which StorageClasses your cluster has, run:

    ```
    kubectl get storageclass
    ```

    Note the name of the StorageClass you want to use. You'll add it to the database configuration in [Step 3](/docs/deploy-with-kubernetes#step-3-configure-database-secrets-and-replica-set).

    @@ADM_OPEN note@@

    The [Rocket.Chat Helm chart](https://github.com/RocketChat/helm-charts/tree/master/rocketchat) requires your Kubernetes cluster to support dynamic persistent volume (PV) provisioning. Some local distributions include a default StorageClass, for example K3s includes `local-path`. If the command returns nothing, your cluster has no storage provisioner. In that case, either connect to an external MongoDB instance or install a compatible local storage provisioner.

    @@ADM_CLOSE@@

2.  **Ingress Controller**: An [Ingress Controller](https://kubernetes.io/docs/concepts/services-networking/ingress-controllers/) routes external traffic for your domain to the Rocket.Chat services. This guide uses Traefik as an example.

    @@ADM_OPEN note@@

    K3s already installs Traefik. Either use the bundled Traefik and skip the steps below, or install K3s with `--disable traefik` before you continue.

    @@ADM_CLOSE@@

    1.  Add the Traefik Helm repository:

        ```
        helm repo add traefik https://traefik.github.io/charts
        helm repo update
        ```

    2.  Install Traefik:

        ```
        helm install traefik traefik/traefik \
          --namespace traefik \
          --create-namespace
        ```

    3.  Check that the Traefik service has an external IP address:

        ```
        kubectl get svc -n traefik
        ```

        On some clusters, such as a single-node K3s server in the cloud, `EXTERNAL-IP` shows the node's private IP address. If so, point your domain to the server's public IP address.

3.  **TLS certificate manager**: If you don't have a valid TLS certificate, install cert-manager to manage certificates from Let's Encrypt automatically.

    1.  Install [cert-manager](https://cert-manager.io/docs/installation/kubectl/#1-install-from-the-cert-manager-release-manifest):

        ```
        kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/v1.21.3/cert-manager.yaml
        ```

    2.  Check that the cert-manager pods are running:

        ```
        kubectl get all -n cert-manager
        ```

4.  **ClusterIssuer**: cert-manager uses a [ClusterIssuer](https://cert-manager.io/docs/concepts/issuer/) to issue certificates for the whole cluster. This guide configures a ClusterIssuer for Let's Encrypt.

    1.  Create a `clusterissuer.yaml` file with the following content:

        ```
        apiVersion: cert-manager.io/v1
        kind: ClusterIssuer
        metadata:
          name: production-cert-issuer  # Set your preferred name
        spec:
          acme:
            server: https://acme-v02.api.letsencrypt.org/directory
            email: user01@mycompany.com   # Replace with your email
            privateKeySecretRef:
              name: cert-manager-secret-production # Set your preferred name
            solvers:
            - http01:
                ingress:
                  class: traefik
        ```

        Replace `user01@mycompany.com` with your email address. You can also rename `metadata.name` and `privateKeySecretRef.name`.

    2.  Create the ClusterIssuer:

        ```
        kubectl apply -f clusterissuer.yaml
        ```

        If this command fails with `failed calling webhook "webhook.cert-manager.io"`, cert-manager isn't ready to accept requests yet. Wait a minute and run the command again.

    3.  Check that the ClusterIssuer is ready and its secret exists:

        ```
        kubectl get clusterissuer
        kubectl get secret -n cert-manager
        ```

        After about a minute, the ClusterIssuer shows `READY` as `True`.

------------------------------------------------------------------------

## Step 1: Add the Helm chart repositories {#step-1-add-the-helm-chart-repositories}

Add the official [Rocket.Chat](https://github.com/RocketChat/helm-charts/tree/master/rocketchat) and [MongoDB](https://github.com/mongodb/helm-charts) Helm repositories so Helm can find their charts:

```
helm repo add mongodb https://mongodb.github.io/helm-charts
helm repo add rocketchat https://rocketchat.github.io/helm-charts
helm repo update
```

Helm confirms each repository it adds.

## Step 2: Install the MongoDB Kubernetes operator {#step-2-install-mongodb-kubernetes-operator}

The [MongoDB Kubernetes operator](https://github.com/mongodb/mongodb-kubernetes/tree/master/docs/mongodbcommunity) runs MongoDB for you. It creates the database pods, adds or removes members when you scale, and restarts members during updates.

1.  Create a namespace for your deployment:

    ```
    kubectl create namespace rocketchat
    ```

    @@ADM_OPEN note@@

    This guide uses the `rocketchat` namespace. If you choose another name, replace `rocketchat` in every command that follows.

    @@ADM_CLOSE@@

2.  Install the operator:

    ```
    helm install mongodb-kubernetes-operator mongodb/mongodb-kubernetes \
      -n rocketchat
    ```

    @@ADM_OPEN note@@

    The operator chart installs and manages its own custom resource definitions (CRDs). Don't install them separately.

    @@ADM_CLOSE@@

3.  Wait until the operator is ready:

    ```
    kubectl rollout status deployment/mongodb-kubernetes-operator \
      -n rocketchat \
      --timeout=300s
    ```

    When the operator is ready, the output ends with `successfully rolled out`.

## Step 3: Configure database secrets and replica set {#step-3-configure-database-secrets-and-replica-set}

In this step, you create two files: one with the passwords MongoDB and Rocket.Chat use, and one that describes your MongoDB [replica set](https://www.mongodb.com/docs/kubernetes/current/reference/k8s-operator-specification/). The operator reads both and creates the database.

1.  Create a `mongodb-secrets.yaml` file with the passwords for the database administrator, the Rocket.Chat database user, and the metrics endpoint:

    ```
    ---
    apiVersion: v1
    kind: Secret
    metadata:
      namespace: rocketchat
      name:  mongodb-admin-password
    type: Opaque
    stringData:
      password: <your-secure-admin-password>
    ---
    apiVersion: v1
    kind: Secret
    metadata:
      namespace: rocketchat
      name: mongodb-rocketchat-password
    type:  Opaque
    stringData:
      password: <your-secure-rocketchat-password>
    ---
    apiVersion: v1
    kind: Secret
    metadata:
      namespace: rocketchat
      name: metrics-endpoint-password
    type:  Opaque
    stringData:
      password: <your-secure-prometheus-password>
    ---
    apiVersion: v1
    kind: Secret
    metadata:
      namespace: rocketchat
      name: admin-scram-credentials
    type:  Opaque
    stringData: 
      username: admin
      password: <your-secure-admin-password>
    ---
    apiVersion: v1
    kind: Secret
    metadata:
      namespace: rocketchat
      name: rocketchat-scram-credentials
    type: Opaque
    stringData:
      username: rocketchat
      password: <your-secure-rocketchat-password>
    ```

    Replace each placeholder with a strong password. The admin and Rocket.Chat passwords each appear twice, so use the same value both times:

    - `<your-secure-admin-password>`: the MongoDB administrator.

    - `<your-secure-rocketchat-password>`: the user Rocket.Chat connects with.

    - `<your-secure-prometheus-password>`: the metrics endpoint.

2.  Apply the secrets:

    ```
    kubectl apply -f mongodb-secrets.yaml
    ```

3.  Create a `mongodb-community.yaml` file. Choose a single-node or multi-node ReplicaSet, depending on your needs:

#### Single-node ReplicaSet

```
apiVersion: mongodbcommunity.mongodb.com/v1
kind: MongoDBCommunity
metadata: 
  name: mongodb
  namespace: rocketchat
spec:
  members:  1 
  type: ReplicaSet
  version: "8.0.0"
  security:
    authentication: 
      modes:  ["SCRAM"]
    tls:
      enabled: false
  users:
  - name:  admin
    db:  admin
    passwordSecretRef: 
      name: mongodb-admin-password
    scramCredentialsSecretName: admin-scram-credentials
    roles:
    - name: root
      db: admin
  - name: rocketchat
    db: rocketchat
    passwordSecretRef:
      name:  mongodb-rocketchat-password
    scramCredentialsSecretName: rocketchat-scram-credentials
    roles:
    - name: readWrite
      db: rocketchat
  prometheus:
    username:  prometheus-username
    passwordSecretRef:
      name: metrics-endpoint-password
  statefulSet:
    spec:
      volumeClaimTemplates:
      - metadata:
          name: data-volume
        spec:
          accessModes: ["ReadWriteOnce"]
          storageClassName: <your-storage-class>
          resources:
            requests:
              storage: 50Gi
      template:
        spec:
          containers:
          - name: mongod
            resources:
              limits:
                cpu:  1500m
                memory:  1Gi       #Configure the limits memory as required
              requests:
                cpu: 500m
                memory: 1Gi        #Configure the requests memory as required
```

- Replace `<your-storage-class>` with the StorageClass name you noted earlier.

#### Multi-node ReplicaSet

```
apiVersion: mongodbcommunity.mongodb.com/v1
kind: MongoDBCommunity
metadata: 
  name: mongodb
  namespace: rocketchat
spec:
  members:  3    #Set your desired number of replicaSet
  type: ReplicaSet
  version: "8.0.0"
  security:
    authentication: 
      modes:  ["SCRAM"]
    tls:
      enabled: false
  users:
  - name:  admin
    db:  admin
    passwordSecretRef: 
      name: mongodb-admin-password
    scramCredentialsSecretName: admin-scram-credentials
    roles:
    - name: root
      db: admin
  - name: rocketchat
    db: rocketchat
    passwordSecretRef:
      name:  mongodb-rocketchat-password
    scramCredentialsSecretName: rocketchat-scram-credentials
    roles:
    - name: readWrite
      db: rocketchat
  prometheus:
    username:  prometheus-username
    passwordSecretRef:
      name: metrics-endpoint-password
  statefulSet:
    spec:
      volumeClaimTemplates:
      - metadata:
          name: data-volume
        spec:
          accessModes: ["ReadWriteOnce"]
          storageClassName: <your-storage-class>
          resources:
            requests:
              storage: 50Gi
      template:
        spec:
          containers:
          - name: mongod
            resources:
              limits:
                cpu:  1500m
                memory:  6Gi       #Configure the limits memory as required
              requests:
                cpu: 500m
                memory: 3Gi        #Configure the requests memory as required
```

- Replace `<your-storage-class>` with the StorageClass name you noted earlier.

- Set `spec.members` to the number of members you want.

- Adjust `limits.memory` and `requests.memory` to fit your workspace.

1.  Create the replica set:

    ```
    kubectl apply -f mongodb-community.yaml
    ```

    @@ADM_OPEN note@@

    Along with the 50Gi `data-volume`, the operator creates a small `logs-volume` PVC for each member and a few internal secrets. You'll see them in `kubectl get pvc` and `kubectl get secrets`. They're expected.

    @@ADM_CLOSE@@

## Step 4: Verify the MongoDB deployment {#step-4-verify-the-mongodb-deployment}

Before you deploy Rocket.Chat, confirm that MongoDB is healthy and reachable.

1.  Wait for the MongoDB pods to become ready:

    ```
    kubectl wait --for=condition=ready pod -l app=mongodb-svc \
      -n rocketchat \
      --timeout=300s
    ```

    It can take the operator a minute to create the pods. If you see `error: no matching resources found`, wait a moment and run the command again.

2.  Check that the MongoDB pods are running:

    ```
    kubectl get pods -n rocketchat | grep mongodb
    ```

3.  Check that the MongoDB service can reach the pods:

    ```
    kubectl get endpoints mongodb-svc -n rocketchat
    ```

    The output lists the IP address of each MongoDB pod. If it's empty, the service selector may not match the pod labels. See the [Kubernetes Deployment FAQ](/docs/kubernetes-deployment-faq) for how to fix this.

    @@ADM_OPEN note@@

    On Kubernetes v1.33 and later, this command also warns that v1 Endpoints is deprecated. You can ignore the warning.

    @@ADM_CLOSE@@

### Validate MongoDB health {#validate-mongodb-health}

Use the tab that matches the replica set you created in Step 3.

#### Single-node ReplicaSet

Ping the database to check that it responds:

```
kubectl exec -it mongodb-0 -n rocketchat -- \
  mongosh admin --eval "db.adminCommand('ping')"
```

A healthy database returns output that includes `ok: 1`. You may also see `Defaulted container "mongod"` and a warning that mongosh can't create its `.mongodb` folder. Both are harmless. If `ok: 1` is missing, fix MongoDB before you continue.

#### Multi-node ReplicaSet

1.  Ping the database to check that it responds:

    ```
    kubectl exec -it mongodb-0 -n rocketchat -- \
      mongosh admin --eval "db.adminCommand('ping')"
    ```

    A healthy database returns output that includes `ok: 1`. You may also see `Defaulted container "mongod"` and a warning that mongosh can't create its `.mongodb` folder. Both are harmless. If `ok: 1` is missing, fix MongoDB before you continue.

2.  Check that all members of the replica set are in sync:

    ```
    kubectl exec -it mongodb-0 -n rocketchat -- mongosh admin \
      -u admin \
      -p $(kubectl get secret mongodb-admin-password -n rocketchat -o jsonpath='{.data.password}' | base64 -d) \
      --eval "rs.status()"
    ```

    The output lists every member: one `PRIMARY` and the rest `SECONDARY`.

### Build the MongoDB connection string {#build-the-mongodb-connection-string}

Rocket.Chat finds and logs in to MongoDB with a connection string. Build it now and keep it for [Step 6](/docs/deploy-with-kubernetes#step-6-configure-rocketchat).

1.  Read the Rocket.Chat user's password from its secret and print the connection string:

    ```
    MONGO_PASSWORD=$(kubectl get secret mongodb-rocketchat-password \
      -n rocketchat -o jsonpath='{.data.password}' | base64 -d)
    echo "MongoDB URI:"
    echo "mongodb://rocketchat:${MONGO_PASSWORD}@mongodb-0.mongodb-svc.rocketchat.svc.cluster.local:27017/rocketchat?authSource=rocketchat&replicaSet=mongodb"
    ```

    The result looks like this:

    ```
    mongodb://rocketchat:testrc123@mongodb-0.mongodb-svc.rocketchat.svc.cluster.local:27017/rocketchat?authSource=rocketchat&replicaSet=mongodb
    ```

2.  Save the connection string. You'll use it to [connect Rocket.Chat to the database](/docs/deploy-with-kubernetes#step-6-configure-rocketchat) in Step 6.

**Multi-node replica set:** the connection string must list every member, separated by commas, before the database name. For example, with 3 members:

```
mongodb://rocketchat:<password>@mongodb-0.mongodb-svc.rocketchat.svc.cluster.local:27017,mongodb-1.mongodb-svc.rocketchat.svc.cluster.local:27017,mongodb-2.mongodb-svc.rocketchat.svc.cluster.local:27017/rocketchat?authSource=rocketchat&replicaSet=mongodb
```

To get the list of members from your cluster, run:

```
kubectl get mongodbcommunity mongodb -n rocketchat -o jsonpath='{.status.mongoUri}'
```

The output has the hosts only. Add the user, password, database, and options as shown in the example.

## Step 5: Deploy the monitoring stack {#step-5-deploy-the-monitoring-stack}

The Rocket.Chat monitoring chart installs three tools: Prometheus collects metrics, Loki collects logs, and Grafana shows both in dashboards.

1.  Create a `values-monitoring.yaml` file with the following configuration:

    ```
    ingress:
      enabled: true
      ingressClassName: "traefik" # Specify the installed ingress controller in the K8s cluster
      tls: true
      grafana:
        enabled: true
        host: "domain.xyz"
        path: "/grafana"
    ```

    1.  Set `ingressClassName` to the ingress controller in your cluster.

    2.  Replace `domain.xyz` with your domain name. Grafana opens at this domain under `/grafana`.

2.  Install the monitoring stack:

    ```
    helm install monitoring -f values-monitoring.yaml rocketchat/monitoring -n rocketchat
    ```

    Helm prints the release details with `STATUS: deployed`.

## Step 6: Configure Rocket.Chat {#step-6-configure-rocketchat}

With database and monitoring stack running, the next step is to define how Rocket.Chat should run in your cluster. These configuration values control image versions, ingress, TLS, and service behavior.

1.  Create a `values.yaml` file with the following content:

    ```
    image:
      pullPolicy: IfNotPresent
      repository: registry.rocket.chat/rocketchat/rocket.chat
      tag: <release> # Set the Rocket.Chat release

    mongodb:
      enabled: false

    externalMongodbUrl: "<enter-external-mongodb-uri>"

    microservices:
      enabled: true
    replicaCount: 1

    host: <domain.xyz>

    ingress:
      enabled: true
      ingressClassName: traefik
      annotations:
        cert-manager.io/cluster-issuer: production-cert-issuer
      tls:
        - secretName: rckube
          hosts:
            - <domain.xyz>
    nats:
      cluster:
        name: rocketchat-nats-cluster
    ```

    Update the values for your environment:

    1.  **Version:** replace `<release>` with the [Rocket.Chat release](https://github.com/RocketChat/Rocket.Chat/releases) you want. Always set this value. Without it, the chart installs its own default version, which can be older than the latest release.

    2.  **Database:** replace `<enter-external-mongodb-uri>` with the connection string you saved in [Step 4](/docs/deploy-with-kubernetes#build-the-mongodb-connection-string).

    3.  **Domain:** replace both `<domain.xyz>` values with your domain name.

    4.  **Ingress:** set `ingressClassName` to your ingress controller.

    5.  **TLS:** if you set up cert-manager, set the annotation to your ClusterIssuer name and choose a `secretName` for the certificate. If you already have a certificate or don't use TLS, remove `annotations` and `tls`.

    6.  **Other settings:** see [Configure your deployment](/docs/deploy-with-kubernetes#configure-your-deployment).

:::note

This configuration runs one replica of Rocket.Chat and of each microservice, which suits [Community workspaces](/docs/our-plans#community-workspaces). To handle more users, see [Scaling Rocket.Chat with Microservices](/docs/microservices).

:::

## Step 7: Deploy Rocket.Chat {#step-7-deploy-rocketchat}

With your settings in place, install Rocket.Chat and check that it starts.

1.  Install Rocket.Chat:

    ```
    helm install rocketchat -f values.yaml rocketchat/rocketchat -n rocketchat
    ```

    Helm prints the release details with `STATUS: deployed`.

2.  Wait until Rocket.Chat is ready:

    ```
    kubectl rollout status deployment/rocketchat-rocketchat \
      -n rocketchat \
      --timeout=300s
    ```

3.  Check that all pods are running:

    ```
    kubectl get pods -n rocketchat
    ```

    Every pod shows `Running` in the `STATUS` column. Which pods you see depends on your configuration.

    @@ADM_OPEN note@@

    Microservice pods such as `ddp-streamer` may restart once or twice while the main Rocket.Chat pod starts. This is expected if they then remain `Running`.

    @@ADM_CLOSE@@

4.  Check the logs to confirm that Rocket.Chat started:

    ```
    kubectl logs deployment/rocketchat-rocketchat -n rocketchat | grep -A 15 "SERVER RUNNING"
    ```

    The `SERVER RUNNING` block shows the Rocket.Chat version, the MongoDB version, and your site URL.

:::note

If you run into problems, see the [Kubernetes Deployment FAQ](/docs/kubernetes-deployment-faq).

:::

## Step 8: Access your Rocket.Chat workspace {#step-8-access-your-rocketchat-workspace}

Within a few minutes, your workspace is available at your domain, for example `https://domain.xyz`.

Open it in your browser and complete the [setup wizard](/docs/complete-the-setup-wizard). During setup, you register your workspace with the Rocket.Chat [Cloud portal](/docs/rocketchat-cloud), where you manage your subscription.

### Access monitoring dashboard {#access-monitoring-dashboard}

Grafana is available at the [path you set](/docs/deploy-with-kubernetes#step-5-deploy-the-monitoring-stack) in Step 5, for example `https://domain.xyz/grafana`. Log in with the default credentials:

- User: `admin`

- Password: `admin`

Grafana asks you to choose a new password the first time you log in.

To learn what you can monitor, see [Monitor Workspace Logs and Metrics](/docs/access-workspace-logs).

## Step 9: Configure file storage {#step-9-configure-file-storage}

By default, Rocket.Chat stores uploaded files in MongoDB using GridFS. GridFS requires no extra setup, but it increases the database load and doesn't scale well for production workspaces. For production, use an object storage service instead, such as [Amazon S3](/docs/file-storage#configure-amazon-s3-file-storage), [Google Cloud Storage (GCS)](/docs/file-storage#configure-google-cloud-storage), or [MinIO](https://docs.rocket.chat/docs/minio).

To set it up, see [File Storage](/docs/file-storage).

## Next steps {#next-steps}

To continue setting up your workspace, see:

- [User Guides](/docs/user-guide): Learn the basics of your account, the types of rooms, and how to communicate with others.

- [Workspace Administration](/docs/administrators-guide): Manage your workspace settings as an administrator or owner.

- [Marketplace](/docs/rocketchat-marketplace): Add apps that extend your workspace.

------------------------------------------------------------------------

## Configure your deployment {#configure-your-deployment}

The [Rocket.Chat Helm chart](https://github.com/RocketChat/helm-charts/tree/master/rocketchat) reads all deployment settings from your `values.yaml` file. To change a setting, edit the file, then apply it with `helm upgrade`:

```
helm upgrade rocketchat -f values.yaml rocketchat/rocketchat -n rocketchat
```

Helm then replaces the Rocket.Chat pods with a rolling update.

### Helm chart parameters {#helm-chart-parameters}

These tables list the parameters you're most likely to change. Defaults come from the chart's `values.yaml` file. *Not set* means the key is missing or commented out in that file.

#### Image, host, and replicas {#image-host-and-replicas}

|                               |                                                                                                                                                                                         |                                               |
|-------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------|
| Parameter                     | Description                                                                                                                                                                             | Default                                       |
| `image.repository`            | Image repository.                                                                                                                                                                       | `registry.rocket.chat/rocketchat/rocket.chat` |
| `image.tag`                   | Rocket.Chat release to deploy. If not set, the chart deploys its default app version, which can be older than the latest release. Set this to pin your workspace to a specific release. | *Not set*                                     |
| `image.pullPolicy`            | Image pull policy.                                                                                                                                                                      | `IfNotPresent`                                |
| `host`                        | Hostname for Rocket.Chat. The ingress also uses this value when it is enabled.                                                                                                          | *Not set*                                     |
| `replicaCount`                | Number of Rocket.Chat replicas to run.                                                                                                                                                  | `1`                                           |
| `minAvailable`                | Minimum number or percentage of pods that must stay scheduled.                                                                                                                          | `1`                                           |
| `podDisruptionBudget.enabled` | Creates a PodDisruptionBudget for the Rocket.Chat deployment.                                                                                                                           | `true`                                        |

#### Database {#database}

|                         |                                                                                                                |           |
|-------------------------|----------------------------------------------------------------------------------------------------------------|-----------|
| Parameter               | Description                                                                                                    | Default   |
| `mongodb.enabled`       | Deploys the bundled MongoDB chart. Set to `false` when you connect to an external MongoDB, as this guide does. | `true`    |
| `externalMongodbUrl`    | Connection string for an external MongoDB.                                                                     | *Not set* |
| `existingMongodbSecret` | Name of an existing secret that contains the MongoDB connection string.                                        | `""`      |

#### Microservices {#microservices}

|                                        |                                                                          |         |
|----------------------------------------|--------------------------------------------------------------------------|---------|
| Parameter                              | Description                                                              | Default |
| `microservices.enabled`                | Runs Rocket.Chat as [microservices](/docs/microservices).                | `true`  |
| `microservices.presence.replicas`      | Replicas for the presence service.                                       | `1`     |
| `microservices.ddpStreamer.replicas`   | Replicas for the DDP streamer service.                                   | `1`     |
| `microservices.account.replicas`       | Replicas for the account service.                                        | `1`     |
| `microservices.authorization.replicas` | Replicas for the authorization service.                                  | `1`     |
| `nats.cluster.replicas`                | Replicas for the NATS cluster that the microservices use to communicate. | `2`     |

#### Ingress and service {#ingress-and-service}

|                            |                                                                                                                            |             |
|----------------------------|----------------------------------------------------------------------------------------------------------------------------|-------------|
| Parameter                  | Description                                                                                                                | Default     |
| `ingress.enabled`          | Creates an ingress when set to `true`.                                                                                     | `false`     |
| `ingress.ingressClassName` | Ingress class of the ingress controller in your cluster.                                                                   | *Not set*   |
| `ingress.pathType`         | Path type for the ingress resource.                                                                                        | `Prefix`    |
| `ingress.annotations`      | Annotations for the ingress, such as the cert-manager ClusterIssuer.                                                       | `{}`        |
| `ingress.path`             | Path of the ingress.                                                                                                       | `/`         |
| `ingress.tls`              | List of [IngressTLS](https://kubernetes.io/docs/reference/kubernetes-api/service-resources/ingress-v1/#IngressSpec) items. | `[]`        |
| `service.type`             | Kubernetes service type.                                                                                                   | `ClusterIP` |
| `service.port`             | Service port.                                                                                                              | `80`        |
| `service.nodePort`         | Node port to use when `service.type` is `NodePort`.                                                                        | *Not set*   |
| `service.annotations`      | Annotations for the Rocket.Chat service.                                                                                   | `{}`        |
| `service.labels`           | Additional labels for the Rocket.Chat service.                                                                             | `{}`        |

#### Scheduling and resources {#scheduling-and-resources}

|                              |                                                                                                                                                                                               |                          |
|------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------|
| Parameter                    | Description                                                                                                                                                                                   | Default                  |
| `resources`                  | Pod resource requests and limits.                                                                                                                                                             | *Not set*                |
| `podAntiAffinity`            | Controls whether Rocket.Chat replicas can run on the same node. `soft` prefers separate nodes without guaranteeing it. `hard` requires separate nodes. An empty value disables anti-affinity. | `""`                     |
| `podAntiAffinityTopologyKey` | Topology key used when anti-affinity is enabled, for example `topology.kubernetes.io/zone`.                                                                                                   | `kubernetes.io/hostname` |
| `affinity`                   | Custom [affinity rules](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/) for the Rocket.Chat pods.                                                                   | `{}`                     |
| `podLabels`                  | Additional labels for the Rocket.Chat pods.                                                                                                                                                   | `{}`                     |
| `podAnnotations`             | Additional annotations for the Rocket.Chat pods.                                                                                                                                              | `{}`                     |

#### Storage {#storage}

|                             |                                                                                                                                                     |                 |
|-----------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------|-----------------|
| Parameter                   | Description                                                                                                                                         | Default         |
| `persistence.enabled`       | Stores Rocket.Chat data on a persistent volume claim (PVC). You don't need this when you use the default [GridFS](/docs/file-storage) file storage. | `false`         |
| `persistence.storageClass`  | Storage class of the PVC.                                                                                                                           | *Not set*       |
| `persistence.accessMode`    | Access mode of the PVC.                                                                                                                             | `ReadWriteOnce` |
| `persistence.size`          | Size of the PVC.                                                                                                                                    | `8Gi`           |
| `persistence.existingClaim` | Name of an existing PVC to use.                                                                                                                     | *Not set*       |
| `extraVolumes`              | Extra volumes, for example to add certificates or other files.                                                                                      | *Not set*       |
| `extraVolumeMounts`         | Mount paths for `extraVolumes` inside the container.                                                                                                | *Not set*       |

#### Security {#security}

|                             |                                                                                                                       |           |
|-----------------------------|-----------------------------------------------------------------------------------------------------------------------|-----------|
| Parameter                   | Description                                                                                                           | Default   |
| `securityContext.runAsUser` | User ID the pod runs as. See [Upgrade to Helm chart 7.0.0](/docs/deploy-with-kubernetes#upgrading-to-helm-chart-700). | `65533`   |
| `securityContext.fsGroup`   | File system group for the pod.                                                                                        | `65533`   |
| `serviceAccount.create`     | Creates a ServiceAccount.                                                                                             | `true`    |
| `serviceAccount.name`       | Name of the ServiceAccount. If not set and `serviceAccount.create` is `true`, the chart generates a name.             | *Not set* |

#### Health checks {#health-checks}

|                                      |                                                  |         |
|--------------------------------------|--------------------------------------------------|---------|
| Parameter                            | Description                                      | Default |
| `livenessProbe.enabled`              | Turns the liveness probe on or off.              | `true`  |
| `livenessProbe.initialDelaySeconds`  | Delay before the first liveness probe.           | `60`    |
| `livenessProbe.periodSeconds`        | Interval between liveness probes.                | `15`    |
| `livenessProbe.timeoutSeconds`       | Seconds before a liveness probe times out.       | `5`     |
| `livenessProbe.failureThreshold`     | Consecutive failures before the probe fails.     | `3`     |
| `livenessProbe.successThreshold`     | Consecutive successes before the probe succeeds. | `1`     |
| `readinessProbe.enabled`             | Turns the readiness probe on or off.             | `true`  |
| `readinessProbe.initialDelaySeconds` | Delay before the first readiness probe.          | `10`    |
| `readinessProbe.periodSeconds`       | Interval between readiness probes.               | `15`    |
| `readinessProbe.timeoutSeconds`      | Seconds before a readiness probe times out.      | `5`     |
| `readinessProbe.failureThreshold`    | Consecutive failures before the probe fails.     | `3`     |
| `readinessProbe.successThreshold`    | Consecutive successes before the probe succeeds. | `1`     |

#### Metrics {#metrics}

|                              |                                                                                                      |             |
|------------------------------|------------------------------------------------------------------------------------------------------|-------------|
| Parameter                    | Description                                                                                          | Default     |
| `prometheusScraping.enabled` | Exposes the `/metrics` endpoint for Prometheus.                                                      | `true`      |
| `prometheusScraping.port`    | Port for Rocket.Chat metrics.                                                                        | `9100`      |
| `prometheusScraping.msPort`  | Port for microservices metrics.                                                                      | `9458`      |
| `serviceMonitor.enabled`     | Creates ServiceMonitor resources for the Prometheus Operator. Requires `prometheusScraping.enabled`. | `false`     |
| `serviceMonitor.intervals`   | Scrape intervals.                                                                                    | `[30s]`     |
| `serviceMonitor.ports`       | Port names that expose metrics.                                                                      | `[metrics]` |

#### Email, license, and registration {#email-license-and-registration}

|                     |                                                                         |           |
|---------------------|-------------------------------------------------------------------------|-----------|
| Parameter           | Description                                                             | Default   |
| `smtp.enabled`      | Sends email through SMTP.                                               | `false`   |
| `smtp.username`     | SMTP account username.                                                  | *Not set* |
| `smtp.password`     | SMTP account password.                                                  | *Not set* |
| `smtp.host`         | SMTP server hostname.                                                   | *Not set* |
| `smtp.port`         | SMTP server port.                                                       | `587`     |
| `license`           | Contents of your license file, if you have one.                         | *Not set* |
| `registrationToken` | Registration token for [Rocket.Chat Cloud](https://cloud.rocket.chat/). | *Not set* |

:::note

For every available parameter, see the chart's [values.yaml file](https://github.com/RocketChat/helm-charts/blob/master/rocketchat/values.yaml) on GitHub.

:::

### Set environment variables {#set-rocketchat-deployment-environment-variable-on-kubernetes}

[Environment variables](/docs/deployment-environment-variables) let you set workspace options when Rocket.Chat starts. On Kubernetes, you add them to `values.yaml`:

1.  Open your `values.yaml` file:

    ```
    nano values.yaml
    ```

2.  Add an `extraEnv` section with the variable. For example, to set the SMTP host:

    ```
    extraEnv:
     - name: OVERWRITE_SETTING_SMTP_Host
       value: "my.smtp.server.com"
    ```

3.  Apply the change:

    ```
    helm upgrade rocketchat -f values.yaml rocketchat/rocketchat -n rocketchat
    ```

4.  Check the setting in your workspace. For this example, go to **Manage → Workspace → Settings → Email → SMTP**. **Host** shows `my.smtp.server.com`.

For the full list of variables, see [Deployment Environment Variables](/docs/deployment-environment-variables).

### Scale your deployment {#scale-your-deployment}

To run more than one replica of Rocket.Chat or of individual microservices, see [Scaling Rocket.Chat with Microservices](/docs/microservices).

#### Scale MongoDB replicas {#scale-mongodb-replicas}

The MongoDB operator manages the members of your replica set. To add or remove members, update the member count on the `MongoDBCommunity` resource, and the operator applies the change.

1.  Set the number of members:

    ```
    kubectl patch mongodbcommunity mongodb -n rocketchat \
      --type='json' -p='[{"op": "replace", "path": "/spec/members", "value": <replica-set-number>}]'
    ```

    Replace `<replica-set-number>` with the number of members you want. The operator adds new members one at a time.

2.  Check that the new pods are running and the resource shows `Running`:

    ```
    kubectl get pods -n rocketchat
    kubectl get mongodbcommunity -n rocketchat
    ```

3.  Update `externalMongodbUrl` in `values.yaml` so it lists every member (see [Build the MongoDB connection string](/docs/deploy-with-kubernetes#build-the-mongodb-connection-string)). Then apply the change with `helm upgrade`.

------------------------------------------------------------------------

## Update your deployment {#update-your-deployment}

### Update Rocket.Chat {#updating-rocketchat-on-kubernetes}

:::warning

Before you update, read the [general guidelines for updating Rocket.Chat](/docs/guidelines-for-updating-rocketchat).

:::

To update your workspace to a new Rocket.Chat release:

1.  In `values.yaml`, set `image.tag` to the release you want:

    ```
    image:
      tag: <release>
    ```

    Replace `<release>` with the release number. To find available releases, see [Rocket.Chat release notes](/docs/rocketchat-release-notes).

2.  Apply the update:

    ```
    helm upgrade rocketchat -f values.yaml rocketchat/rocketchat -n rocketchat
    ```

    With a single Rocket.Chat replica, expect a short interruption while the new version starts.

    @@ADM_OPEN note@@

    This command also moves you to the latest Rocket.Chat Helm chart, because it doesn't pin a chart version. A new chart can include breaking changes. To learn how to stay on a chart version, see [Understand Helm chart versions](/docs/deploy-with-kubernetes#understanding-helm-chart-versions).

    @@ADM_CLOSE@@

3.  After a few minutes, go to **Manage → Workspace** and check that the version shows your new release.

:::warning

If you're moving to Helm chart 7.0.0 or later and use `persistence.enabled: true`, follow [Upgrade to Helm chart 7.0.0](/docs/deploy-with-kubernetes#upgrading-to-helm-chart-700) first.

:::

### Update MongoDB {#updating-mongodb-version-on-kubernetes}

Before you change the MongoDB version, check the following:

1.  **Compatibility:** your Rocket.Chat release supports the target MongoDB version. Check the [Rocket.Chat release notes](https://github.com/RocketChat/Rocket.Chat/releases).

2.  **Image:** an image for the target version exists on Quay.io under [mongodb-community-server](https://quay.io/repository/mongodb/mongodb-community-server?tab=tags), tagged `<target-version>-ubi8`.

3.  **One major version at a time:** don't skip major versions. To go from 4.4 to 6.0, for example, upgrade to 5.0 first, make sure it's stable, then upgrade to 6.0.

4.  **featureCompatibilityVersion (fCV):** your fCV matches your current major version. If you run MongoDB 5.0 with fCV 4.4, for example, an upgrade to 6.0 fails.

    To check your fCV, run:

    ```
    kubectl exec -it mongodb-0 -n rocketchat -- \
      mongosh "mongodb://admin:$(kubectl get secret mongodb-admin-password -n rocketchat -o jsonpath='{.data.password}' | base64 -d)@localhost:27017/admin?authSource=admin" --eval "db.adminCommand({getParameter: 1, featureCompatibilityVersion: 1})"
    ```

To upgrade or downgrade MongoDB:

1.  Set the new version:

    ```
    kubectl patch mongodbcommunity mongodb -n rocketchat \
      --type='json' -p='[{"op":  "replace", "path": "/spec/version", "value":"<mongodb-version>"}]'
    ```

    Replace `<mongodb-version>` with the target version, for example `8.0.40`.

2.  Check the status of the MongoDB resource and wait until the phase shows `Running`:

    ```
    kubectl get mongodbcommunity -n rocketchat
    ```

    The operator restarts one member at a time, so expect several minutes per member. The phase stays `Pending` until every member runs the new version, then changes to `Running`. If it shows `Failed`, the version you set probably doesn't exist. Check the tag on Quay.io and run step 1 again with a valid version.

3.  Confirm the version that's running:

    ```
    kubectl exec -it mongodb-0 -n rocketchat -- \
      mongosh "mongodb://admin:$(kubectl get secret mongodb-admin-password -n rocketchat -o jsonpath='{.data.password}' | base64 -d)@localhost:27017/admin?authSource=admin" \
      --eval "db.version()"
    ```

### Understand Helm chart versions {#understanding-helm-chart-versions}

Your deployment has two version numbers, and they change separately:

- The [Rocket.Chat version](https://github.com/RocketChat/Rocket.Chat/releases) is the application your users work in.

- The [Helm chart version](https://github.com/RocketChat/helm-charts) controls how that application is deployed in your cluster.

A new Rocket.Chat release doesn't always come with a new chart, and a new chart doesn't always come with a new Rocket.Chat release.

Unless you pin a chart version, `helm upgrade` always uses the newest chart in the repository. New charts can change templates, options, and defaults. Major chart versions may need changes to your `values.yaml` before you update.

To stay on a specific chart version, add `--version`:

```
helm upgrade rocketchat -f values.yaml rocketchat/rocketchat -n rocketchat --version <chart-version>
```

To see which chart versions are available, run:

```
helm search repo rocketchat/rocketchat --versions
```

:::note

The `APP VERSION` column in `helm list` shows the chart's default Rocket.Chat version, not the one you set in `image.tag`. To see the version that's running, check **Manage → Workspace** or the `SERVER RUNNING` block in the Rocket.Chat logs.

:::

### Upgrade to Helm chart 7.0.0 {#upgrading-to-helm-chart-700}

Starting with Helm chart 7.0.0, Rocket.Chat runs as user and group `65533` instead of `999`. This matches the user built into the Rocket.Chat image and fixes the EACCES error that stops Apps Engine in Rocket.Chat 8.5.0 and later.

Whether you need to do anything depends on your storage:

- **No persistent storage** (`persistence.enabled: false`): nothing extra to do. [Update Rocket.Chat](/docs/deploy-with-kubernetes#updating-rocketchat-on-kubernetes) as usual.

- **Persistent storage** (`persistence.enabled: true`): the files on your volume probably belong to user `999`. After the upgrade, Rocket.Chat runs as `65533` and can't use them, so the pod may not start or apps may fail with permission errors. Give the files to the new user before you upgrade:

1.  Find the persistent volume claim (PVC) Rocket.Chat uses:

    ```
    kubectl get pvc -n rocketchat
    ```

2.  Stop Rocket.Chat so nothing writes to the volume:

    ```
    kubectl scale deployment rocketchat-rocketchat --replicas=0 -n rocketchat
    ```

    Run `kubectl get pods -n rocketchat` and wait until the Rocket.Chat pod is gone.

3.  Run a temporary pod that changes the owner of the files. Replace `<pvc-name>` with the PVC name from step 1:

    ```
    kubectl run chown-migration -n rocketchat --rm -it --restart=Never \
      --overrides='{"spec":{"volumes":[{"name":"data","persistentVolumeClaim":{"claimName":"<pvc-name>"}}],"containers":[{"name":"chown-migration","image":"busybox","stdin":true,"tty":true,"command":["chown","-R","65533:65533","/data"],"volumeMounts":[{"name":"data","mountPath":"/data"}]}]}}' \
      --image=busybox
    ```

    When it finishes, the command prints `pod "chown-migration" deleted`. The `Session ended, resume using 'kubectl attach …'` line before it is normal.

4.  Upgrade the deployment. This also starts Rocket.Chat again:

    ```
    helm upgrade rocketchat -f values.yaml rocketchat/rocketchat -n rocketchat
    ```

5.  Check that Rocket.Chat runs as the new user and has no permission errors:

    ```
    kubectl exec deploy/rocketchat-rocketchat -n rocketchat -- id
    kubectl logs deployment/rocketchat-rocketchat -n rocketchat | grep -iE 'EACCES|permission denied'
    ```

    The first command shows `uid=65533`. The second shows nothing when there are no permission errors.

:::warning

Switching back to user `999` is only safe on Rocket.Chat versions before 8.5.0. From 8.5.0, Apps Engine must write to paths owned by `65533`, and apps don't start if Rocket.Chat runs as `999`. On 8.5.0 or later, always change the file owner as described above instead of overriding the user.

:::

------------------------------------------------------------------------

## Manage your deployment {#manage-your-deployment}

### Check status and logs {#logging-your-deployment}

Use these commands to see what's running and find problems:

1.  To list the pods:

    ```
    kubectl get pods -n rocketchat
    ```

2.  To view a pod's logs:

    ```
    kubectl logs -n rocketchat <pod-name>
    ```

3.  To follow a pod's logs as new lines arrive, add `-f`:

    ```
    kubectl logs -n rocketchat -f <pod-name>
    ```

4.  To check the state of the MongoDB replica set:

    ```
    kubectl exec -it mongodb-0 -n rocketchat -- mongosh admin \
      -u admin \
      -p $(kubectl get secret mongodb-admin-password -n rocketchat -o jsonpath='{.data.password}' | base64 -d) \
      --eval "rs.status()"
    ```

5.  To list the services:

    ```
    kubectl get svc -n rocketchat
    ```

6.  To check which MongoDB version is running:

    ```
    kubectl exec -it mongodb-0 -n rocketchat -- \
      mongosh "mongodb://admin:$(kubectl get secret mongodb-admin-password -n rocketchat -o jsonpath='{.data.password}' | base64 -d)@localhost:27017/admin?authSource=admin" \
      --eval "db.version()"
    ```

For common problems and fixes, see the [Kubernetes Deployment FAQ](/docs/kubernetes-deployment-faq).

### Uninstall Rocket.Chat {#uninstalling-rocketchat-on-kubernetes}

To remove Rocket.Chat, run:

```
helm uninstall rocketchat -n rocketchat
```

This removes Rocket.Chat. The monitoring stack, the MongoDB operator, and MongoDB keep running in the `rocketchat` namespace. To remove them as well, run:

```
helm uninstall monitoring -n rocketchat
kubectl delete mongodbcommunity mongodb -n rocketchat
helm uninstall mongodb-kubernetes-operator -n rocketchat
```

:::danger

The persistent volume claims (PVCs) for MongoDB and Prometheus aren't deleted automatically. Deleting the MongoDB PVCs with `kubectl delete pvc` permanently removes your workspace data. If you set `persistence.enabled: true`, `helm uninstall rocketchat` deletes the Rocket.Chat PVC, including the uploaded files stored on it.

:::

After these commands, the `rocketchat` namespace still contains the secrets you created in Step 3, the TLS secret, the PVCs, and two `GrafanaDashboard` resources from the monitoring chart. To remove everything that's left in the namespace, delete it:

```
kubectl delete namespace rocketchat
```

If the command doesn't finish, the `GrafanaDashboard` resources are blocking it. Their finalizer is normally removed by the Grafana operator, which is already uninstalled. In a second terminal, remove the finalizers:

```
for d in $(kubectl get grafanadashboards -n rocketchat -o name); do
  kubectl patch $d -n rocketchat --type=merge -p '{"metadata":{"finalizers":[]}}'
done
```

The MongoDB, Grafana, and Prometheus custom resource definitions (CRDs), Traefik, and cert-manager stay until you remove them separately.
