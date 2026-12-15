---
title: "Apply License in an Air-gapped Workspace"
description: "Set up and manage Rocket.Chat licences in air-gapped environments. Follow this guide for secure offline activation and compliance with workspace needs."
slug: /docs/air-gapped-license
sidebar_position: 2
custom_edit_url: null
---

# Apply License in an Air-gapped Workspace
{{snippet.Premium}}

Air-gapped workspaces require an offline license to unlock premium features in Rocket.Chat. This guide walks you through obtaining a [premium plan](/docs/our-plans) license and applying it to your workspace.

:::note

Key considerations

- Version compatibility: Offline licenses are valid for Rocket.Chat versions within the standard [support window](/docs/version-durability) covered by the license. If your organization requires extended support for a specific version, contact the [Sales team](https://www.rocket.chat/sales-contact) for an updated license.

- Starter workspace limits: Workspaces running on a [Starter license](/docs/our-plans#starter-workspaces) in air-gapped environments enter read-only mode after 90 days without online validation. To avoid service disruption, manually renew the license every 90 days or upgrade to a [premium plan](/docs/our-plans) to continue offline.

- Community Workspaces (v7.0+): Air-gapped Community workspaces operate in read-only mode by default. You must upgrade to Starter or higher to enable air-gapped functionality.

:::

### Hash your workspace URL for privacy (optional) {#hash-your-workspace-url-for-privacy-optional}

If you cannot share your actual workspace URL with [Rocket.Chat Sales](https://www.rocket.chat/sales-contact) for privacy reasons, you can provide a SHA-256 hash instead. This hash is non-reversible, meaning Rocket.Chat cannot recover or view your original domain.

:::note

**Tip**: Since Rocket.Chat 8.6, your workspace calculates this hash for you. Go to **Manage** \> **Workspace** and check the **Hashed Site URL** field. Copy that value and share it with Sales instead of generating the hash manually. If you're on an earlier version, or prefer to generate the hash yourself, follow the steps below.

:::

To generate the hash value for your workspace URL,

1.  Copy the exact URL used to access your workspace.

2.  Remove `http://` or `https://` from the workspace URL.

3.  Follow the instructions for your operating system below.

:::warning

- Always hash the exact URL used to access your workspace in the browser. For example, if you access it via `example.rocket.chat:3000`, hash that exact address.

- Run the command more than once to confirm the same hash output each time.

:::

## Step 1: Get premium license for your workspace {#step-1-get-premium-license-for-your-workspace}

Once you have your domain or hashed identifier:

- **Paid plans**: Contact [Rocket.Chat Sales](https://www.rocket.chat/sales-contact) with your raw or hashed workspace URL to get your license token.

- **Community to Starter upgrade**:

  - Log in to the [Rocket.Chat Cloud portal](/docs/rocketchat-cloud) and select the **Workspaces** tab.

  - Click the kebab menu against the **Community** workspace that you want to upgrade.

  - Select **Upgrade to Starter**.

  - Select the upgraded workspace. The workspace details page opens.

  - Click the **Get License** button from the **Rocket.Chat License** section.

  - An **Apply Offline License** pop-up opens. Copy the **License Code**.

## Step 2: Apply the license in an air-gapped workspace {#step-2-apply-the-license-in-an-airgapped-workspace}

After you receive the offline license token, apply it using one of the following methods. Select the tab that matches your setup:

:::note

- **Rocket.Chat 8.7 or later**: Apply the license from the [workspace administration UI](/docs/air-gapped-license#option-1-apply-license-via-the-workspace-admin-ui).

- **Below Rocket.Chat 8.7 or using a hashed workspace URL**: Use the [deployment environmental variable](/docs/air-gapped-license#option-2-apply-license-via-deployment-environmental-variable).

:::

#### Admin UI

1.  Navigate to **Manage → Workspace → Subscription.**

2.  Click **Manage license** from the plan details card.

3.  Apply your license using one of the following methods:

    1.  **Paste key:** Paste your raw license key directly into the License key field.

    2.  **Upload file:** Drag and drop your .txt license file, or click Upload license file to select it. Rocket.Chat checks whether the file name matches your workspace's raw or hashed URL and flags a mismatch before you apply the key.

4.  Wait for real-time validation. Rocket.Chat automatically verifies the license key against your workspace instance.

5.  Once the license passes validation, click **Apply license.**

6.  Click **Sync license update** at the top right of the page to refresh your workspace capabilities immediately.

    @@ADM_OPEN warning@@

    **An invalid license key is rejected during validation and never applied. Your workspace keeps its current plan, and an invalid key does not downgrade or disrupt your existing subscription.**

    @@ADM_CLOSE@@

To remove an applied license key, go to **Manage → Workspace → Subscription**, click **Manage license**, and select **Remove license**. Your workspace reverts to the Community plan once the key is removed.

#### Environment variable

1.  In your `.env` file, add the license key:

    ```
    ROCKETCHAT_LICENSE=<license-key>
    ```

    Replace `<license-key>` with the token provided by the Sales team.

2.  Restart your Rocket.Chat container to apply the license:

    ```
    docker compose stop rocketchat
    docker compose rm rocketchat
    docker compose up -d rocketchat
    ```

3.  Refresh your workspace URL and verify the new plan upgrade in **Manage → Workspace → Subscription** .

Now that you've upgraded your workspace [plan](/docs/our-plans), you can explore the additional benefits Rocket.Chat offers on your workspace. In the next section, you’ll explore [additional configuration options](/docs/air-gapped-workspace-configuration) your air-gapped workspace.
