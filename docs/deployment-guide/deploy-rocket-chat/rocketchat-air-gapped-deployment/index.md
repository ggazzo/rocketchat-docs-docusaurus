---
title: "Air-gapped Deployment"
slug: /docs/rocketchat-air-gapped-deployment
custom_edit_url: null
---

# Air-gapped Deployment
{{snippet.Premium}}

An air-gapped system is a computing environment that is physically isolated from external networks, including the public internet. This setup is commonly used by organizations with heightened security requirements, such as government agencies, defense sectors, and critical infrastructure operators.

Rocket.Chat supports deployment in air-gapped environments but requires a [Starter](/docs/our-plans#starter-workspaces) or [premium](/docs/our-plans) (Commercial, Government, Defense) license due to the following reasons:

1.  **Commercial code inclusion**: Rocket.Chat’s codebase includes both open-source and commercial components. A premium license grants access to the full codebase with advanced features and allows organizations to audit the code for compliance.

2.  **Intellectual property protection**: Without internet access, Rocket.Chat cannot verify license usage for commercial features. The premium license ensures compliance and protects Rocket.Chat’s intellectual property.

3.  **Access to premium features**: A premium license is required to unlock all premium-grade features, including advanced security tools, scalability options, advanced customizations, and dedicated premium support channels.

:::warning

Starter supports air-gapped deployment for evaluation only. To get a Starter offline license, you must first register the workspace with Rocket.Chat Cloud, and you must renew the license every 90 days. After 90 days without renewal, the workspace becomes read-only until you renew. Sustained air-gapped operation requires a premium plan. See [Apply License in an Air-gapped Workspace](/docs/air-gapped-license).

:::

A new Community workspace deployed in an air-gapped environment becomes read-only after a 10-day grace period. For organizations using **Community workspaces**, there are two options:

1.  **Upgrade to Starter or a premium plan**: Upgrade to any [premium plan](/docs/our-plans) to ensure compliance and unlock advanced features in your workspace, or upgrade to Starter for an air-gapped evaluation. To get an offline license for either plan, refer to [Apply License in an Air-gapped Workspace](/docs/air-gapped-license).

2.  **Build and maintain a FOSS version**: For teams that prefer a fully open-source route, Rocket.Chat can be built directly from the [Github repository](https://github.com/RocketChat/Rocket.Chat) without requiring a license. However, this option does not include access to any premium features, dedicated support, or commercial components.

## Deploy an air-gapped Rocket.Chat workspace with Docker {#deploy-an-airgapped-rocketchat-workspace-with-docker}

This guide details two methods for deploying a Rocket.Chat workspace within an air-gapped environment using Docker. Choose the method that best aligns with your network and policy requirements:

1.  [Transfer required Docker images and configuration files from an internet-connected server](/docs/rocketchat-air-gapped-deployment#option-1-transfer-required-docker-images-and-configuration-files-from-an-internetconnected-server).

2.  [Deploy with a private registry within the air-gapped network](/docs/rocketchat-air-gapped-deployment#option-2-deploy-rocketchat-with-a-private-docker-registry).

## Option 1: Transfer required Docker images and configuration files from an internet-connected server {#option-1-transfer-required-docker-images-and-configuration-files-from-an-internetconnected-server}

Given that an air-gapped environment has no internet access, this approach involves downloading all required Docker images and configuration files on a server with internet access, then manually transferring them to the air-gapped server for deployment.

### Prerequisites {#prerequisites}

1.  An internet-connected server with [Git](https://git-scm.com/install/) installed

2.  An air-gapped server to deploy Rocket.Chat

3.  [Docker](https://docs.docker.com/install) & [Docker Compose](https://docs.docker.com/compose/install/) (Docker Compose v2) installed on both servers

4.  A secure method to transfer files between servers (e.g., USB drive, scp)

5.  A TLS certificate and private key on the air-gapped server, if you are securing your workspace with HTTPS

### Step 1: Configure Rocket.Chat {#step-1-configure-rocketchat}

The official [rocketchat-compose repository](https://github.com/RocketChat/rocketchat-compose) contains all the configuration files you need to successfully deploy Rocket.Chat using Docker Compose.

:::tip

Complete the following steps on the internet-connected server.

:::

1.  Clone the repository and navigate into the cloned directory:

    ```
    git clone --depth 1 https://github.com/RocketChat/rocketchat-compose.git
    cd rocketchat-compose
    ```

    This repository includes:

    1.  `compose.yml` : The main configuration file for Docker Compose to deploy Rocket.Chat.

    2.  `.env.example` : An example environment file for customizing your deployment.

    3.  Additional configs: Other configuration files to support your deployment, such as database, Traefik (for reverse proxy and HTTPS) and monitoring tools.

2.  Copy the provided example environment file:

    ```
    cp .env.example .env
    ```

    This command creates the `.env` file where you can now define your deployment variables, such as the desired Rocket.Chat version and your workspace URL.

3.  Open the file for editing:

    ```
    nano .env
    ```

Work through the configuration sections below before saving. Each section covers a distinct area of your deployment.

#### 1a. Set Rocket.Chat version {#1a-set-rocketchat-version}

1.  Locate the `RELEASE` variable and set it to exact version of Rocket.Chat you wish to deploy. A full list of available stable releases is on the [Rocket.Chat releases page](https://github.com/RocketChat/Rocket.Chat/releases). For example, to set Rocket.Chat 7.5.0:

    ```
    RELEASE=7.5.0
    ```

    @@ADM_OPEN note@@

    For production environments, it’s strongly recommended to specify a fixed version number (e.g., 7.5.0) instead of using `latest`. This prevents unexpected issues from automatic, breaking updates.

    @@ADM_CLOSE@@

2.  Set the `MONGODB_VERSION` variable to the MongoDB version supported by your chosen Rocket.Chat release. Refer to the [Rocket.Chat release notes](https://github.com/RocketChat/Rocket.Chat/releases) to confirm compatibility.For example, to set Rocket.Chat 8.0:

    ```
    MONGODB_VERSION=8.0
    ```

#### 1b. Configure monitoring {#1b-configure-monitoring}

The [repository](https://github.com/RocketChat/rocketchat-compose) includes a ready-to-use observability stack: [Prometheus](https://prometheus.io/) collects metrics, [Loki](https://grafana.com/oss/loki/) aggregates logs, and [Grafana](https://grafana.com/) provides a dashboard for visualizing both. This setup allows you to visualize key metrics, track performance, and gain insights into the health of your Rocket.Chat instance.

You can choose to access Grafana either through a **URL path** (e.g., `https://your-domain.com/grafana`) or a **subdomain** (e.g., `https://grafana.your-domain.com`).

#### 1c. Configure domain and reverse proxy {#1c-configure-domain-and-reverse-proxy}

Your reverse proxy determines how users access your workspace and whether connections are secured with HTTPS. The [repository](https://github.com/RocketChat/rocketchat-compose) ships with **Traefik as the default and recommended** reverse proxy.

#### Local deployment

If you are only testing Rocket.Chat locally on your machine and do not require external access or HTTPS, use the default values for these variables in the `.env` :

```
DOMAIN=localhost
ROOT_URL=http://localhost
```

Your workspace will be accessible at `http://localhost:3000` once succesfully deployed.

#### Production deployment

:::note

Before proceeding, verify that your domain's A record (or optional CNAME record) is correctly pointed to the public IP address of the server where you are running Docker.

:::

For a publicly accessible and secure production deployment, update the following variables in your .env file:

|                         |                                                                                                                                                                                                                                |                     |
|-------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------|
| **Field**               | Description                                                                                                                                                                                                                    | Example             |
| **DOMAIN**              | Your public domain. Do not include https:// or any trailing slashes.                                                                                                                                                           | example.com         |
| **ROOT_URL**            | The complete URL your users will use to access the server, including the secure protocol (https://).                                                                                                                           | https://example.com |
| **LETSENCRYPT_ENABLED** | Set to `false` to prevent misconfigurations as you’ll be using your manual certificates. Let's Encrypt requires outbound internet access to issue and renew certificates, which is not available in an air-gapped environment. | false               |
| **LETSENCRYPT_EMAIL**   | Your valid email address for certificate renewal and security notifications from Let's Encrypt.                                                                                                                                | demo@email.com      |
| **TRAEFIK_PROTOCOL**    | Set to `https` to ensure secure connections are enforced by the proxy.                                                                                                                                                         | https               |

Here is an example of the configuration:

```
DOMAIN=example.com
ROOT_URL=https://example.com
LETSENCRYPT_ENABLED=false
LETSENCRYPT_EMAIL=demo@email.com
TRAEFIK_PROTOCOL=https
```

### 1d. Configure manual certificate and key for HTTPS {#1d-configure-certificates}

If you are securing your deployment with HTTPS, make your TLS certificate and private key available to Traefik. The `compose.manual-cert.traefik.yml` file expects the following files:

- `fullchain.pem`

- `privkey.pem`

By default, these files are loaded from `/etc/traefik/certs` .

If your certificates are stored in a different location on the airgapped server, either move them to `/etc/traefik/certs` or update the volume mount in `compose.manual-cert.traefik.yml` to point to the directory containing your certificate files. For example:

```
- /your/custom/path:/certs:ro
```

Do not modify `/certs:ro`.

### Step 2: Download the required Docker images {#step-2-download-the-required-docker-images}

With your deployment configuration defined, download the required Docker images on the internet-connected server.

1.  From the `rocketchat-compose` directory, pull all required images:

    ```
    docker compose -f compose.database.yml -f compose.monitoring.yml -f compose.manual-cert.traefik.yml -f compose.yml -f docker.yml pull
    ```

2.  Verify the downloaded images:

    ```
    docker images
    ```

3.  Package all images into a `.tar` archive:

    ```
    docker save $(docker compose -f compose.database.yml -f compose.monitoring.yml -f compose.manual-cert.traefik.yml -f compose.yml config --images) -o all-images.tar
    ```

<!-- -->

1.  Confirm the archive was created successfully:

    ```
    ls
    ```

    You should see `all-images.tar` alongside the Compose files in the `rocketchat-compose` directory.

### Step 3: Transfer the files to the airgapped server {#step-3-transfer-the-files-to-the-airgapped-server}

With your configuration and images prepared, transfer them to the air-gapped server.

**If the servers cannot communicate directly:**

- Copy the `rocketchat-compose` directory to a USB drive and transfer them manually to the air-gapped server.

**If the servers can communicate over a network:**

- Transfer the directory with `scp` using this command:

```
scp -r -i <key> rocketchat-compose <user_name@target_ip_address:/destination_path>
```

Replace the following with the appropriate values:

- `key`: The key to access the air-gapped server where the file should be sent.

- `user_name@target_ip_address`: The username and IP address of the air-gapped server where the file should be sent.

- `destination_path`: The directory path on the air-gapped server where you want to save the file.

For example, `scp -i firstServer.pem rocketchat-compose.tar ubuntu@176.37.27.133:/home/ubuntu` .

### Step 4: Deploy Rocket.Chat on the air-gapped server {#step-4-deploy-rocketchat-on-the-airgapped-server}

On the air-gapped server, navigate to the transfer destination and complete the following steps.

1.  Confirm that the transfered directory contains `all-images.tar`, the configuration files, and `.env`.

    ```
    cd rocketchat-compose
    ls
    ```

2.  Load the Docker images:

    ```
    docker load -i all-images.tar
    ```

3.  Verify that the images loaded successfully:

    ```
    docker images
    ```

4.  Deploy and start all containers in the background:

    ```
    docker compose -f compose.database.yml -f compose.monitoring.yml -f compose.manual-cert.traefik.yml -f compose.yml -f docker.yml up -d
    ```

    Here’s a brief summary of what each file in the command does:

    |                                     |                                                                                                                                                      |
    |-------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------|
    | File                                | Description                                                                                                                                          |
    | **compose.yml**                     | Launches the Rocket.Chat application                                                                                                                 |
    | **compose.database.yml**            | Manages MongoDB, the database that Rocket.Chat relies on. It also includes NATS, an internal message broker used for communication between services. |
    | **compose.monitoring.yml**          | Enables Prometheus and Grafana monitoring                                                                                                            |
    | **compose.manual-cert.traefik.yml** | Manages Traefik as the reverse proxy using a manually provided TLS certificate.                                                                      |

      
    You can easily customize your deployment by including only the services you need. For example, if you did not configure monitoring or Traefik, you can omit those `.yml` files:

    ```
    docker compose -f compose.database.yml -f compose.yml up -d
    ```

5.  To check that all services have successfully started, use this command to list all running containers:

    ```
    docker ps -a
    ```

    All services should show a status of `Up` . Some minor MongoDB containers may show `Exited (0)`, which is expected.

6.  To see the log/status of your Rocket.Chat container, execute this command:

    ```
    docker compose logs -f rocketchat
    ```

![](/img/d360/image%2873%29.png)

The log output includes your Site URL where users can access your workspace on the browser.

### Step 5: Access your Rocket.Chat workspace {#step-5-access-your-rocketchat-workspace}

1.  Once your Rocket.Chat instance is deployed, you can access the workspace through your web browser to begin your final configuration:

- **For local deployment**: Go to `http://localhost:3000`.

- **For production**: Navigate to the [domain](/docs/rocketchat-air-gapped-deployment#1c-configure-domain-and-reverse-proxy) you configured.

1.  On first load, a [setup wizard](https://docs.rocket.chat/docs/setup-your-workspace) prompts you to create your first admin user and complete the initial workspace setup.

#### Access monitoring dashboard {#access-monitoring-dashboard}

You can access the Grafana dashboard via the URL corresponding to your [configured access method](/docs/rocketchat-air-gapped-deployment#1b-configure-monitoring):

- Via path: `https://your-domain.com/grafana`

- Via subdomain: `https://grafana.your-domain.com`

Sign in with the following credentials:

- **User**: `admin`

- **Password**: The password you set in the `GRAFANA_ADMIN_PASSWORD` variable in your `.env` file.

  @@ADM_OPEN warning@@

  The `GRAFANA_ADMIN_PASSWORD` you set in the `.env` file is only applied once during the first setup of the container. To update your password later, you must change it directly within your [Grafana user preferences](https://grafana.com/docs/grafana/latest/administration/user-management/user-preferences/).

  @@ADM_CLOSE@@

For more details on how to monitor your workspace metrics and logs, refer to the [Monitor Workspace Logs and Metrics guide](/docs/access-workspace-logs).

Continue to the [Next steps](/docs/rocketchat-air-gapped-deployment#next-steps) section for directions on workspace registration and license.

## Option 2: Deploy Rocket.Chat with a private Docker registry {#option-2-deploy-rocketchat-with-a-private-docker-registry}

A [Docker registry](https://docs.docker.com/registry/) is a system for storing and distributing Docker images with specific names. This approach demonstrates how to use a private Docker registry hosted within your air-gapped network to store and distribute the necessary Docker images for deploying Rocket.Chat.

### Prerequisites {#prerequisites1}

- One internet-connected server with [Git](https://git-scm.com/install/) installed to download and push images to your private registry

- One air-gapped server to host the private registry

- One air-gapped server to deploy Rocket.Chat

- [Docker](https://docs.docker.com/install) and [Docker Compose](https://docs.docker.com/compose/install/) (Docker Compose v2) installed on all servers

- A TLS certificate and private key on the air-gapped server, if you are securing your workspace with HTTPS

The diagram below highlights an overview of the servers:

![](/img/d360/Air-gapped%20deployment%20with%20private%20registry%20servers.png)

Air-gapped deployment with private registry servers

### Step 1: Set up private registry {#step-1-set-up-private-registry}

Because the [registry](https://docs.docker.com/registry/) host server has no internet access, Docker images cannot be pulled directly from Docker Hub. You must first download the registry image on the internet-connected server and transfer it to the air-gapped registry host.

#### 1a. Fetch the private registry image {#1a-fetch-the-private-registry-image}

1.  On the internet-connected server, pull the registry image:

    ```
    docker pull registry:2
    ```

2.  Verify that the image has been downloaded:

    ```
    docker images
    ```

    ![](/img/d360/image%2868%29.png)

3.  Save the image to a `.tar` file:

    ```
    docker save -o registry_image.tar registry:2
    ```

4.  Transfer the `registry_image.tar` file to the first air-gapped server for hosting the registry:

    ```
    scp -i [key] registry_image.tar <user_name@target_ip_address:/destination_path>
    ```

    Update the following with the appropriate values:

    - `key`: The key to access the registry host server where the file should be sent.

    - `user_name@target_ip_address`: The username and IP address of the registry host server where the file should be sent.

    - `destination_path`: The directory path on the registry host server where the file should be located.

    For example:

    ```
    scp -i firstServer.pem registry_image.tar ubuntu@172.31.81.10:/home/ubuntu
    ```

    @@ADM_OPEN note@@

    Transfer methods may vary depending on your company's policies and network configurations. If your server with internet access and the air-gapped server cannot communicate and are not on the same network, transfer the file using a USB drive.

    @@ADM_CLOSE@@

#### 1b. Create the private registry container {#1b-create-the-private-registry-container}

On the air-gapped server designated as the registry host where you pushed the `registry_image.tar`, complete the following steps.

1.  Navigate to the destination path and confirm the file transfer was successful:

    ```
    ls
    ```

2.  Load the `.tar` file:

    ```
    docker load -i registry_image.tar
    ```

3.  Verify the image is available:

    ![](/img/d360/image%2869%29.png)

4.  Start the registry container:

    ```
    docker run -d -p 5000:5000 --restart=always --name private-registry registry:2
    ```

    @@ADM_OPEN warning@@

    - It's not mandatory to run the container on port 5000. The suggested port is an example and can be updated according to your specific requirements.

    - Update `private-registry` with your preferred name for the registry container.

    - For production environments, ensure the persistence of images by either specifying a local folder on the host for storage or by implementing other suitable persistence mechanisms.

    @@ADM_CLOSE@@

5.  Confirm the registry container is running:

    ```
    docker ps
    ```

    ![](/img/d360/image%2870%29.png)

Your private registry is now operational and ready to receive Docker images.

### Step 2: Configure Rocket.Chat {#step-2-configure-rocketchat}

The official [rocketchat-compose repository](https://github.com/RocketChat/rocketchat-compose) contains all the configuration files you need to successfully deploy Rocket.Chat using Docker Compose. Complete the following steps on the **internet-connected server**:

1.  Clone the repository using Git and navigate to the cloned directory:

    ```
    git clone --depth 1 https://github.com/RocketChat/rocketchat-compose.git
    cd rocketchat-compose
    ```

    This repository includes:

    1.  `compose.yml` : The main configuration file for Docker Compose to deploy Rocket.Chat.

    2.  `.env.example` : An example environment file for customizing your deployment.

    3.  Additional configs: Other configuration files to support your deployment, such as database, Traefik (for reverse proxy and HTTPS) and monitoring tools.

2.  Copy the provided example environment file:

    ```
    cp .env.example .env
    ```

    This command creates the `.env` file where you can now define your deployment variables, such as the desired Rocket.Chat version and your workspace URL.

3.  Open the file for editing:

    ```
    nano .env
    ```

Work through the configuration sections below before saving. Each section covers a distinct area of your deployment.

#### 2a. Set Rocket.Chat version {#2a-set-rocketchat-version}

1.  Locate the `RELEASE` variable and set it to exact version of Rocket.Chat you wish to deploy. A full list of available stable releases is on the [Rocket.Chat releases page](https://github.com/RocketChat/Rocket.Chat/releases). For example, to set Rocket.Chat 7.5.0:

    ```
    RELEASE=7.5.0
    ```

    @@ADM_OPEN note@@

    For production environments, it’s strongly recommended to specify a fixed version number (e.g., 7.5.0) instead of using `latest`. This prevents unexpected issues from automatic, breaking updates.

    @@ADM_CLOSE@@

2.  Set the `MONGODB_VERSION` variable to the supported MongoDB version for your Rocket.Chat release. Check the [Rocket.Chat release notes](https://github.com/RocketChat/Rocket.Chat/releases) to ensure you are using the version supported by your specific release.

#### 2b. Configure monitoring {#2b-configure-monitoring}

The [repository](https://github.com/RocketChat/rocketchat-compose) includes a ready-to-use observability stack: [Prometheus](https://prometheus.io/) collects metrics, [Loki](https://grafana.com/oss/loki/) aggregates logs, and [Grafana](https://grafana.com/) provides a dashboard for visualizing both. This setup allows you to visualize key metrics, track performance, and gain insights into the health of your Rocket.Chat instance.

You can choose to access Grafana either through a **URL path** (e.g., `https://your-domain.com/grafana`) or a **subdomain** (e.g., `https://grafana.your-domain.com`).

#### 2c. Configure domain and reverse proxy {#2c-configure-domain-and-reverse-proxy}

Your reverse proxy determines how users access your workspace and whether connections are secured with HTTPS. The [repository](https://github.com/RocketChat/rocketchat-compose) ships with **Traefik as the default and recommended** reverse proxy.

#### Local deployment

If you are only testing Rocket.Chat locally on your machine and do not require external access or HTTPS, use the default values for these variables in the `.env` :

```
DOMAIN=localhost
ROOT_URL=http://localhost
```

Your workspace will be accessible at `http://localhost:3000` once succesfully deployed.

#### Production deployment

:::note

Before proceeding, verify that your domain's A record (or optional CNAME record) is correctly pointed to the public IP address of the server where you are running Docker. Traefik cannot provision a certificate for a domain it cannot reach.

:::

For a publicly accessible and secure production deployment, update the following variables in your `.env` file:

|                         |                                                                                                                                                                                                                                |                     |
|-------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------|
| **Field**               | Description                                                                                                                                                                                                                    | Example             |
| **DOMAIN**              | Your public domain. Do not include https:// or any trailing slashes.                                                                                                                                                           | example.com         |
| **ROOT_URL**            | The complete URL your users will use to access the server, including the secure protocol (https://).                                                                                                                           | https://example.com |
| **LETSENCRYPT_ENABLED** | Set to `false` to prevent misconfigurations as you’ll be using your manual certificates. Let's Encrypt requires outbound internet access to issue and renew certificates, which is not available in an air-gapped environment. | false               |
| **TRAEFIK_PROTOCOL**    | Set to `https` to ensure secure connections are enforced by the proxy.                                                                                                                                                         | https               |

Here is an example of the configuration:

```
DOMAIN=example.com
ROOT_URL=https://example.com
LETSENCRYPT_ENABLED=false
TRAEFIK_PROTOCOL=https
```

### 1d. Configure manual certificate and key for HTTPS {#1d-configure-manual-certificate-and-key-for-https}

If you are securing your deployment with HTTPS, make your TLS certificate and private key available to Traefik. The `compose.manual-cert.traefik.yml` file expects the following files:

- `fullchain.pem`

- `privkey.pem`

By default, these files are loaded from `/etc/traefik/certs` .

If your certificates are stored in a different location on the airgapped server, either move them to `/etc/traefik/certs` or update the volume mount in `compose.manual-cert.traefik.yml` to point to the directory containing your certificate files. For example:

```
- /your/custom/path:/certs:ro
```

Do not modify `/certs:ro`.

### Step 3: Transfer the required images and configurations {#step-3-transfer-the-required-images-and-configurations}

With your workspace configuration defined, pull the required Docker images on the internet-connected server and push them to the air-gapped private registry.

1.  Pull all the required docker images for your deployment:

    ```
    docker compose -f compose.database.yml -f compose.monitoring.yml -f compose.manual-cert.traefik.yml -f compose.yml -f docker.yml pull
    ```

    You can verify the downloaded images by running `docker images`.

2.  Tag the images for your private registry:

    ```
    for image in $(docker compose -f compose.database.yml -f compose.monitoring.yml -f compose.manual-cert.traefik.yml -f compose.yml -f docker.yml config --images); do
      docker tag $image <registry_ip_address>:5000/$image
    done
    ```

    Replace `<registry_ip_address:5000>` with the IP address of your registry host server and the appropriate port number, if your registry container is not running on port 5000.

3.  Verify the tagged images appear correctly:

    ```
    docker images
    ```

4.  If your registry uses HTTP, allow insecure access before pushing:

    ```
    sudo mkdir -p /etc/docker
    echo '{ "insecure-registries": ["<registry_ip_address>:5000"] }' | sudo tee /etc/docker/daemon.json
    sudo systemctl restart docker
    ```

    Replace `<registry_ip_address:5000>` accordingly.

5.  Push all the tagged images to the air-gapped registry:

    ```
    for image in $(docker compose -f compose.database.yml -f compose.monitoring.yml -f compose.manual-cert.traefik.yml -f compose.yml -f docker.yml config --images); do
      docker push <registry_ip_address>:5000/$image
    done
    ```

    Replace `<registry_ip_address:5000>` accordingly. Once completed, your private registry will hold all the images needed to deploy Rocket.Chat.

6.  Transfer the `rocketchat-compose` directory to the second air-gapped server where Rocket.Chat will be deployed:

    ```
    scp -r -i [key] rocketchat-compose <user_name@target_ip_address:/destination_path>
    ```

    Update the following with the appropriate values:

    - `key`: The key to access the server where the rocketchat-compose directory should be sent.

    - `user_name@target_ip_address`: The username and IP address of the second air-gapped server where Rocket.Chat willl be deployed.

    - `destination_path`: The directory path on the registry host server where the file should be located.

For examaple:

```
scp -r -i "general.pem" rocketchat-compose ubuntu@172.31.81.10:/home/ubuntu
```

### Step 4: Update compose files to point to your private registry {#step-4-update-compose-files-to-point-to-your-private-registry}

Go to the second air-gapped server where Rocket.Chat will be deployed and continue with these steps:

1.  If your registry uses HTTP, configure insecure registry access:

    ```
    sudo mkdir -p /etc/docker
    echo '{ "insecure-registries": ["<registry_ip_address>:5000"] }' | sudo tee /etc/docker/daemon.json
    sudo systemctl restart docker
    ```

    Replace `<registry_ip_address:5000>` with the IP address of your registry host server and the appropriate port number, if your registry container is not running on port 5000.

2.  From inside the `rocketchat-compose` directory, run the following script to rewrite all image references:

    ```
    REGISTRY="<registry_ip_address>:5000"

    # compose.manual-cert.traefik.yml
    sed -i "s|docker.io/alpine|$REGISTRY/docker.io/alpine|g" compose.manual-cert.traefik.yml
    sed -i "s|docker.io/traefik|$REGISTRY/docker.io/traefik|g" compose.manual-cert.traefik.yml

    # compose.monitoring.yml
    sed -i "s|docker.io/grafana/grafana|$REGISTRY/docker.io/grafana/grafana|g" compose.monitoring.yml
    sed -i "s|docker.io/grafana/loki|$REGISTRY/docker.io/grafana/loki|g" compose.monitoring.yml
    sed -i "s|docker.io/otel/opentelemetry-collector-contrib|$REGISTRY/docker.io/otel/opentelemetry-collector-contrib|g" compose.monitoring.yml
    sed -i "s|docker.io/prom/node-exporter|$REGISTRY/docker.io/prom/node-exporter|g" compose.monitoring.yml
    sed -i "s|docker.io/prom/prometheus|$REGISTRY/docker.io/prom/prometheus|g" compose.monitoring.yml

    # compose.database.yml
    sed -i "s|docker.io/mongodb/mongodb-community-server|$REGISTRY/docker.io/mongodb/mongodb-community-server|g" compose.database.yml
    sed -i "s|docker.io/nats|$REGISTRY/docker.io/nats|g" compose.database.yml
    sed -i "s|docker.io/natsio/prometheus-nats-exporter|$REGISTRY/docker.io/natsio/prometheus-nats-exporter|g" compose.database.yml
    sed -i "s|docker.io/percona/mongodb_exporter|$REGISTRY/docker.io/percona/mongodb_exporter|g" compose.database.yml

    # compose.yml
    sed -i "s|registry.rocket.chat/rocketchat/rocket.chat|$REGISTRY/registry.rocket.chat/rocketchat/rocket.chat|g" compose.yml
    ```

    Replace `<registry_ip_address:5000>` with the IP address of your registry host server and the appropriate port number, if your registry container is not running on port 5000.

3.  Verify that all image paths have been updated correctly:

    ```
    grep -r "image:" compose.yml compose.database.yml compose.monitoring.yml compose.manual-cert.traefik.yml
    ```

    Every image path in the output should now begin with your registry address. Once confirmed, proceed to deploy Rocket.Chat.

### Step 5: Deploy Rocket.Chat from the private registry {#step-5-deploy-rocketchat-from-the-private-registry}

1.  Run the deployment as usual, but the images will now pull from your private registry instead of Docker Hub. Start the services:

    ```
    docker compose -f compose.database.yml -f compose.monitoring.yml -f compose.manual-cert.traefik.yml -f compose.yml -f docker.yml up -d
    ```

2.  Verify containers are running:

    ```
    docker ps
    ```

3.  Check Rocket.Chat logs:

    ```
    docker compose logs -f rocketchat
    ```

    It should display an output like this with your site URL, which you can use to access your workspace.

![](/img/d360/image%2872%29.png)

Congratulations, you have successfully deployed Rocket.Chat in your air-gapped environment.

### Step 6: Access your Rocket.Chat workspace {#step-6-access-your-rocketchat-workspace}

1.  Once your Rocket.Chat instance is deployed, you can access the workspace through your web browser to begin your final configuration:

- **For local deployment**: Go to `http://localhost:3000`.

- **For production**: Navigate to the [domain](/docs/rocketchat-air-gapped-deployment#1c-configure-domain-and-reverse-proxy) you configured.

1.  On first load, a [setup wizard](https://docs.rocket.chat/docs/setup-your-workspace) prompts you to create your first admin user and complete the initial workspace setup.

#### Access monitoring dashboard {#access-monitoring-dashboard1}

You can access the Grafana dashboard via the URL corresponding to your [configured access method](/docs/rocketchat-air-gapped-deployment#1b-configure-monitoring):

- Via path: `https://your-domain.com/grafana`

- Via subdomain: `https://grafana.your-domain.com`

Sign in with the following credentials:

- **User**: `admin`

- **Password**: The password you set in the `GRAFANA_ADMIN_PASSWORD` variable in your `.env` file.

  @@ADM_OPEN warning@@

  The `GRAFANA_ADMIN_PASSWORD` you set in the `.env` file is only applied once during the first setup of the container. To update your password later, you must change it directly within your [Grafana user preferences](https://grafana.com/docs/grafana/latest/administration/user-management/user-preferences/).

  @@ADM_CLOSE@@

For more details on how to monitor your workspace metrics and logs, refer to the [Monitor Workspace Logs and Metrics guide](/docs/access-workspace-logs).

## Next steps {#next-steps}

Once your air-gapped workspace is deployed successfully,

1.  Register your workspace following the [Air-Gapped Workspace Registration guide](/docs/air-gapped-workspace-registration).

2.  [Apply the workspace license](/docs/air-gapped-license) to unlock premium features.

Congratulations, you are ready to begin using your workspace! You can also refer to [Air-Gapped Workspace Configuration](/docs/air-gapped-workspace-configuration) for making additional configurations to your workspace.

To learn more about your workspace, you can refer to the following:

- [User Guides](/user-guides): Learn the basics of your Rocket.Chat account, the types of rooms, and how to communicate with your workspace users.

- [Workspace Administration](/workspace-administration): Administrators and owners can set and manage various configurations.
