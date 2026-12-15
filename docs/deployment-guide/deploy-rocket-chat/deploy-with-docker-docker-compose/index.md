---
title: "Deploy with Docker and Docker Compose"
slug: /docs/deploy-with-docker-docker-compose
custom_edit_url: null
---

# Deploy with Docker and Docker Compose
Deploying Rocket.Chat using Docker and Docker Compose is a highly recommended deployment method for running Rocket.Chat due to its simplicity and flexibility.

In this guide, you'll learn how to:

- [Deploy Rocket.Chat using Docker Compose](/docs/deploy-with-docker-docker-compose#step-1-install-docker-docker-compose-and-git)

- [Update Rocket.Chat to a newer version](/docs/deploy-with-docker-docker-compose#update-rocketchat-on-docker)

- [Update MongoDB to a compatible version on Docker](/docs/deploy-with-docker-docker-compose#update-mongodb-on-docker)

- [Back up and restore your MongoDB database](/docs/deploy-with-docker-docker-compose#back-up-and-restore-mongodb-data-on-docker)

- [Configure Rocket.Chat using environment variables on Docker](/docs/deploy-with-docker-docker-compose#set-rocketchat-deployment-environment-variable-on-docker)

What you will have at the end of this guide:

- A running Rocket.Chat workspace.

- A reverse proxy (Traefik or Nginx) handling HTTPS traffic.

- A monitoring stack for your workspace

:::tip

For organizations that require FIPS compliance, visit the [FIPS Compliance Guide](/docs/fips-compliance-guide) for more details.

:::

## Prerequisites {#prerequisites}

Before you begin, ensure the following requirements are met:

- **System requirements**: Review the [System Requirements guide](/docs/system-requirements) to confirm your environment is compatible.

- **Domain**: A domain is required for production deployments. Ensure your domain's A record (or CNAME record) points to the public IP address of the server running Docker.

- **Firewall**: If your server has an active firewall, you may need to whitelist specific URLs to allow communication with Rocket.Chat's cloud services (e.g., push notifications, marketplace). Refer to the [Firewall Configuration documentation](/docs/firewall-configuration) for the complete list of required URLs.

## Step 1: Install Docker, Docker Compose, and Git {#step-1-install-docker-docker-compose-and-git}

This guide is intended for Linux users. For other OS or alternative installation methods, refer to the official [Docker documentation](https://docs.docker.com/compose/install/) and [Git documentation](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git).

1.  [Docker](https://docs.docker.com/install), [Docker Compose](https://docs.docker.com/compose/install/) (Docker Compose v2) and [Git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git) are required. If you don't have them installed, you can conveniently set them up in Linux distributions with the command below:

    ```
    curl -L https://get.docker.com | sh # Install Docker
    sudo apt install git # Install Git
    ```

2.  To run Docker commands without using `sudo`, add your current user to the Docker group.

    1.  Find your current username with this command:

        ```
        whoami
        ```

    2.  Add your user to the docker group, substituting \$USER with your username if needed:

        ```
        sudo usermod -aG docker $USER
        ```

    3.  Reboot for the change to take effect:

        ```
        sudo reboot
        ```

With Docker and Git in place, you are ready to fetch the Rocket.Chat configuration files.

## Step 2: Clone the official Rocket.Chat configuration repository {#step-2-clone-the-official-rocketchat-configuration-repository}

The official [rocketchat-compose repository](https://github.com/RocketChat/rocketchat-compose) contains all the configuration files you need to successfully deploy Rocket.Chat using Docker Compose.

1.  Clone the repository using Git and navigate to the cloned directory:

    ```
    git clone --depth 1 https://github.com/RocketChat/rocketchat-compose.git
    cd rocketchat-compose
    ```

    This repository includes:

    1.  `compose.yml` : The main configuration file for Docker Compose to deploy Rocket.Chat.

    2.  `.env.example` : An example environment file for customizing your deployment.

    3.  Additional configs: Other configuration files to support your deployment, such as database, Traefik (for reverse proxy and HTTPS) and monitoring tools.

Avoid editing these compose files directly. All deployment configuration can be managed through a single `.env`, which you’ll create in the next step.

## Step 3: Configure Rocket.Chat {#step-3-configure-rocketchat}

All deployment configurations like version, domain, reverse proxy, monitoring credentials can be controlled through variables in a `.env` file.

1.  Start by copying the provided example file:

    ```
    cp .env.example .env
    ```

    This command creates the `.env` file where you can now define your deployment variables, such as the desired Rocket.Chat version and your workspace URL.

2.  Open the file for editing:

    ```
    nano .env
    ```

Work through the configuration sections below before saving. Each section covers a distinct area of your deployment.

### 3a. Set Rocket.Chat version {#3a-set-rocketchat-version}

Locate the `RELEASE` variable and set it to the exact version of Rocket.Chat you wish to deploy. A full list of available stable releases is on the [Rocket.Chat release notes](https://github.com/RocketChat/Rocket.Chat/releases). For example, to set Rocket.Chat 8.8.0:

```
RELEASE=8.8.0
```

:::note

For production environments, it’s strongly recommended to specify a fixed version number (e.g., 8.8.0) instead of using `latest`. This prevents unexpected issues from automatic, breaking updates.

:::

:::warning

MongoDB 8.x may fail to start on Ubuntu 26.04 due to an upstream MongoDB compatibility issue. For now, use Ubuntu 24.04 LTS or another supported Ubuntu version instead. See the [MongoDB note](https://www.mongodb.com/docs/manual/release-notes/8.2/) for more details.

:::

### 3b. Configure monitoring {#3b-configure-monitoring}

The [repository](https://github.com/RocketChat/rocketchat-compose) includes a ready-to-use observability stack: [Prometheus](https://prometheus.io/) collects metrics, [Loki](https://grafana.com/oss/loki/) aggregates logs, and [Grafana](https://grafana.com/) provides a dashboard for visualizing both. This setup allows you to visualize key metrics, track performance, and gain insights into the health of your Rocket.Chat instance.

You can choose to access Grafana either through a **URL path** (e.g., `https://your-domain.com/grafana`) or a **subdomain** (e.g., `https://grafana.your-domain.com`).

#### Grafana via a path

This option is ideal for local development or single-domain setups, accessing your Grafana dashboard as a subdirectory (e.g., `https://your-domain.com/grafana`).

To configure this, follow these steps in the `.env` file:

1.  You can use the default values for the following variables:

    1.  `GRAFANA_DOMAIN`: Leave this variable empty.

    2.  `GRAFANA_PATH`: Set this to your desired path, ensuring there is no trailing slash (e.g., `/grafana`).

        ```
        GRAFANA_DOMAIN=
        GRAFANA_PATH=/grafana
        ```

2.  Set a strong password for the Grafana `admin` user by updating the `GRAFANA_ADMIN_PASSWORD` variable:

    ```
    GRAFANA_ADMIN_PASSWORD=your_secure_password
    ```

After deployment, Grafana will be available at `https://your-domain.com/grafana`.

#### Grafana via a subdomain

Accessing your Grafana dashboard through a dedicated subdomain is the recommended approach for production environments, as it provides a cleaner and more secure access point.

To set this up, follow these steps:

1.  In your DNS settings, create an A record for your desired subdomain (e.g., `grafana.your-domain.com`) and point it to your server's public IP address.

2.  Configure the following Grafana variables in the `.env`:

    1.  `GRAFANA_DOMAIN`: Set this to the subdomain for accessing the Grafana dashboard. (e.g., `grafana.your-domain.com`).

    2.  `GRAFANA_PATH`: Leave this variable empty.

        ```
        GRAFANA_DOMAIN=grafana.your-domain.com
        GRAFANA_PATH=
        ```

3.  Set a strong password for the Grafana `admin` user by updating the `GRAFANA_ADMIN_PASSWORD` variable:

    ```
    GRAFANA_ADMIN_PASSWORD=your_secure_password
    ```

After deployment, Grafana will be available at `https://grafana.your-domain.com`.

### 3c. Configure domain and reverse proxy {#3c-configure-domain-and-reverse-proxy}

Your reverse proxy determines how users access your workspace and whether connections are secured with HTTPS. The [repository](https://github.com/RocketChat/rocketchat-compose) ships with **Traefik as the default and recommended** reverse proxy. Nginx can also be used as an alternative for teams that already operate it or have specific infrastructure requirements. **Choose one option** and follow only that path.

#### Traefik

Traefik integrates directly with Docker and handles TLS certificate provisioning automatically via Let's Encrypt, making it the simpler choice for most deployments.

### Local deployment {#local-deployment}

If you are only testing Rocket.Chat locally on your machine and do not require external access or HTTPS, use the default values for these variables in the `.env` :

```
DOMAIN=localhost
ROOT_URL=http://localhost
```

Your workspace will be accessible at `http://localhost:3000` once successfully deployed.

### Production deployment {#production-deployment}

:::note

Before proceeding, verify that your domain's A record (or optional CNAME record) is correctly pointed to the public IP address of the server where you are running Docker. Traefik cannot provision a certificate for a domain it cannot reach.

:::

For a publicly accessible and secure production deployment, update the following variables in your `.env` file:

|                         |                                                                                                      |                     |
|-------------------------|------------------------------------------------------------------------------------------------------|---------------------|
| **Field**               | Description                                                                                          | Example             |
| **DOMAIN**              | Your public domain. Do not include https:// or any trailing slashes.                                 | example.com         |
| **ROOT_URL**            | The complete URL your users will use to access the server, including the secure protocol (https://). | https://example.com |
| **LETSENCRYPT_ENABLED** | Set to `true` to enable Traefik to automatically obtain and renew certificates.                      | true                |
| **LETSENCRYPT_EMAIL**   | Your valid email address for certificate renewal and security notifications from Let's Encrypt.      | demo@email.com      |
| **TRAEFIK_PROTOCOL**    | Set to `https` to ensure secure connections are enforced by the proxy.                               | https               |

Here is an example of the configuration:

```
DOMAIN=example.com
ROOT_URL=https://example.com
LETSENCRYPT_ENABLED=true
LETSENCRYPT_EMAIL=demo@email.com
TRAEFIK_PROTOCOL=https
```

Once these variables are set, you can proceed to adding [optional configurations](/docs/deploy-with-docker-docker-compose#3d-optional-configurations) as required.

#### Nginx

With Nginx, Rocket.Chat runs locally on port 3000 and Nginx acts as the public-facing reverse proxy, handling HTTPS and forwarding traffic to the local service. This setup requires a few additional manual steps compared to Traefik.

:::note

Before proceeding, verify that your domain's A record (or optional CNAME record) is correctly pointed to the public IP address of the server where you are running Docker.

:::

#### Step 1: Configure Rocket.Chat to bind to localhost {#step-1-configure-rocketchat-to-bind-to-localhost}

1.  In your `.env` file, set the following default values to ensure Rocket.Chat runs locally so that Nginx can proxy requests to it:

    ```
    DOMAIN=localhost
    ROOT_URL=http://localhost
    LETSENCRYPT_ENABLED=false
    LETSENCRYPT_EMAIL=demo@email.com
    TRAEFIK_PROTOCOL=http
    ```

2.  Save the `.env` changes.

#### Step 2: Obtain a TLS certificate from Let's Encrypt {#step-2-obtain-a-tls-certificate-from-lets-encrypt}

Use Let's Encrypt to get a free & open-source TLS certificate by following these steps:

1.  Install Certbot, the Let's Encrypt certificate client.

    For Debian-based distributions such as Debian and Ubuntu use :

    ```
    sudo apt update
    sudo apt install certbot
    ```

    For RPM-based distributions such as Redhat and Centos, use:

    ```
    sudo yum install yum-utils
    sudo yum install certbot
    ```

    > Installation commands may vary depending on your Linux distribution and version.

2.  Request a certificate for your domain from Let's Encrypt with this command:

    ```
    sudo certbot certonly --standalone --email <emailaddress@email.com> -d <domain.com> -d <subdomain.com>
    ```

    1.  Replace `<emailaddress@email.com>` and `<domain.com>` with your actual email address and domain name for Rocket.Chat.

    2.  If you’re configuring [Grafana via subdomain](/docs/deploy-with-docker-docker-compose#3b-configure-monitoring), replace `<subdomain.com>` with the Grafana subdomain (e.g., `grafana.your-domain.com`), otherwise remove it.

    If successful, your certificate files will be stored in `/etc/letsencrypt/live/<your.domain.com>/`. You will reference these paths in the Nginx configuration below.

#### Step 3: Install and configure Nginx {#step-3-install-and-configure-nginx}

Now, link your domain to the Rocket.Chat service running locally on port 3000. Nginx will serve as the secure public entry point, handling HTTPS traffic on port 443 and directing requests to the local Rocket.Chat and Grafana services.

1.  Install Nginx web server:

    ```
    sudo apt-get install nginx
    ```

2.  Backup the default config file for reference:

    ```
    cd /etc/nginx/sites-available
    sudo mv default default.reference
    ```

3.  Create a new site configuration for Rocket.Chat:

    ```
    sudo nano /etc/nginx/sites-available/default
    ```

4.  Add your Nginx configuration to the file: The configuration you choose depends on how you configured Grafana during [monitoring](/docs/deploy-with-docker-docker-compose#3b-configure-monitoring).

    If Grafana is configured via a URL path (e.g.,` https://your-domain.com/grafana`), paste the following into the file:

    ```
     server {
         listen 443 ssl;
         server_name <ABC.DOMAIN.COM>; 
         ssl_certificate /etc/letsencrypt/live/<ABC.DOMAIN.COM>/fullchain.pem; 
         ssl_certificate_key /etc/letsencrypt/live/<ABC.DOMAIN.COM>/privkey.pem; 
         ssl_protocols TLSv1 TLSv1.1 TLSv1.2;
         ssl_prefer_server_ciphers on;
         ssl_ciphers 'EECDH+AESGCM:EDH+AESGCM:AES256+EECDH:AES256+EDH';
         root /usr/share/nginx/html;
         index index.html index.htm;
         # Make site accessible from http://localhost/
         server_name localhost;
         location / {
             proxy_pass http://localhost:3000/;
             proxy_http_version 1.1;
             proxy_set_header Upgrade $http_upgrade;
             proxy_set_header Connection "upgrade";
             proxy_set_header Host $http_host;
             proxy_set_header X-Real-IP $remote_addr;
             proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
             proxy_set_header X-Forwarded-Proto https;
             proxy_set_header X-Nginx-Proxy true;
             proxy_redirect off;
         }
         # Grafana Reverse Proxy 
        location /grafana {
            proxy_pass http://localhost:5050/grafana;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection "upgrade";
            proxy_set_header Host $http_host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto https; # Crucial for secure path access
            proxy_set_header X-Nginx-Proxy true;
            proxy_redirect off;
        } 
     }
     server {
         listen 80;
         server_name <ABC.DOMAIN.COM>; 
         return 301 https://$host$request_uri;
     }
    ```

    1.  Replace `<ABC.DOMAIN.COM>` with your domain name.

      
    If Grafana is configured via a subdomain (e.g.,` https://grafana.your-domain.com`), paste the following into the file:

    ```
     server {
         listen 443 ssl;
         server_name <ABC.DOMAIN.COM>; 
         ssl_certificate /etc/letsencrypt/live/<ABC.DOMAIN.COM>/fullchain.pem; 
         ssl_certificate_key /etc/letsencrypt/live/<ABC.DOMAIN.COM>/privkey.pem; 
         ssl_protocols TLSv1 TLSv1.1 TLSv1.2;
         ssl_prefer_server_ciphers on;
         ssl_ciphers 'EECDH+AESGCM:EDH+AESGCM:AES256+EECDH:AES256+EDH';
         root /usr/share/nginx/html;
         index index.html index.htm;
         # Make site accessible from http://localhost/
         server_name localhost;
         location / {
             proxy_pass http://localhost:3000/;
             proxy_http_version 1.1;
             proxy_set_header Upgrade $http_upgrade;
             proxy_set_header Connection "upgrade";
             proxy_set_header Host $http_host;
             proxy_set_header X-Real-IP $remote_addr;
             proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
             proxy_set_header X-Forwarded-Proto https;
             proxy_set_header X-Nginx-Proxy true;
             proxy_redirect off;
         }
     }
    server {
        listen 443 ssl;
        server_name <GRAFANA.ABC.DOMAIN.COM>; 
         ssl_certificate /etc/letsencrypt/live/<ABC.DOMAIN.COM>/fullchain.pem;
         ssl_certificate_key /etc/letsencrypt/live/<ABC.DOMAIN.COM>/privkey.pem;
        location / {
            proxy_pass http://localhost:5050/; # Note the change here (no /grafana suffix)
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection "upgrade";
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto https;
        }
    }
    server {
         listen 80;
         server_name <ABC.DOMAIN.COM>; 
         return 301 https://$host$request_uri;
     }
    ```

    1.  Replace `<ABC.DOMAIN.COM>` with your domain name.

    2.  Replace `<GRAFANA.ABC.DOMAIN.COM>` with your Grafana subdomain name.

5.  Validate the configuration for syntax errors before continuing:

    ```
    sudo nginx -t
    ```

    A message saying “syntax is ok” and “test is successful” confirms the configuration is valid. Do not restart Nginx yet; you’ll do that after the Rocket.Chat deployment is running in [step 4](/docs/deploy-with-docker-docker-compose#step-4-launch-the-rocketchat-deployment).

    @@ADM_OPEN warning@@

    If you have security group restrictions, allow TCP/22 from your current IP for SSH connections and TCP/443 from the IP you plan to use for access.

    @@ADM_CLOSE@@

### 3d. Optional configurations {#3d-optional-configurations}

Here are some additional configurations that are not required to launch but may be relevant depending on your infrastructure. You can add them to your `.env` file before launching Rocket.Chat:

1.  **External MongoDB connection**: By default, the stack provisions a MongoDB container automatically. If you prefer to connect to an existing MongoDB instance (such as a managed service like MongoDB Atlas or a separately hosted replica set), configure the `MONGO_URL` in the `.env` file like this:

    ```
    MONGO_URL=mongodb://<user>:<pass>@host1:27017,host2:27017,host3:27017/<databaseName>?replicaSet=<replicaSet>&ssl=true&authSource=admin
    ```

    @@ADM_OPEN warning@@

    When using an external MongoDB instance, do not include `compose.database.yml` in your Docker Compose command, as it starts the bundled MongoDB container. Add `compose.nats.yml` to the command to start NATS separately.

    For full setup steps, including replica set requirements, connection string examples, and how to adjust the Compose command, see [Configure External MongoDB for Rocket.Chat.](/docs/configure-external-mongodb-for-rocket-chat)

    @@ADM_CLOSE@@

2.  **Registration token**: If you’ve received a [registration token](/docs/manage-workspace-registration#get-a-token) from our Sales team or Rocket.Chat Cloud, you can use it to automatically register your workspace upon initial startup. To do this, add the token to the `.env` file like this:

    ```
    REG_TOKEN=your_token_here
    ```

    @@ADM_OPEN note@@

    This step is optional, as you can also register the workspace through the [setup wizard UI](/docs/complete-the-setup-wizard) after deployment. Once the server successfully starts and registration is complete, the token is permanently stored in the database's cloud settings and is no longer required in the `.env` file. For security reasons, remove the token from your `.env` file after the first successful deployment.

    @@ADM_CLOSE@@

## Step 4: Launch the Rocket.Chat deployment {#step-4-launch-the-rocketchat-deployment}

With your `.env` file saved, start the deployment following the instructions that corresponds to the reverse proxy you configured in [Step 3](/docs/deploy-with-docker-docker-compose#3c-configure-domain-and-reverse-proxy):

#### Traefik

1.  Run the following command to download all the required Docker images (Rocket.Chat, MongoDB, Traefik, etc.) and start the containers in the background:

    ```
    docker compose \
      -f compose.monitoring.yml \
      -f compose.traefik.yml \
      -f compose.database.yml \
      -f compose.yml \
      -f compose.nats.yml \
      -f docker.yml \
      up -d
    ```

    Here’s a brief summary of what each file in the command does:

a\. `compose.yml`: Starts the Rocket.Chat application.

b\. `compose.database.yml`: Starts and manages the bundled MongoDB database that Rocket.Chat relies on by default.

c\. `compose.monitoring.yml`: Enables monitoring with **Prometheus** for collecting metrics, **Loki** for collecting logs, and **Grafana** for visualizing them in dashboards.

d\. `compose.traefik.yml`: Manages the **Traefik** reverse proxy, which handles routing and automatic HTTPS certificate generation from Let's Encrypt.

e\. `compose.nats.yml`: Starts NATS, the internal message broker used for communication between Rocket.Chat services.

f\. `docker.yml`: Provides Docker-specific configuration required to run the deployment with Docker Compose.

#### Nginx

1.  Navigate back to the cloned Rocket.Chat directory where you have the compose files.

2.  Download the required Docker images and start your Rocket.Chat services, explicitly omitting the Traefik configuration file (compose.traefik.yml):

    ```
    docker compose \
      -f compose.monitoring.yml \
      -f compose.database.yml \
      -f compose.yml \
      -f compose.nats.yml \
      -f docker.yml \
      up -d
    ```

    Here’s a brief summary of what each file in the command does:

    a\. `compose.yml`: Starts the Rocket.Chat application.

    b\. `compose.database.yml`: Starts and manages the bundled MongoDB database that Rocket.Chat relies on by default.

    c\. `compose.monitoring.yml`: Enables monitoring with **Prometheus** for collecting metrics, **Loki** for collecting logs, and **Grafana** for visualizing them in dashboards.

    d\. `compose.nats.yml`: Starts NATS, the internal message broker used for communication between Rocket.Chat services.

    e\. `docker.yml`: Provides Docker-specific configuration required to run the deployment with Docker Compose.

3.  Once the containers are up, restart Nginx to begin proxying traffic to Rocket.Chat:

    ```
    sudo systemctl restart nginx
    ```

You can easily customize your deployment by including only the services you need. For example, if you did not configure monitoring or Traefik, you can omit those `.yml` files:

```
docker compose -f compose.database.yml -f compose.yml -f compose.nats.yml up -d
```

To check that all services have successfully started, use this command to list all running containers:

```
docker ps -a
```

All services should show a status of `Up`. Some minor MongoDB services may also have a status of `Exited (0)`.

If you encounter issues during deployment, refer to the following resources for logging and troubleshooting:

- [Logging Rocket.Chat](/docs/deploy-with-docker-docker-compose#monitoring-and-logging-your-deployment)

- [Deployment FAQ](/docs/docker-deployment-faq)

- [MongoDB best practices](https://www.mongodb.com/docs/)

## Step 5: Access your Rocket.Chat workspace {#step-5-access-your-rocketchat-workspace}

1.  Once your Rocket.Chat instance is deployed, you can access the workspace through your web browser to begin your final configuration:

- **For local deployment**: Go to `http://localhost:3000`.

- **For production**: Navigate to the [domain](/docs/deploy-with-docker-docker-compose#3c-configure-domain-and-reverse-proxy) you configured.

1.  On first load, a [setup wizard](/docs/complete-the-setup-wizard) prompts you to create your first admin user and complete the initial workspace setup. Your workspace and email will be registered to the [Rocket.Chat Cloud portal](/docs/rocketchat-cloud) during this process.

### Access monitoring dashboard {#access-monitoring-dashboard}

You can access the Grafana dashboard via the URL corresponding to your [configured access method](/docs/deploy-with-docker-docker-compose#3b-configure-monitoring):

- Via path: `https://your-domain.com/grafana`

- Via subdomain: `https://grafana.your-domain.com`

Sign in with the following credentials:

- **User**: `admin`

- **Password**: The password you set in the `GRAFANA_ADMIN_PASSWORD` variable in your `.env` file.

  @@ADM_OPEN warning@@

  The `GRAFANA_ADMIN_PASSWORD` you set in the `.env` file is only applied once during the first setup of the container. To update your password later, you must change it directly within your [Grafana user preferences](https://grafana.com/docs/grafana/latest/administration/user-management/user-preferences/).

  @@ADM_CLOSE@@

For more details on how to monitor your workspace metrics and logs, refer to the [Monitor Workspace Logs and Metrics guide](/docs/access-workspace-logs).

## Step 6: Update file storage {#step-6-update-file-storage}

Rocket.Chat stores file uploads using GridFS by default. While this doesn't require extra setup, it's not ideal for production because it increases database load and reduces scalability performance. Rocket.Chat highly recommends using a dedicated object storage service such as [Amazon S3](/docs/file-storage#configure-amazon-s3-file-storage), [Google Cloud Storage (GCS)](/docs/file-storage#configure-google-cloud-storage), or [MinIO](/docs/configure-minio-storage). Refer to the [File Uploads guide](/docs/file-storage) for detailed instructions on configuring your preferred file storage solution.

------------------------------------------------------------------------

## Update Rocket.Chat on Docker {#update-rocketchat-on-docker}

:::warning

Updating the Rocket.Chat image will not affect your data, as it is stored persistently in the separate MongoDB service. Before you proceed, **consult the** [**general guidelines for updating Rocket.Chat**](/docs/guidelines-for-updating-rocketchat).

:::

To update your Rocket.Chat version:

1.  Modify the `RELEASE` variable in the `.env` file to point to the [release tag](https://github.com/RocketChat/Rocket.Chat/releases) of new version:

    ```
    RELEASE=<desired version>
    ```

    For example, `RELEASE=8.6.0`.

2.  From your deployment directory (the folder containing your compose files and .env), run the same set of compose files you originally deployed with to pull the new image and restart the Rocket.Chat container. For example:

    ```
    docker compose -f compose.database.yml -f compose.yml up -d
    ```

    Include every compose file used in your original deployment command (for example, monitoring or Traefik files), otherwise those services are dropped from the project definition.

    @@ADM_OPEN note@@

    Refer to [the official documentation](/docs/deploy-with-docker-docker-compose#rocketchat-docker-images) for more details on Rocket.Chat Docker images.

    @@ADM_CLOSE@@

3.  After a few minutes, check that the new container is running:

    ```
    docker ps
    ```

    You should see a new Rocket.Chat container running with the updated version tag.

4.  Go to **Manage** \> **Workspace** to verify the updated Rocket.Chat version and its support window.

------------------------------------------------------------------------

## Update MongoDB on Docker {#update-mongodb-on-docker}

Upgrading or downgrading your MongoDB instance may be required when moving between major Rocket.Chat releases. Your Rocket.Chat workspace stores its data in a dedicated MongoDB service. Updating the Rocket.Chat container does not modify your stored data, as long as the MongoDB volume remains intact.

This section explains how to safely change your MongoDB version for Rocket.Chat in Docker, whether you are upgrading to a newer release or downgrading to an earlier one.

#### Upgrade MongoDB

:::warning

Before you proceed, **consult the** [**general guidelines for updating MongoDB**](/docs/guidelines-for-updating-rocketchat#3-review-and-update-mongodb).

:::

If you are moving to a higher MongoDB version, follow the steps below:

1.  Ensure that the MongoDB image for the target version is available on Docker Hub under [mongodb-community-server](https://hub.docker.com/r/mongodb/mongodb-community-server). Look for an image tagged `<version>-ubi8`.

2.  Set or modify the `MONGODB_VERSION` variable in the `.env` file to point to your desired MongoDB version.

    ```
    MONGODB_VERSION=<version>
    ```

    For example, `MONGODB_VERSION=8.0`.

3.  Run the following command to pull the new image and restart the MongoDB container:

    ```
    docker compose -f  compose.database.yml up -d
    ```

    @@ADM_OPEN note@@

    Refer to [the official documentation](/docs/deploy-with-docker-docker-compose#rocketchat-docker-images) for more details on Rocket.Chat Docker images.

    @@ADM_CLOSE@@

4.  After a few minutes, check that the new container is running:

    ```
    docker ps
    ```

    You should see a new MongoDB container running with the updated version tag.

#### Downgrade MongoDB

MongoDB does not support direct binary downgrades if the data files were created by a newer version. To safely downgrade, you must first lower the Feature Compatibility Version (FCV) before changing the MongoDB image. Failing to set the FCV before switching binaries will cause MongoDB to exit with an error and the container will repeatedly restart.

:::note

Before you proceed, ensure that the MongoDB image for the targeted version is available on Docker Hub under [mongodb-community-server](https://hub.docker.com/r/mongodb/mongodb-community-server). Look for an image tagged `<version>-ubi8`.

:::

To downgrade your MongoDB version in Rocket.Chat, continue with these steps:

1.  Before making any changes, create a full database backup:

    ```
    docker exec <mongo-container_name> sh -c 'mongodump --archive' > db.dump
    ```

    Replace `<mongo-container_name>` with the current name of the MongoDB container.

2.  Enter the MongoDB container:

    ```
    docker exec -it  <mongo-container_name> bash
    ```

3.  Access the MongoDB shell:

    ```
    mongosh
    ```

4.  Once in the shell, switch to the database:

    ```
    use rocketchat
    ```

5.  Check the current Feature Compatibility Version:

    ```
    db.adminCommand({ getParameter: 1, featureCompatibilityVersion: 1 })
    ```

    The returned version should match your current MongoDB binary (for example, `8.2`).

6.  Set the FCV to the version you intend to downgrade to:

    ```
    db.adminCommand({
      setFeatureCompatibilityVersion: "<version>",
      confirm: true
    })
    ```

7.  Confirm that the FCV now matches the target version:

    ```
    db.adminCommand({ getParameter: 1, featureCompatibilityVersion: 1 })
    ```

8.  Exit the mongo shell and shut down the MongoDB container:

    ```
    docker compose -f compose.database.yml down
    ```

9.  Set or modify the `MONGODB_VERSION` variable in the `.env` file to point to your desired MongoDB version:

    ```
    MONGODB_VERSION=<version>
    ```

    For example, MONGODB_VERSION=8.0.

10. Then, pull and start the database container:

    ```
    docker compose -f  compose.database.yml up -d
    ```

11. After a few minutes, confirm that the new MongoDB container is running:

    ```
    docker ps
    ```

    A new MongoDB container is now running with the updated version tag.

    You can also double-check the MongoDB version in the container with this command:

    ```
    docker exec -it <mongo-container_name> mongosh --eval "db.version()"
    ```

------------------------------------------------------------------------

## Set Rocket.Chat deployment environment variable on Docker {#set-rocketchat-deployment-environment-variable-on-docker}

[Environment variables](/docs/deployment-environment-variables) are additional settings that impact your workspace deployment and configuration. Refer to the [official documentation](/docs/deployment-environment-variables) to learn more about Rocket.Chat deployment environment variables.

To set up an environment variable in Docker,

1.  Go to your Rocket.Chat directory and open your `compose.yml` file:

    ```
    nano compose.yml
    ```

2.  Add the environment variable under the `environment` section of the `rocketchat` service. For example, to override the [SMTP Host setting](/docs/configure-email), add:

    ```
    services:
      rocketchat:
        ...
        environment:
          ...
          OVERWRITE_SETTING_SMTP_Host: "my.smtp.server.com"
    ```

    @@ADM_OPEN note@@

    **Tip**: This is the same section where `ROOT_URL`, `MONGO_URL`, etc. are defined.

    @@ADM_CLOSE@@

3.  Restart your Rocket.Chat container to apply the changes:

    ```
    docker compose stop rocketchat
    docker compose rm rocketchat
    docker compose up -d rocketchat
    ```

For a full list of available environment variables, refer to [Deployment Environment Variables](/docs/deployment-environment-variables).

------------------------------------------------------------------------

## Additional operations {#additional-operations}

### Back up and restore MongoDB data on Docker {#back-up-and-restore-mongodb-data-on-docker}

Rocket.Chat stores all workspace data in MongoDB. Follow the steps in the commands below to back up and restore your database when running in Docker.

#### Back up your MongoDB database on Docker {#back-up-your-mongodb-database-on-docker}

1.  List all running Docker containers to find the name of your MongoDB service

    ```
    docker ps -a
    ```

    @@ADM_OPEN warning@@

    Take note of your mongo container name (e.g., `rocketchat-mongodb-1` )

    @@ADM_CLOSE@@

2.  Run this command to dump the database into a binary file `db.dump` :

    ```
    docker exec <container_name> sh -c 'mongodump --archive' > db.dump
    ```

    When successful, you should see `db.dump` file in the current directory.

#### Restore MongoDB database backup on Docker {#restore-mongodb-database-backup-on-docker}

To restore the data, use mongorestore inside the MongoDB container, piping the data from your local db.dump file.

```
docker exec -i <container_name> sh -c 'mongorestore --archive' < db.dump
```

#### Export to an external database (e.g., MongoDB Atlas) {#export-to-an-external-database-eg-mongodb-atlas}

If you are migrating your data or performing an offline restore, you can use the local `db.dump` file directly with an external MongoDB connection string.

```
mongorestore --uri mongodb+srv://<user>:<password>@cluster0.w2btl.mongodb.net --archive=db.dump
```

------------------------------------------------------------------------

### Rocket.Chat Docker images {#rocketchat-docker-images}

Rocket.Chat provides an [official Docker image repository](https://hub.docker.com/r/rocketchat/rocket.chat/tags) maintained by the Rocket.Chat team. When setting up your deployment, you specify which Rocket.Chat version to use by adding the image tag.

The base image path is: `registry.rocket.chat/rocketchat/rocket.chat:<tag>`.

Here are the available image tags:

1.  **Specific release tags** (recommended for production): You can lock your workspace to a specific Rocket.Chat version using a fixed version tag. This is the best practice for production environments because it prevents unexpected major updates and ensures you only upgrade when you are ready to perform backups and check database compatibility. For example, `registry.rocket.chat/rocketchat/rocket.chat:6.6.0`. Check out the [release notes](https://github.com/RocketChat/Rocket.Chat/releases) or [Docker Hub tags](https://hub.docker.com/r/rocketchat/rocket.chat/tags/) for the various Rocket.Chat releases.

2.  **Latest** **tag**: The `latest` tag points to the most recent Rocket.Chat build available in the registry. This may include recent changes and is useful for testing newer versions. Using this tag for production deployments is not recommended.

3.  **Develop** **build**: The `develop` tag tracks the develop branch and includes the newest, untested changes. This tag is intended for development and experimentation only and should not be used in production.

------------------------------------------------------------------------

### Monitoring and logging your deployment {#monitoring-and-logging-your-deployment}

Effective logging helps you monitor the health and status of your Rocket.Chat deployment. This section covers logging for Rocket.Chat, MongoDB, and reverse proxies like Traefik or Nginx.

To check the status and logs of your containers, follow these steps:

1.  Use one of the following commands to view containers in your Docker environment:

    ```
    docker ps        # Shows currently running containers with details like ID, status, and ports  
    docker ps -a     # Lists all containers, including stopped ones  
    docker compose ps  # Lists services managed by Docker Compose  
    ```

    These commands help you identify the containers running Rocket.Chat, MongoDB, Traefik, and related services.

2.  Once you identify the relevant container or service, use one of the following commands to inspect logs:

    ```
    docker compose logs -f <service_name>  # Shows realtime logs for a service managed by Docker Compose  
    docker logs <container_name>       # Displays logs for the specific container  
    docker logs -f <container_name>    # Shows real-time logs for a container
    docker logs --tail 10 <container_name> # Displays the last 10 lines of logs  
    ```

    @@ADM_OPEN note@@

    - Replace `<container_name>` and `<service_name>` with the appropriate values.

    - Rocket.Chat logs to stdout, so there isn't a specific log file within the container. The Docker logging system captures these stdout logs, making them accessible through the docker logs command

    @@ADM_CLOSE@@

3.  To inspect MongoDB’s health, run:

    ```
    docker exec -it <mongodb_container_name> mongosh --eval "db.runCommand({ serverStatus: 1 })"
    ```

    This command returns detailed MongoDB server status information.

    @@ADM_OPEN note@@

    Replace `<mongodb_container_name>` with your MongoDB container name.

    @@ADM_CLOSE@@

4.  If using **Nginx** as a reverse proxy, logs are stored inside the container at `/var/log/nginx/`. To view logs, run:

    ```
    sudo tail -f /var/log/nginx/access.log  # Access logs  
    sudo tail -f /var/log/nginx/error.log   # Error logs  
    ```

Encountering issues with your deployment? See the [Deployment FAQ](/docs/deployment-faq) for detailed troubleshooting assistance.

To configure your workspace and onboard your team, see [Accessing your workspace](/docs/access-your-workspace-as-admin).

------------------------------------------------------------------------

## Next steps {#next-steps}

Explore the following resources to continue setting up your workspace:

- [User Guides](/docs/user-guide): Learn the basics of your Rocket.Chat account, the types of rooms, and how to communicate with your workspace users.

- [Workspace Administration](/docs/administrators-guide): Administrators and owners can set and manage various configurations.

- [Marketplace](/docs/rocketchat-marketplace): Explore the available apps to enhance your workspace.
