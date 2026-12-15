---
title: "Change Workspace Plan"
description: "Upgrade or downgrade your Rocket Chat Cloud subscription. Enable secure communications with the right plan."
slug: /docs/change-workspace-plan
sidebar_position: 1
custom_edit_url: null
---

# Change Workspace Plan
Rocket.Chat offers two free workspace options (**Starter** and **Community**) and three paid plans (**Commercial**, **Government**, and **Defense**).

The available plan-change process depends on your current plan and subscription arrangement:

|                                            |                                                                                   |
|--------------------------------------------|-----------------------------------------------------------------------------------|
| Current plan                               | Available actions                                                                 |
| **Community**                              | Upgrade to Starter or contact Sales about a paid plan                             |
| **Starter**                                | Downgrade to Community or contact Sales about a paid plan                         |
| **Commercial, Government, or Defense**     | Contact Sales to request licensing, renewal, seat, or plan changes                |
| **Existing legacy self-service paid plan** | Cancel the subscription from the Cloud Portal, where the option remains available |

:::note

New self-managed workspaces are automatically provisioned with Starter. Starter is designed for technical evaluations and small, non-critical teams of up to 50 users.

:::

------------------------------------------------------------------------

## Upgrade from Community to Starter {#upgrade-from-community-to-starter}

You can upgrade an eligible self-managed Community workspace to Starter through the Rocket.Chat Cloud Portal.

To upgrade:

1.  Sign in to your Rocket.Chat Cloud account.

2.  From the sidebar, select **Workspaces**.

3.  Select the **⋮** (three-dots icon) next to the Community workspace.

4.  Select **Upgrade to Starter**.

5.  Follow the displayed instructions to complete the upgrade.

:::note

The **Upgrade to Starter** option is unavailable when the workspace exceeds the Starter limits.

:::

------------------------------------------------------------------------

## Upgrade to a paid plan {#upgrade-to-a-paid-plan}

To upgrade a Starter or Community workspace to a paid plan, [contact Rocket.Chat Sales](https://www.rocket.chat/sales-contact).

The available paid plans are:

- **Commercial**

- **Government**

- **Defense**

The Sales team will review your organization’s use case, deployment requirements, user capacity, support requirements, and applicable add-ons before recommending a plan.

Upgrading to a paid plan does not require migrating your existing workspace data.

:::note

Registered nonprofit organizations can apply for program pricing instead of contacting Sales. For details, see [Nonprofit Program](/docs/nonprofit-program).

:::

### Request a paid plan from your workspace {#request-a-paid-plan-from-your-workspace}

For workspaces that display **Manage subscription**:

1.  In your workspace, go to **Manage** → **Workspace** → **Subscription**.

2.  Select **Manage subscription**.

3.  Complete the **Talk to an expert** form.

4.  Submit your licensing, pricing, or plan requirements to Rocket.Chat Sales.

You can use this process to discuss:

- Plan or contract changes

- Additional user seats

- Renewal

- Cancellation

- Add-ons

- Licensing and procurement

------------------------------------------------------------------------

## Cancel an existing self-service paid subscription {#cancel-an-existing-selfservice-paid-subscription}

Some existing customers with a legacy self-service paid subscription may still see **Cancel subscription** in the Rocket.Chat Cloud Portal.

To cancel an eligible subscription:

1.  Sign in to your Rocket.Chat Cloud account.

2.  From the sidebar, select **Workspaces**.

3.  Select the **⋮** (three-dots icon) next to the workspace.

4.  Select **Cancel subscription**.

5.  Review and confirm the cancellation.

After cancellation:

- The workspace remains subscribed to the paid plan until the end of the current billing cycle.

- Paid features remain available until the subscription ends.

- At the end of the billing cycle, the workspace is downgraded to Community.

- The self-managed workspace remains deployed and continues running on your infrastructure.

- After the workspace is downgraded to Community, the **Remove** option becomes available in the Cloud Portal.

:::note

For Commercial, Government, Defense, and other sales-managed subscriptions, contact Rocket.Chat Sales to request cancellation, renewal, or plan changes.

:::

------------------------------------------------------------------------

## Sync license updates {#sync-license-updates}

After a plan, subscription, or license change, the updated information should synchronize with your workspace.

If the updated license is not reflected automatically:

1.  In your workspace, go to **Manage** → **Workspace** → **Subscription**.

2.  Select **Sync license update**.

3.  Refresh the page if necessary.

4.  Confirm that the updated plan and license information are displayed.

The synchronization action retrieves workspace license changes from Rocket.Chat Cloud.

------------------------------------------------------------------------

## FAQs {#faqs}

<details>
<summary>How do I downgrade my Rocket.Chat workspace plan?</summary>

How you downgrade depends on your subscription:

- **Commercial, Government, Defense, or other sales-managed subscriptions**: [Contact Rocket.Chat Sales](https://www.rocket.chat/sales-contact) to request cancellation or plan changes.

- **Legacy self-service paid subscriptions**: Cancel the subscription in the Rocket.Chat Cloud Portal. For instructions, see [Cancel an existing self-service paid subscription](#cancel-an-existing-selfservice-paid-subscription).

</details>

<details>
<summary>When does the downgrade take effect?</summary>

For legacy self-service subscriptions canceled in the Cloud Portal, downgrades do **not happen immediately**:

- Your workspace keeps access to paid features **until the end of the current billing cycle**.

- After that, the workspace is downgraded to Community.

For sales-managed subscriptions, contact Rocket.Chat Sales.

</details>

<details>
<summary>Will I lose data when downgrading?</summary>

Downgrading removes or limits certain features, depending on the plan transition.

Some features may stop working, and certain data (such as read receipts) may no longer be accessible after downgrading.

We recommend reviewing feature dependencies before proceeding. For a feature comparison, see [Our Plans](/docs/our-plans).

</details>

<details>
<summary>What should I consider before downgrading?</summary>

Before downgrading, you should:

- Review which features will be removed

- Ensure your workspace does not depend on premium features

- Plan for any required infrastructure or configuration changes

- [Contact support](/docs/support-center) if you’re unsure about the impact

</details>

<details>
<summary>What’s the difference between canceling a subscription and downgrading?</summary>

- **Canceling a subscription**: Stops renewal of your paid plan

- **Downgrading**: Happens automatically after cancellation, when your billing period ends

</details>

------------------------------------------------------------------------

## Learn more {#learn-more}

- To compare Starter, Community, Commercial, Government, and Defense, see [Our Plans](/docs/our-plans).

- For eligibility and how nonprofit organizations apply, see [Nonprofit Program](/docs/nonprofit-program).

## Next steps {#next-steps}

To access a cloud-hosted workspace through your own domain, see [Set Up a Custom Domain](/docs/set-up-a-custom-domain).
