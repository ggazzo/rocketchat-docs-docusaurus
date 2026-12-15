---
title: "Rocket.Chat Apps FAQ"
slug: /docs/rocketchat-apps-faq
custom_edit_url: null
---

# Rocket.Chat Apps FAQ
<details>
<summary>How can I extend my workspace’s functionality?</summary>

There are several ways to extend Rocket.Chat, depending on your needs:

- [**Apps Marketplace:**](/docs/rocketchat-marketplace) Install ready-made apps built by Rocket.Chat and third-party developers

- [**Build your own app:**](/docs/rocketchat-apps-engine) Use the Apps-Engine framework to create custom functionality

- [**Integrations**](/docs/integrations)**:** Use scripts or webhooks to automate actions when messages are sent or received

- [**Contribute to Rocket.Chat:**](/docs/contribute-to-rocketchat) Modify the core platform by submitting pull requests (advanced use case)

You can use one or combine multiple approaches.

</details>

<details>
<summary>Do I need to host my app separately?</summary>

No. Rocket.Chat apps are **packaged and installed directly into your workspace**.

You can:

- Install apps from the [marketplace](/docs/rocketchat-marketplace)

- Upload and install them [manually](/docs/rocketchat-marketplace)

Rocket.Chat handles the integration automatically.

</details>

<details>
<summary>Can I use apps that aren’t published in the marketplace?</summary>

Yes. You can build and deploy **private apps** to your own workspace.

It’s recommended to use the [Apps-Engine CLI](/docs/rocketchat-apps-engine) to simplify development and deployment.

Private apps are available on self-managed workspaces and on Dedicated private cloud workspaces. See the next question for cloud-hosted workspaces.

</details>

<details>
<summary>Can I install private apps on a cloud-hosted workspace?</summary>

Only on a Dedicated private cloud workspace. Standard cloud and Premium cloud workspaces run on shared infrastructure and do not support private app installation, regardless of your plan.

If you need a private app on a cloud-hosted workspace, contact our [Sales team](https://www.rocket.chat/sales-contact) about Dedicated private cloud. See the [Cloud hosting comparison](/docs/rocketchat-cloud-hosting-service-level-agreement-sla#cloud-hosting-comparison) for the hosting tiers.

</details>

<details>
<summary>Does Rocket.Chat provide a plugin framework?</summary>

Rocket.Chat does not use a traditional plugin system.

Instead, it provides the [Apps-Engine framework](/docs/rocketchat-apps-engine), which allows you to safely extend functionality without modifying the core codebase.

</details>

<details>
<summary>What language should I use to build apps?</summary>

Rocket.Chat apps are built using TypeScript.

</details>

<details>
<summary>Is there a limit to how many apps I can install?</summary>

- **Premium (Commercial, Government, Defense) workspaces:** No limit on the number of apps

<!-- -->

- **Community workspaces:**

  - Up to 5 marketplace apps

  - Private apps are not supported

Refer to the [usage limits](/docs/rocketchat-marketplace#app-installation-and-usage-limits-by-plans) documentation for more details.

</details>
