---
title: "Deployment and Update FAQ"
description: "Review deployment FAQs for Rocket Chat. Ensure secure setup and operational resilience."
slug: /docs/deployment-faq
custom_edit_url: null
---

# Deployment and Update FAQ
<details>
<summary>What are the different deployment options?</summary>

Rocket.Chat supports the following deployment methods:

- [Air-gapped deployment](/docs/rocketchat-air-gapped-deployment) with Docker to use Rocket.Chat in an isolated environment.

- [Cloud-hosted](/docs/rocketchat-cloud-hosting-service-level-agreement-sla) workspace with tiers of various hosting services.

- [Self-managed workspaces](https://docs.rocket.chat/docs/deploy-rocketchat#deploy-selfmanaged-workspaces) where you can deploy Rocket.Chat yourself using Docker, Kubernetes, or Podman.

- [Launchpad](/docs/deploy-with-launchpad) (CLI) that provides a quick, comprehensive solution for deploying Rocket.Chat with Kubernetes.

</details>

## Updating Rocket.Chat {#updating-rocketchat}

<details>
<summary>How do I update a Rocket.Chat deployment?</summary>

For deployment-specific update instructions, see the following resources:

- **Docker:** [Update Rocket.Chat on Docker](/docs/deploy-with-docker-docker-compose#update-rocketchat-on-docker)

- **Kubernetes:** [Update Rocket.Chat on Kubernetes](/docs/deploy-with-kubernetes#updating-rocketchat-on-kubernetes)

- **Podman:** [Update Rocket.Chat on Podman](/docs/deploy-with-podman#update-rocketchat-on-podman)

Additional resources:

- [Guidelines for Updating Rocket.Chat](/docs/guidelines-for-updating-rocketchat)

- [System Requirements](/docs/system-requirements)

</details>

<details>
<summary>Why am I seeing a message about a “Unique ID change detected”?</summary>

This message appears when Rocket.Chat detects changes that may indicate a new deployment or a significant workspace configuration update. To prevent issues caused by cloned or duplicated deployments, Rocket.Chat uses a fingerprint system to verify the identity of each workspace.

**What is the Unique ID?**

The Unique ID is a hash that uniquely identifies a Rocket.Chat server. It is generated automatically the first time the server starts. This ID ensures that cloud features (such as license validation and push notifications) are associated with a single workspace.

**Why would the Unique ID trigger a warning?**

If a database is copied (for example, during cloning, migration, or scaling), the Unique ID is copied as well. This can unintentionally result in multiple deployments sharing the same ID.

To detect this, Rocket.Chat uses a fingerprint based on:

- The Site URL

- The database connection string

If either of these values changes, the fingerprint becomes invalid, and admins are asked to confirm whether the change was expected or represents a new deployment.

**What should I do?**

**If this is an expected configuration change:**

*(for example, you updated the Site URL or changed database settings)*

- It is safe to confirm the update.

- The workspace fingerprint will be validated again.

- The Cloud ID will remain the same.

:::warning

If you changed the **Site URL**, this does **not** automatically update your premium license. If your workspace uses a premium license, it may still be tied to the previous URL. This can result in a **“URL validation failed”** error after confirming the update. In this case, you will need to **contact your Customer Success Manager (CSM)** to update or reprovision your license.

:::

**If this is a new deployment:**

*(for example, a cloned or duplicated instance)*

- Confirm it as a new workspace.

Rocket.Chat will then:

- Generate a new Unique ID

- Reset all cloud connections

- Clear the cloud workspace link

- Reset the cloud license

:::note

Confirming a new workspace when it is not actually new can lead to issues with statistics, cloud services, and licensing. Make sure you choose the correct option before confirming.

:::

</details>

## Updating MongoDB {#updating-mongodb}

<details>
<summary>Why do I see a MongoDB deprecated warning immediately after an update?</summary>

This warning appears when your MongoDB is not compatible with your current Rocket.Chat version.

To resolve this, upgrade MongoDB to a version supported by the Rocket.Chat [release](https://github.com/RocketChat/Rocket.Chat/releases) you're targeting. The supported MongoDB versions are displayed under the **Engine versions** section for each release.

</details>

<details>
<summary>Are there any recommendations for updating MongoDB?</summary>

Updating MongoDB safely is essential to avoid data loss or compatibility issues. Here’s what we recommend:

1.  **Back up your database:** Before doing anything else, create a complete backup of your MongoDB data.

2.  **Check compatibility:** Identify which MongoDB versions are supported by the Rocket.Chat [version](https://github.com/RocketChat/Rocket.Chat/releases) you’re upgrading to.

3.  **Plan for major version jumps:** Upgrades between major versions (like `2.x` → `3.x` or `3.x` → `4.x`) often involve additional steps or migration requirements. Be sure to read the release notes and plan accordingly.

4.  **Update your MongoDB version**: Choose the deployment method below and follow the corresponding guide:

    1.  **Docker**: See the [Update MongoDB on Docker guide](/docs/deploy-with-docker-docker-compose#update-mongodb-on-docker).

    2.  **Kubernetes**: Visit the [Update MongoDB on Kubernetes guide](/docs/deploy-with-kubernetes#updating-mongodb-version-on-kubernetes).

    3.  **Podman**: Refer to [Update MongoDB on Podman](/docs/deploy-with-podman#update-mongodb-on-podman).

Refer to the following documents for further information:

- [Supported MongoDB Versions](https://docs.rocket.chat/docs/supported-mongodb-versions)

- [Guidelines for Updating Rocket.Chat](/docs/guidelines-for-updating-rocketchat#3-review-and-update-mongodb)

- [MongoDB Configuration](/docs/mongodb-configuration)

</details>

## Updating desktop app {#updating-desktop-app}

<details>
<summary>Why isn't my desktop app updating to version 2.17.0 or later?</summary>

Some users may find that clicking **Install Update** doesn't seem to do anything. If a minute passes with no progress, you'll need to update manually:

1.  Visit [rocket.chat/download-apps](https://www.rocket.chat/download-apps)

2.  Download the version that matches your operating system

3.  Run the installer to complete the update.

</details>

## Configuring deployments {#configuring-deployments}

<details>
<summary>SELinux blocking reverse proxy connections</summary>

On [CentOS deployments](/docs/deploy-with-centos) (and other SELinux-enabled systems like RHEL or Rocky Linux), SELinux can block Nginx from connecting to Rocket.Chat’s backend. This is a common occurrence with Nginx because, by default, it runs under the `httpd_t` SELinux domain, which does not allow outbound network connections unless explicitly permitted. Our default Traefik configuration runs inside containers under different SELinux policies, so it’s less likely to be affected.

Even if your firewall and proxy configuration are correct, this restriction can still cause issues when Nginx is used as a reverse proxy for Rocket.Chat.

**Symptoms**

- Browser shows `502 Bad Gateway` or similar errors.

- Nginx error log contains:

  ```
  connect() failed (13: Permission denied) while connecting to upstream
  ```

**Solution**

1.  Enable the SELinux boolean to allow Nginx network connections:

    ```
    setsebool -P httpd_can_network_connect 1
    ```

2.  Check current status:

    ```
    getsebool httpd_can_network_connect
    ```

If you see `httpd_can_network_connect --> on` , then SELinux already allows Nginx outbound connections.

</details>

<details>
<summary>Why is my connection slow or why can’t the iOS app connect?</summary>

If your connection is slow or inconsistent, the most common cause is that **WebSocket connections are not working correctly**.

From Rocket.Chat 9.1, the workspace accepts real-time connections over WebSocket only and has no HTTP (XHR) fallback. If WebSocket connections fail, clients can't connect to the workspace in real time.

In Rocket.Chat versions earlier than 9.1, when WebSockets fail:

- The web client falls back to HTTP (XHR).

- This fallback is significantly slower and less reliable.

This issue is usually caused by a **misconfigured reverse proxy**. Make sure your reverse proxy passes the `Upgrade` and `Connection` headers. For example configurations, see [Deploy with Docker and Docker Compose](/docs/deploy-with-docker-docker-compose).

</details>

<details>
<summary>How do I check if WebSockets are working?</summary>

1.  Open **Chrome** and go to your workspace.

2.  Right-click anywhere on the page and select **Inspect**.

3.  Go to the **Network** tab and refresh the page.

4.  In the filter bar, select **WS (WebSocket)**.

5.  Look for a connection similar to:

    ```
    wss://your-domain/websocket
    ```

6.  Click the WebSocket connection and check the **Status Code**. A successful connection should show:

    ```
    101 Switching Protocols
    ```

7.  Check the **Response Headers**. You should see:

    ```
    Connection: Upgrade
    Upgrade: websocket
    Sec-WebSocket-Accept: <value>
    ```

</details>

<details>
<summary>How do I fix an “Invalid Site URL” alert?</summary>

If you receive an alert indicating that your site URL is invalid, it means the configured workspace URL does not match the URL you are currently using to access Rocket.Chat. This mismatch can prevent Rocket.Chat assets from loading correctly and is commonly caused by changes to the workspace configuration or deployment settings.

To resolve this,

1.  Set the following environment variables to the correct address.

    ```
    OVERWRITE_SETTING_Site_Url: https://the-address-you-use-to-access
    ROOT_URL: https://the-address-you-use-to-access
    ```

2.  After updating the environment variables, restart Rocket.Chat for the changes to take effect.

:::note

Refer to the [Deployment Environment Variables guide](/docs/deployment-environment-variables) for more information on configuring environment variables for your deployment method.

:::

</details>

<details>
<summary>Why can't users log in behind a reverse proxy?</summary>

If users can't log in, or the login screen keeps loading, Rocket.Chat may not be able to find the user's IP address in the `X-Forwarded-For` header. When this happens, Rocket.Chat rejects the login and the server logs show a `LoginProtection` entry similar to this:

```
Rejected malformed login failure payload: [{"instancePath":"/connection/clientAddress", ... "message":"must be string"}]
```

To resolve this,

1.  Make sure your reverse proxy forwards the `X-Forwarded-For` header. In Nginx, the location block that forwards requests to Rocket.Chat must include this line:

    ```
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    ```

2.  Set the `HTTP_FORWARDED_COUNT` environment variable to the number of proxies in front of Rocket.Chat, including any load balancer or CDN. All users must pass through the same number of proxies.

3.  Reload your proxy, and restart Rocket.Chat if you changed the variable.

:::note

Refer to the [Deployment Environment Variables guide](/docs/deployment-environment-variables) for more information on configuring environment variables for your deployment method.

:::

</details>
