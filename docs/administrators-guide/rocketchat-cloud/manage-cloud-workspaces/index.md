---
title: "Manage Cloud Workspaces"
description: "Learn how to manage workspaces in Rocket Chat Cloud. Enable secure communications and operational resilience."
slug: /docs/manage-cloud-workspaces
custom_edit_url: null
---

# Manage Cloud Workspaces
As a workspace administrator, you can use your Rocket.Chat Cloud account to view and manage the workspaces connected to your account.

The Cloud Portal can display two deployment types:

- **Self-managed:** The workspace is deployed and hosted on your own infrastructure. They’re available on all plan tiers.

- **Cloud-hosted:** The workspace infrastructure is hosted and managed by Rocket.Chat. They’re available exclusively on [premium plans](/docs/our-plans).

The management options available for a workspace depend on its deployment type, current plan, subscription status, account type, and your permissions.

:::note

If you need multiple [cloud-hosted workspaces](/docs/rocketchat-cloud-hosting-service-level-agreement-sla) under the same account, contact us at <support@rocket.chat>.

:::

## View workspace information {#view-workspace-information}

To view the workspaces linked to your Rocket.Chat Cloud account:

1.  Sign in to your Rocket.Chat Cloud account.

2.  From the sidebar, select **Workspaces**.

3.  Review the list of connected workspaces.

The workspace list contains the following columns:

|                  |                                                                                                         |
|------------------|---------------------------------------------------------------------------------------------------------|
| Column           | Description                                                                                             |
| **Name**         | The name assigned to the workspace.                                                                     |
| **Domain**       | The URL or domain through which the workspace is accessed.                                              |
| **Region**       | The hosting region for a cloud-hosted workspace. Self-managed workspaces are identified as self-hosted. |
| **Deployment**   | Indicates whether the workspace is **SaaS/cloud-hosted** or **Self-managed**.                           |
| **Current Plan** | The workspace's current subscription or edition, such as Community, Starter, or Commercial.             |
| **Status**       | The current workspace status, such as Active, Canceling, or Canceled.                                   |
| **Action**       | Opens the workspace action menu. The available actions vary by workspace type and subscription.         |

Select a workspace to open its details page. Depending on the deployment type and plan, the page can include information such as:

- **Plan information:** Current plan, pricing, billing frequency, subscription period, or renewal information.

- **Subscription actions:** Options such as **Subscribe**, **Compare plans**, or **Contact sales**, depending on the plan and account type.

- **User usage:** The number of active users and currently connected users, where applicable.

- **Storage usage:** The amount of storage currently used and the workspace storage limit, where applicable.

- **Push notification usage:** The number of push notifications sent during the selected period and the applicable limit.

- **Usage history:** Monthly or daily push notification usage for the selected date.

------------------------------------------------------------------------

## Understand available workspace actions {#understand-available-workspace-actions}

Select the **⋮** (three-dots icon) next to a workspace to view the actions currently available for it.

The menu is contextual, so not every workspace displays the same actions. For example:

|                                                                          |                                    |
|--------------------------------------------------------------------------|------------------------------------|
| Workspace condition                                                      | Actions that may be available      |
| Self-managed workspace on Community Edition                              | **Upgrade to Starter**, **Remove** |
| Self-managed workspace with an active paid subscription, such as Starter | **Cancel subscription**            |
| Cloud-hosted workspace                                                   | **Restart**, **Update**            |
| Existing self-service cloud workspace                                    | **Cancel**                         |

:::note

Standard cloud customers with sales-managed subscriptions cannot manage subscription cancellations through the Cloud Portal. Contact Rocket.Chat Sales or Support for assistance.

:::

An action may also be unavailable because of the workspace status, subscription arrangement, or your account permissions.

------------------------------------------------------------------------

## Restart a cloud-hosted workspace {#restart-a-cloudhosted-workspace}

Restarting can help resolve temporary issues with a cloud-hosted workspace, such as unresponsiveness or delayed message delivery.

Restarting temporarily disconnects users while the workspace services restart. It does not remove workspace data or settings. The process usually takes a few minutes depending on the number of users.

To restart a workspace:

1.  From the **Workspaces** list, select the **⋮** (three-dots icon) next to the cloud-hosted workspace.

2.  Select **Restart**.

3.  Wait for the restart request to be processed.

4.  Allow a few minutes for the workspace to become available again.

------------------------------------------------------------------------

## Update a cloud-hosted workspace {#restart-a-workspace}

Keeping your workspace up to date gives you access to the latest features, improvements, and security fixes.

To view the version currently running on your workspace, sign in to the workspace and go to **Manage** → **Workspace**. The **Deployment** section displays the current Rocket.Chat server version and may indicate when a newer version is available.

For eligible cloud-hosted workspaces, you can initiate an update from the Rocket.Chat Cloud Portal:

1.  From the **Workspaces** list, select the **⋮** (three-dots icon) next to the cloud-hosted workspace.

2.  Select **Update**.

3.  In the confirmation window, select the Rocket.Chat version you want to install.

4.  Review the update details and select **Yes, update my workspace**.

5.  Wait for the update to complete before reconnecting to the workspace.

The update process typically takes 15–30 minutes. Once it is complete, refresh the workspace and verify the running version under **Manage** → **Workspace**.

Watch the following video to learn how to restart a cloud-hosted workspace and update its Rocket.Chat version from the Cloud Portal.

[Watch the video](https://www.youtube.com/embed/Zv8L3Zhogdg?si=ZajYuRrJUU7jmoG9)

------------------------------------------------------------------------

## Update workspace notifications {#manage-upgrade-and-maintenance-emails}

Rocket.Chat Cloud emails the Cloud account owner from `cloud@rocket.chat` each time a cloud-hosted workspace is updated to a new version. These notifications are part of the Rocket.Chat Cloud service, so you can't unsubscribe from them.

:::note

These notifications are separate from the emails your workspace sends to its users. For workspace email settings, see [Send Emails to Users](/docs/mailer).

:::

### Change the notification recipient {#change-the-notification-recipient}

Only the Cloud account owner receives update notifications. To send them to someone else, transfer ownership of the Cloud account:

1.  Send an email to `support@rocket.chat` from the current owner's email address.

2.  Include the email address of the new owner.

After the transfer, notifications go to the new owner. For more about account ownership, see the [FAQs](#faqs).

:::note

To keep the current owner, set up an email filter that moves messages from `cloud@rocket.chat` to a separate folder.

:::

------------------------------------------------------------------------

## Cancel a workspace subscription {#cancel-a-workspace-subscription}

:::note

Only workspace administrators can cancel subscriptions for self-service cloud or self-managed workspaces through the Cloud Portal.

:::

The cancellation option available in the Cloud Portal depends on the workspace type and subscription:

- Self-managed [Starter](/docs/our-plans#starter-workspaces) workspaces display **Cancel subscription**.

- Some existing self-service cloud workspaces may display **Cancel**. The self-service cloud offering is deprecated, but this option may remain available while an existing subscription continues to renew automatically.

- Workspaces subscribed to any of the [paid plan](/docs/our-plans) cannot cancel through the Cloud Portal. Contact the Rocket.Chat [Sales](https://rocketchat.com/sales-contact) or [Support](/docs/support-center) team for assistance.

Only subscriptions available for self-service cancellation can be canceled through the Cloud Portal.

To cancel a subscription through the Cloud Portal:

1.  From the workspace list, select the **⋮** (three-dots icon) next to the workspace.

2.  Select **Cancel subscription** or **Cancel**, depending on the option displayed.

3.  Review and confirm the cancellation.

For a self-service cloud workspace, cancellation has the following effects:

- The workspace status changes to **Canceling** until the current billing cycle ends.

- Billing stops at the end of the billing cycle.

- The workspace then enters a hibernated state, and its status changes to **Canceled**.

- You can request restoration within 30 days by contacting `support@rocket.chat`. After this period, you must create a new workspace.

------------------------------------------------------------------------

## Remove a self-managed workspace {#remove-a-workspace-from-your-cloud-account}

The **Remove** option is available for self-managed workspaces on the **Community Edition** plan that do not have an active paid subscription.

If the workspace has an active paid plan, you must first cancel the subscription. The workspace remains on the paid plan until the end of the current billing cycle. After the subscription ends and the workspace is downgraded to Community Edition, you can remove it from your Rocket.Chat Cloud account.

Removing a workspace unregisters it from your Cloud account and removes it from the Cloud Portal workspace list. It does not uninstall the workspace or delete the data stored on your infrastructure.

To remove a workspace:

1.  From the workspace list, locate the self-managed Community Edition workspace.

2.  Select the **⋮** (three-dots icon) next to the workspace.

3.  Select **Remove**.

4.  Confirm the removal.

------------------------------------------------------------------------

## FAQs {#faqs}

### Data export {#data-export}

<details>
<summary>How can I request a data export from Rocket.Chat?</summary>

To request a data export, send an email to <support@rocket.chat>.

Data export requests are processed manually and may take several business days to complete, depending on the size and scope of the request.

</details>

### Subscriptions and billing {#subscriptions-and-billing}

<details>
<summary>Why is my workspace still accessible after cancellation?</summary>

When you cancel your workspace during an active billing period, it remains accessible and shows a **Canceling** status until the end of that period.

For example, if your billing cycle renews on the 5th of each month and you cancel on December 20, your workspace will remain active until January 5. After that, it will automatically become inactive, and the status will update to **Canceled**.

This ensures you retain access for the full duration you've already paid for.

</details>

<details>
<summary>Why was I charged after canceling my subscription?</summary>

Rocket.Chat uses **post-billing**, meaning charges are applied after usage, not in advance. You may receive a final invoice even after canceling, depending on when the cancellation occurred in your billing cycle.

Invoices are issued monthly, covering the previous month's usage.

</details>

<details>
<summary>What support terms are included with my Rocket.Chat plan?</summary>

Support terms vary by plan and include details such as:

- Response time guarantees (SLA)

- Availability of live support

- Access to technical assistance and escalation paths

For the scope of support by plan, priority level, and communication channels, see [Support Center](/docs/support-center).

</details>

### Cloud accounts and workspaces {#cloud-accounts-and-workspaces}

<details>
<summary>How can I view push notification usage for my workspace?</summary>

To view how many push notifications your workspace has used:

1.  Sign in to your Rocket.Chat [Cloud account](https://cloud.rocket.chat/home).

2.  From the sidebar, select **Workspaces**.

3.  Select the workspace you want to review.

4.  Scroll to the **Push Notifications Usage** section to view your usage data.

Push usage example:

![Push notification usage on the workspace details page](/img/d360/image%2834%29.png)

</details>

<details>
<summary>How can I create one more workspace with the same Cloud account?</summary>

Creating an additional workspace requires assistance from our Cloud engineering team.

To request a new workspace:

- [Submit a support ticket](https://desk.rocket.chat/portal/en/signin) or email <support@rocket.chat>.

- Include the following in your request:

  - The **desired workspace address (subdomain)**

  - The **subscription plan** you wish to apply

Each workspace is billed individually based on usage. For example, if you have 5 users in one workspace and 10 in another, you’ll be billed separately for each.

</details>

<details>
<summary>How do I transfer ownership of my Rocket.Chat workspace?</summary>

To transfer ownership or update the primary email associated with your workspace:

1.  [Submit a support ticket](https://desk.rocket.chat/portal/en/signin) or email <support@rocket.chat>.

2.  The request must be sent **from the current admin email** (the email address registered to the workspace).

3.  Include the **new owner’s email address** in the request.

</details>

<details>
<summary>Can I change the region of my Rocket.Chat workspace?</summary>

Workspace regions are assigned at the time of creation and cannot be changed directly by customers. Migrating your instance to another region requires manual intervention by the Rocket.Chat Cloud team.

If you need to switch regions, [submit a support ticket](https://desk.rocket.chat/portal/en/signin) or email <support@rocket.chat> with your workspace details and desired region.

</details>

<details>
<summary>How do I update the email address on my Rocket.Chat Cloud account?</summary>

Your email address is displayed on the **Profile** page of the Rocket.Chat [Cloud Portal](https://cloud.rocket.chat/), but you can't edit it there.

To change your email address or the primary account owner's email, contact <support@rocket.chat>.

The request must be sent from the current account owner's registered email address for security verification.

</details>

## Next steps {#next-steps}

To upgrade, downgrade, or cancel a workspace plan, see [Change Workspace Plan](/docs/change-workspace-plan).
