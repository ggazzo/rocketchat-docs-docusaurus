---
title: "Guidelines for Updating Rocket.Chat"
description: "Follow best practices for updating Rocket.Chat. Learn safe upgrade steps, minimise downtime, and keep your deployment secure with the latest features."
slug: /docs/guidelines-for-updating-rocketchat
sidebar_position: 1
custom_edit_url: null
---

# Guidelines for Updating Rocket.Chat
Updating your Rocket.Chat workspace is a straightforward process when you follow the necessary preparation steps. This guide walks you through the essential actions to ensure a smooth and successful Rocket.Chat update.

:::note

To update your desktop and mobile apps, refer to [Install Desktop & Mobile App](/docs/desktop-mobile-apps).

:::

## 1. Plan your update {#1-plan-your-update}

Planning is the most critical step in a successful update. Skipping this phase is the fastest way to introduce downtime or compatibility issues.

- **Identify your current and target version:** Go to **Administration** \> **Workspace** to see your current Rocket.Chat version and its support status. When a newer version is available, the workspace also displays an update banner with the latest available release.

- **Check release notes:** Each new version of Rocket.Chat comes with features, bug fixes, and security improvements. Review the [release notes](/docs/release-notes) for your target version and identify any breaking changes that may impact your users.

- **Select a supported target version:** Make sure the version you are updating to is actively supported. See the [Supported versions and end-of-life schedule](/docs/version-durability) documentation for support timelines.

- **Avoid skipping major versions**: Always update Rocket.Chat sequentially across major versions. For example, to update from 1.x.x to 4.x.x, you must first upgrade to 2.x.x, then 3.x.x, and finally 4.x.x. Skipping major versions can cause severe compatibility issues. Minor and patch updates within the same major version (for example, 8.0.x to 8.6.x) can be applied directly.

![](/img/d360/image.avif)

------------------------------------------------------------------------

## 2. Back up your data {#2-back-up-your-data}

Always create a full backup of your Rocket.Chat instance before starting an update. This should include both your database and any custom configurations. A backup ensures you can restore your workspace if something goes wrong during the update. Refer to the [MongoDB Backup and Restore](/docs/mongodb-backup-and-restore) guide for detailed instructions.

------------------------------------------------------------------------

## 3. Review and update MongoDB {#3-review-and-update-mongodb}

Each Rocket.Chat release is compatible with specific MongoDB version(s). Before updating Rocket.Chat, confirm that your existing MongoDB version is compatible with the targeted new [release](https://github.com/RocketChat/Rocket.Chat/releases).

**To verify your MongoDB version compatibility**:

1.  See the **Engine versions** section in the [GitHub release notes](https://github.com/RocketChat/Rocket.Chat/releases) for the MongoDB version required by your release. The version listed is the minimum supported MongoDB version; later MongoDB releases within the supported range also work. For example, Rocket.Chat 8.x lists MongoDB 8.0 and runs on MongoDB 8.0 and above, including 8.2.

    ![](/img/d360/image%28228%29.png)

2.  You can also find detailed information on the supported MongoDB versions for each release in the [MongoDB support requirements guide](/docs/support-prerequisites#mongodb-version-requirements) .

:::tip

If your current MongoDB version is unsupported, you have to update it before updating Rocket.Chat.

:::

**To upgrade your MongoDB version**:

Choose the deployment method below and follow the corresponding guide.

1.  **Docker**: See the [Update MongoDB on Docker guide](/docs/deploy-with-docker-docker-compose#update-mongodb-on-docker).

2.  **Kubernetes**: Visit the [Update MongoDB on Kubernetes guide](/docs/deploy-with-kubernetes#updating-mongodb-version-on-kubernetes).

3.  **Podman**: Refer to [Update MongoDB on Podman](/docs/deploy-with-podman#update-mongodb-on-podman).

If you are updating your workspace from an older version (such as 1.x.x with MMAP), refer to the following flowchart and [demo](https://www.youtube.com/watch?v=y9cLve2G8H0) for a detailed walkthrough on moving to the latest supported MongoDB release.

![](/img/d360/version-update-flowchart.png)

------------------------------------------------------------------------

## 4. Update Rocket.Chat {#4-update-rocketchat}

Once you've completed your preparations, you can proceed with the update. The steps to update Rocket.Chat vary and depend entirely on how your workspace is deployed. Select and follow the guide that matches your deployment method:

- **Docker**: See the [Update Rocket.Chat on Docker guide](/docs/deploy-with-docker-docker-compose#update-rocketchat-on-docker).

- **Kubernetes**: Visit the [Update Rocket.Chat on Kubernetes guide](/docs/deploy-with-kubernetes#updating-rocketchat-on-kubernetes).

- **Podman**: Refer to [Update Rocket.Chat on Podman guide](/docs/deploy-with-podman#update-rocketchat-on-podman).

- **Launchpad**: See the [Update Rocket.Chat on Launchpad](/docs/deploy-with-launchpad#update-workspace-version).

- **Other methods**

  - **DigitalOcean**: Go to [Update Rocket.Chat on Digital Ocean](/docs/deploy-with-digital-ocean#update-your-workspace-version).

  - **Snaps**: See the [Update Rocket.Chat on Snaps guide](/docs/deploy-with-snaps#update-rocketchat-on-snap).

  - **Ubuntu**: Visit the [Update Rocket.Chat on Ubuntu guide](/docs/deploy-with-ubuntu#update-your-workspace-version).

  - **CentOS**: Go to [Update Rocket.Chat on CentOS guide](/docs/deploy-with-centos#update-your-workspace-version).

  - **Debian**: Visit the [Update Rocket.Chat on Debian guide](/docs/deploy-on-debian#update-your-workspace-version).

  - **Windows**: Refer to [Update Rocket.Chat on Windows](https://docs.rocket.chat/docs/deploy-on-windows-10#update-the-workspace-version).

  - **AWS**: See the [Update Rocket.Chat on AWS](/docs/deploy-with-aws#update-rocketchat-on-the-ec2-ami)

:::note

Run all update commands from your deployment directory (the folder containing your configuration files, such as the compose files and `.env`), and use the same set of configuration files you originally deployed with.

:::

Once the update is complete, go to **Administration** \> **Workspace** to confirm the new version number and its support window, review logs for warnings or migration messages, and confirm that users can access key features as expected.
