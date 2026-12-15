---
title: "Configure Native XMPP Server"
slug: /docs/xmpp
sidebar_position: 3
custom_edit_url: null
---

# Configure Native XMPP Server
{{snippet.Defense}}{{snippet.Alpha}}

:::note

Available from Rocket.Chat 9.0.0 and later.

:::

The native XMPP server allows your Rocket.Chat workspace to federate directly with other XMPP servers, such as Prosody, ejabberd, and Openfire, using the standard XMPP server-to-server (S2S) protocol.

With native XMPP server federation enabled, users can:

- Send direct messages to users on other XMPP servers.

- Exchange presence with their XMPP contacts.

- Join rooms hosted on remote XMPP servers when invited.

- Receive messages from remote XMPP users and host dedicated XMPP rooms.

This guide explains how to deploy and configure the native XMPP server for your workspace.

:::note

The **native XMPP server** is different from the **XMPP bridge**, which is being retired.

:::

## Prerequisites {#prerequisites}

Before you begin, make sure you have:

- A Rocket.Chat workspace deployed on Kubernetes.

- Rocket.Chat 9.0.0 or later.

- A valid Defense plan license applied to the workspace. [Contact the Sales team](https://www.rocket.chat/sales-contact) if you need a license.

- Admin access to the workspace and its Kubernetes deployment.

- Access to your DNS provider and firewall.

:::warning

This guide assumes you have deployed Rocket.Chat by following the [Deploy with Kubernetes](/docs/deploy-with-kubernetes) guide. If your deployment uses different values, replace them accordingly in the commands and configuration files.

:::

## Deploy the XMPP microservice {#deploy-the-xmpp-microservice}

These steps take place in your DNS provider, your firewall, and your cluster, so you need `kubectl` and `helm` access. When you finish, the XMPP microservice is running next to your Rocket.Chat release, ready to be turned on.

### Step 1: Prepare DNS and the firewall {#step-1-prepare-dns-and-the-firewall}

The XMPP domain is the domain part of each local user's XMPP address. For example, the Rocket.Chat user `alice` becomes `alice@domain.xyz`. Most workspaces use the workspace domain as the XMPP domain.

Rooms hosted on your server use a MUC (multi-user chat) subdomain. The default is `conference`, making room addresses look like `<room>@conference.domain.xyz`.

:::note

Choose the XMPP domain and MUC subdomain before anyone creates XMPP rooms. Each room stores its address when it is created, and the address is never rewritten. After a domain or subdomain change, existing rooms can no longer be joined from XMPP, and remote contacts keep the old addresses of your users.

:::

1.  In your DNS provider, create an `A` record for `conference.<your-workspace-domain>` that points to the same IP address as your workspace.

2.  Update your firewall to allow the following traffic:

    |           |                             |                                                                                                           |
    |-----------|-----------------------------|-----------------------------------------------------------------------------------------------------------|
    | Direction | Protocol and port           | Purpose                                                                                                   |
    | Inbound   | TCP `5269` from any address | Remote XMPP servers connect to your server, including the verification connections they open back to you. |
    | Outbound  | TCP `5269`                  | Your server connects to remote XMPP servers.                                                              |
    | Outbound  | DNS, port `53`              | Your server looks up the addresses of remote domains.                                                     |

### Step 2: Add the MUC subdomain to your certificate {#step-2-add-the-muc-subdomain-to-your-certificate}

The XMPP server encrypts server-to-server connections with TLS. The certificate must cover both `<your-workspace-domain>` and `conference.<your-workspace-domain>`.  
  
If you use `cert-manager` from the Kubernetes deployment, add the MUC subdomain to the existing workspace certificate.

1.  In `values.yaml`, add the MUC subdomain under `ingress.tls.hosts`:

    ```
    ingress:
      enabled: true
      ingressClassName: traefik
      annotations:
        cert-manager.io/cluster-issuer: production-cert-issuer
      tls:
        - secretName: rckube
          hosts:
            - <your-workspace-domain>
            - conference.<your-workspace-domain>
    ```

2.  Apply the change:

    ```
    helm upgrade rocketchat -f values.yaml rocketchat/rocketchat -n rocketchat
    ```

    Helm returns the release details with `STATUS: deployed`.

3.  Wait for cert-manager to issue the updated certificate:

    ```
    kubectl get certificate rckube -n rocketchat -w
    ```

    When the `READY` column shows `True`, press **Ctrl+C**.

4.  Confirm that the certificate covers both names:

    ```
    kubectl get secret rckube -n rocketchat -o jsonpath='{.data.tls\.crt}' | base64 -d | openssl x509 -noout -ext subjectAltName
    ```

    The output lists `DNS:<your-workspace-domain>` and `DNS:<your-workspace-domain>`.

:::note

If you manage certificates outside cert-manager, use a certificate that includes both domains in its Subject Alternative Names (SANs).

:::

### Step 3: Create the XMPP manifest {#step-3-create-the-xmpp-manifest}

The Rocket.Chat Helm chart does not include the XMPP microservice. You must define and deploy it separately in the same namespace as your Helm release.

1.  Create a file named `xmpp-server.yaml` with the following content:

    ```
    apiVersion: apps/v1
    kind: Deployment
    metadata:
      name: rocketchat-xmpp-server
      namespace: rocketchat
      labels:
        app.kubernetes.io/name: xmpp-server
    spec:
      replicas: 1                # one per XMPP domain, never more
      strategy:
        type: Recreate           # stop the old pod before starting the new one, so two never hold the port
      selector:
        matchLabels:
          app.kubernetes.io/name: xmpp-server
      template:
        metadata:
          labels:
            app.kubernetes.io/name: xmpp-server
        spec:
          containers:
            - name: xmpp-server
              image: docker.io/rocketchat/xmpp-server-service:9.0.0   # keep in step with Rocket.Chat
              env:
                - name: MONGO_URL
                  valueFrom:
                    secretKeyRef:
                      name: rocketchat-rocketchat    # created by the Helm chart
                      key: mongo-uri
                - name: TRANSPORTER
                  value: nats://rocketchat-nats:4222 # same NATS as the other microservices
                - name: LOG_LEVEL
                  value: info
                - name: MS_METRICS
                  value: "true"
                - name: MS_METRICS_PORT
                  value: "9458"
              ports:
                - name: http
                  containerPort: 3000    # /health, /stats, /metrics
                - name: xmpp-s2s
                  containerPort: 5269    # XMPP server-to-server
                - name: metrics
                  containerPort: 9458
              readinessProbe:
                httpGet: {path: /health, port: http}
                initialDelaySeconds: 15
                periodSeconds: 15
              livenessProbe:
                httpGet: {path: /health, port: http}
                initialDelaySeconds: 60
                periodSeconds: 30
              resources:
                requests: {memory: 128Mi}
                limits: {memory: 512Mi}
    ---
    # Public: other XMPP servers connect here
    apiVersion: v1
    kind: Service
    metadata:
      name: rocketchat-xmpp-s2s
      namespace: rocketchat
    spec:
      type: LoadBalancer
      selector:
        app.kubernetes.io/name: xmpp-server
      ports:
        - name: xmpp-s2s
          port: 5269
          targetPort: xmpp-s2s
    ---
    # Internal only: health and metrics
    apiVersion: v1
    kind: Service
    metadata:
      name: rocketchat-xmpp-server
      namespace: rocketchat
    spec:
      type: ClusterIP
      selector:
        app.kubernetes.io/name: xmpp-server
      ports:
        - name: http
          port: 3000
          targetPort: http
        - name: metrics
          port: 9458
          targetPort: metrics
    ```

2.  If your deployment uses a different namespace or Helm release name, or runs a different Rocket.Chat version, update the corresponding values in the file:

    |                               |                                                                                          |
    |-------------------------------|------------------------------------------------------------------------------------------|
    | Value                         | When to change it                                                                        |
    | `namespace: rocketchat`       | You use a different namespace.                                                           |
    | `rocketchat-rocketchat`       | Your Helm release is not named `rocketchat`. The secret is named `<release>-rocketchat`. |
    | `nats://rocketchat-nats:4222` | Your Helm release is not named `rocketchat`. The NATS service is named `<release>-nats`. |
    | `xmpp-server-service:9.0.0`   | Your workspace runs another version. The image tag must match your Rocket.Chat version.  |

The configuration creates three Kubernetes resources:

- `rocketchat-xmpp-server` **deployment:** Runs the XMPP microservice with one replica.

- `rocketchat-xmpp-s2s` **service:** Exposes port `5269` to remote XMPP servers through a `LoadBalancer`.

- `rocketchat-xmpp-server` **service:** Provides internal access to the health check endpoint on port `3000` and Prometheus metrics on port `9458`.

### Step 4: Deploy and expose the microservice {#step-4-deploy-and-expose-the-microservice}

1.  Apply the configuration:

    ```
    kubectl apply -f xmpp-server.yaml
    ```

    The command returns `created` for one deployment and two services.

2.  Wait for the microservice to be ready:

    ```
    kubectl rollout status deployment/rocketchat-xmpp-server -n rocketchat
    ```

    The command returns `successfully rolled out`.

3.  Check the external address of the public service:

    ```
    kubectl get service rocketchat-xmpp-s2s -n rocketchat
    ```

    The `EXTERNAL-IP` column shows an IP address or hostname. If it shows `<pending>`, see [External IP stays pending](#external-ip-stays-pending).

The microservice is now running, but it does not listen on port `5269` until you enable it in the workspace settings, as described in [Configure the XMPP server](#configure-the-xmpp-server).

## Configure the XMPP server {#configure-the-xmpp-server}

These steps take place mostly in your workspace settings. You use `kubectl` only to export the certificate and check the result. When you finish, remote XMPP servers can connect to your workspace and exchange messages with your users.

### Step 1: Export the certificate and key {#step-1-export-the-certificate-and-key}

The XMPP server reads its certificate from a workspace setting. Export the certificate and key to files so you can paste them in the next step.

1.  Export the certificate chain and the private key to files:

    ```
    kubectl get secret rckube -n rocketchat -o jsonpath='{.data.tls\.crt}' | base64 -d > tls.crt
    kubectl get secret rckube -n rocketchat -o jsonpath='{.data.tls\.key}' | base64 -d > tls.key
    chmod 600 tls.key
    ```

2.  Check that the key matches the certificate:

    ```
    openssl x509 -noout -pubkey -in tls.crt | openssl sha256
    openssl pkey -pubout -in tls.key | openssl sha256
    ```

    Both commands return the same hash.

:::warning

`tls.key` is the private key for your domain. Do not share it or commit it to a repository. Delete the exported files after you enter them in the workspace settings.

:::

### Step 2: Enter the XMPP settings {#step-2-enter-the-xmpp-settings}

1.  Navigate to **Manage → Workspace → Settings → Federation**.

2.  Expand the **XMPP Server (Native)** section.

3.  Turn on **Enabled**.

4.  Configure the settings:

    |                           |                                                                                                                                                                                                           |
    |---------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
    | Setting                   | Description                                                                                                                                                                                               |
    | **XMPP Domain**           | The domain your XMPP server serves, for example `domain.xyz`. The server does not start while this field is empty.                                                                                        |
    | **S2S Port**              | The port the server listens on for server-to-server connections. Keep `5269` unless you publish SRV records with another port.                                                                            |
    | **TLS Certificate (PEM)** | The full contents of `tls.crt`                                                                                                                                                                            |
    | **TLS Private Key (PEM)** | The full contents of `tls.key`.                                                                                                                                                                           |
    | **MUC Subdomain**         | The subdomain for rooms hosted on your server.                                                                                                                                                            |
    | **Domain Allow List**     | A comma-separated list of remote domains your server federates with. Leave it empty to federate with any domain. See [Restrict federation to specific domains](#restrict-federation-to-specific-domains). |
    | **Exchange Presence**     | Shares presence with remote XMPP contacts.                                                                                                                                                                |

5.  Click **Save changes**.

:::warning

TLS is active only when both **TLS Certificate (PEM)** and **TLS Private Key (PEM)** are set. With a certificate, the server requires encrypted connections in both directions. Without one, the server federates only with XMPP servers that accept unencrypted connections, and messages between servers are not encrypted.

:::

### Step 3: Validate and test federation {#step-3-validate-and-test-federation}

Once the configuration is saved, you should validate federation by performing a basic end-to-end test with another XMPP server that allows server-to-server federation. This typically includes:

- [Creating a federated room](/docs/create-federated-rooms)

- Sending and receiving direct messages

During testing, monitor your server logs for federation-related warnings or errors.

## Related topics {#related-topics}

- [Federation Architecture and Capabilities](/docs/federation-architecture-and-capabilities)

- [Federation User Guide](/docs/federation-user-guide)

- [Deploy with Kubernetes](/docs/deploy-with-kubernetes)

- [Scaling Rocket.Chat with Microservices](/docs/microservices)
