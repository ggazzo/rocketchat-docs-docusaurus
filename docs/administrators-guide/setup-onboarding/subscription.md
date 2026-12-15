---
title: "Manage Subscription and License"
description: "Learn how to configure email in Rocket Chat. Enable secure notifications, direct replies, and collaboration efficiency."
slug: /docs/subscription
sidebar_position: 6
custom_edit_url: null
---

# Manage Subscription and License
The **Subscription** page shows your workspace plan, usage, and license. From this page, you can apply a license, sync license updates from Rocket.Chat Cloud, and remove a license.

New self-managed workspaces start on the Starter plan. To upgrade to a premium plan, see [Subscribe Your Workspace](/docs/apply-workspace-license).

:::note

On cloud-hosted workspaces, Rocket.Chat applies your plan's license before handing the workspace over to you. Use this page to check your plan and usage.

:::

## Before you begin {#before-you-begin}

You need these permissions:

- **View the Subscription page**: `manage-cloud`

- **Apply or remove a license**: `manage-cloud` and `edit-privileged-setting`

The admin role has both by default.

To open the page, go to **Manage** → **Workspace** → **Subscription**.

## Apply or update your license {#apply-or-update-your-license}

From Rocket.Chat 8.7, you can apply or replace a license directly on the **Subscription** page. Rocket.Chat validates the license against your workspace before applying it, so an invalid license is never applied.

1.  Go to **Manage → Workspace → Subscription**.

2.  On the plan card, click **Manage license**.

3.  Add your license in one of these ways:

    - Paste the license key into the **License key** field.

    - Drag and drop your license file onto the field, or click **Upload license file** to select it. Only `.txt` files are supported.

4.  Wait while Rocket.Chat validates the license. When it's valid, the message "This license is valid and ready to apply" appears.

5.  Click **Apply license**.

If you don't see the changes in your workspace within a few minutes, click **Sync license update** at the top of the page.

### Get a license update from Rocket.Chat Cloud {#get-a-license-update-from-rocketchat-cloud}

If your workspace is registered and connected to the internet, you don't need a license file. When your plan changes, for example after you buy a premium plan or more seats, click **Sync license update** on the **Subscription** page. The workspace fetches the latest license from Rocket.Chat Cloud.

For air-gapped workspaces, see [Apply License in an Air-gapped Workspace](/docs/air-gapped-license).

### Remove a license {#remove-a-license}

:::warning

Removing a license immediately applies the Rocket.Chat [Community](/docs/our-plans#community-workspaces) license, and Community restrictions take effect right away.

:::

1.  Go to **Manage → Workspace → Subscription**.

2.  On the plan card, click **Manage license**.

3.  With the current license shown in the **License key** field, click **Remove license**.

4.  Review the confirmation message, then click **Apply Community license**.

The workspace switches to the Community license. To finish:

- Restart your workspace for the license removal to fully take effect.

- If your workspace is connected to Rocket.Chat Cloud, cancel the license in the Rocket.Chat [Cloud portal](https://cloud.rocket.chat/) before you restart. Otherwise, Rocket.Chat Cloud applies the license again when the workspace starts.

## Review your plan and usage {#review-your-plan-and-usage}

The **Subscription** page includes the following information:

- **Plan card**: Your [plan](/docs/our-plans), renewal date, and hosting type. Users with the `edit-privileged-setting` permission also see the workspace **Site URL** and **Hashed Site URL**, each with a copy button, and the **Manage license** link.

- **Includes**: The features included in your plan. Click **Compare plans** to see what other plans include.

- **Seats**: The number of user seats used and available. If your license has no seat limit, the card shows only the number of seats used. Each unique user occupies one seat, and deactivated users don't occupy seats.

- **Monthly active contacts (MACs)**: The number of unique omnichannel contacts who engaged with your workspace during the calendar month. If your license sets a MAC limit, the card also shows how many MACs are still available. If your license has no MAC limit, the card shows only the number of MACs used. For more details, see [Monthly Active Contacts](https://docs.rocket.chat/docs/monthly-active-contacts-macs).

Community workspaces also show:

- **Apps**: The app limits for the workspace. For more details, see [Marketplace](/docs/rocketchat-marketplace#app-installation-and-usage-limits-by-plans).

- **Active sessions**: The total number of concurrent connections to the workspace. A single user can be connected multiple times. The user presence service is disabled at 200 or more active sessions to prevent performance issues.

- **Active sessions peak**: The highest number of active connections in the past 30 days.

### Other subscription actions {#other-subscription-actions}

- **Manage subscription**: Click **Manage subscription** at the top of the page to upgrade your plan or buy more seats. You can also contact the Rocket.Chat [Sales team](https://www.rocket.chat/sales-contact).

- **Cancel subscription**: On a Starter workspace, click **Cancel subscription** to return to the Community plan. For other paid plans, see [Manage Your Workspaces](https://docs.rocket.chat/docs/manage-your-workspaces).

------------------------------------------------------------------------

## FAQs {#faqs}

<details>
<summary>What defines a seat?</summary>

A **seat** is any user with an **Active** or **Pending** status in **Manage** → **Workspace** → **Users**, regardless of whether they have logged in. For details, see [Manage Workspace Users](/docs/manage-workspace-users).

The following do **not** count as seats:

- [Guest users](/docs/guest-users)

- Deactivated users

- App users

</details>

<details>
<summary>What are the seat limits for Rocket.Chat plans?</summary>

- **Starter**: Up to 50 users

- **Commercial, Government, and Defense plans**: Custom limits based on your organization’s needs

To upgrade your plan or add seats, click **Manage subscription** on the **Subscription** page, or contact the [Sales team](https://www.rocket.chat/sales-contact).

</details>

<details>
<summary>What is the Fair Use Allowance?</summary>

The Fair Use Allowance is a **temporary exception** that lets your workspace exceed its licensed seat limit without service interruption.

It's meant for short-term increases in usage, not long-term growth. For ongoing growth, upgrade your plan or purchase additional seats.

</details>

<details>
<summary>What happens when my workspace exceeds its seat limit?</summary>

Administrators are notified with a banner and a message on the workspace info page. To continue without disruption, either:

- Upgrade your plan, or

- Add more seats

If you need guidance, contact your Rocket.Chat representative. To avoid exceeding your limit, monitor your seat usage regularly and plan capacity ahead of growth.

</details>

<details>
<summary>When is the Fair Use Allowance granted?</summary>

The Fair Use Allowance is granted **at Rocket.Chat’s discretion** to handle temporary spikes in user count. It isn't guaranteed and may vary depending on your usage and subscription.

Rocket.Chat may modify or discontinue the Fair Use Allowance at any time.

</details>

------------------------------------------------------------------------

## Next steps {#next-steps}

Before you invite users, decide who can create an account and how users sign in. For instructions, see [Secure Sign-up and Sign-in](/docs/secure-sign-up-and-sign-in).
