---
title: "Rocket.Chat Marketplace"
slug: /docs/rocketchat-marketplace
custom_edit_url: null
---

# Rocket.Chat Marketplace
The [Rocket.Chat Marketplace](https://www.rocket.chat/marketplace) is a centralized hub for discovering, installing, and managing apps that extend the functionality of your workspace. These apps range from integrations with third-party services to custom features designed to improve user experience.

## Prerequisites {#prerequisites}

Before interacting with the Marketplace, ensure your workspace meets the following requirements:

- Your workspace must be registered on [Rocket.Chat Cloud](https://cloud.rocket.chat), regardless of your [subscription plan](/docs/our-plans).

- Your workspace version must be within the official [support window](/docs/support-prerequisites#support-window).

- If your workspace is behind a firewall, whitelist `marketplace.rocket.chat` URL to list and install marketplace apps. Refer to the [Firewall Configuration](/docs/firewall-configuration) for a full list of required URLs.

------------------------------------------------------------------------

## Access the Marketplace {#access-the-marketplace}

To access the Marketplace, click the **Marketplace** icon ![](/img/d360/Screenshot%202025-12-23%20130453.png) from the main menu. From here, you can navigate several key areas:

- **Explore**: Search and filter apps by category, status, and price. The ![](/img/d360/incompatible.png) tag next to an app on the marketplace means you need to upgrade your workspace to a higher version to use the app

- **Installed**: View all installed apps in your workspace to enable/disable, uninstall, configure settings, or view logs.

- **Premium**: View apps that require your workspace to be on an [premium plan](/docs/our-plans).

- **Requested**: Monitor a dedicated list of apps that workspace users have requested for installation.

- **Private Apps**: See all private apps that you installed on your workspace

:::note

Users with the **Access marketplace** [permission](/docs/permissions) can access the Rocket.Chat marketplace and request for any app they need in the workspace.

:::

------------------------------------------------------------------------

## Types of Rocket.Chat Apps {#types-of-rocketchat-apps}

There are two types of apps in Rocket.Chat: **public and private apps**.

### Public apps {#public-apps}

Public apps are diverse range of apps developed in-house by Rocket.Chat or by third-party developers. It includes free, paid, and plan-exclusive apps. Most public apps require a valid premium license. These apps are available through the Rocket.Chat [marketplace](https://www.rocket.chat/marketplace).

Third-party developers can submit their own apps to the Marketplace. It requires a Rocket.Chat [Cloud account](https://cloud.rocket.chat/login) and a registered publisher account. For detailed guidance, refer to the [App Submission Guide](/docs/app-submission-to-the-marketplace).

:::danger

You must purchase the Rocket.Chat paid apps to use them in your workspace, regardless of your subscription [plan](/docs/our-plans).

:::

### Private apps {#private-apps}

Private apps are custom solutions you develop for your workspaces. They are managed directly within your workspace and are not listed publicly on the Marketplace. To build a custom app for your workspace, refer to the [Rocket.Chat Apps-Engine guide](/docs/rocketchat-apps-engine). Private apps are available on self-managed workspaces and on Dedicated private cloud workspaces. Standard cloud and Premium cloud workspaces run on shared infrastructure and do not support private apps. See [Manage Private Apps](/docs/rocketchat-private-apps).

------------------------------------------------------------------------

## App installation and usage limits by plans {#app-installation-and-usage-limits-by-plans}

|                           |             |              |
|---------------------------|-------------|--------------|
| Starter and premium plans | Public apps | Private apps |
| Install                   | Unlimited   | Unlimited    |
| Enable/Use                | Unlimited   | Unlimited    |

|                      |             |              |
|----------------------|-------------|--------------|
| Community workspaces | Public apps | Private apps |
| Install              | Unlimited   | Unlimited    |
| Enable/Use           | 5           | 0            |

:::note

- Community workspaces can install unlimited public apps even after reaching the enabled app limit.

- To enable new public apps on community workspaces after reaching the limit, you can disable existing enabled apps or upgrade to a plan.

- If a premium license expires and the workspace exceeds Community limits, all apps are disabled and the enabled app count resets to zero.

- From version 7.0 onward, private apps installed on Community workspaces are disabled by default.

- On cloud-hosted workspaces, private app installation is available only on Dedicated private cloud, regardless of plan. Standard cloud and Premium cloud workspaces do not support private apps. See the [Cloud hosting comparison](/docs/rocketchat-cloud-hosting-service-level-agreement-sla#cloud-hosting-comparison).

:::

------------------------------------------------------------------------

## Availability of public apps across Rocket.Chat subscription plans {#availability-of-public-apps-across-rocketchat-subscription-plans}

Rocket.Chat's public app availability across plans is as follows:

|                                                                        |           |         |            |            |         |            |
|------------------------------------------------------------------------|-----------|---------|------------|------------|---------|------------|
| Name                                                                   | Community | Starter | Commercial | Government | Defense | Air-Gapped |
| [Bamboo](/docs/bamboo-app)                                             | **x**     | **✓**   | **✓**      | **✓**      | **✓**   | **✓**      |
| [Bitbucket Cloud](/docs/bitbucket-cloud-app)                           | **x**     | **✓**   | **✓**      | **✓**      | **✓**   | **✓**      |
| Confluence Cloud                                                       | **x**     | **✓**   | **✓**      | **✓**      | **✓**   | **x**      |
| [Data Loss Prevention](/docs/data-loss-prevention-dlp-app)             | **x**     | **✓**   | **✓**      | **✓**      | **✓**   | **✓**      |
| [Facebook Messenger](https://docs.rocket.chat/docs/facebook-app)                               | **x**     | **✓**   | **✓**      | **x**      | **x**   | **x**      |
| [GitHub](/docs/github-app)                                             | **✓**     | **✓**   | **✓**      | **✓**      | **✓**   | **x**      |
| [Google Calendar](/docs/rocketchat-public-apps-guides-google-calendar) | **x**     | **✓**   | **✓**      | **✓**      | **✓**   | **x**      |
| [Google Drive](/docs/google-drive)                                     | **x**     | **✓**   | **✓**      | **✓**      | **✓**   | **x**      |
| [Google Meet](/docs/google-meet-app)                                   | **x**     | **✓**   | **✓**      | **✓**      | **✓**   | **x**      |
| [Instagram Direct](https://docs.rocket.chat/docs/instagram-direct)                             | **x**     | **✓**   | **✓**      | **x**      | **x**   | **x**      |
| [Jira Cloud](/docs/jira-cloud-app)                                     | **x**     | **✓**   | **✓**      | **✓**      | **✓**   | **x**      |
| [MS Teams Bridge](/docs/microsoft-teams-bridge)                        | **✓**     | **✓**   | **✓**      | **✓**      | **✓**   | **x**      |
| [Pexip](/docs/pexip-app)                                               | **x**     | **✓**   | **✓**      | **✓**      | **✓**   | **✓**      |
| [Telegram](https://docs.rocket.chat/docs/telegram-app)                                         | **x**     | **✓**   | **✓**      | **x**      | **x**   | **x**      |
| [Trello](/docs/trello)                                                 | **x**     | **✓**   | **✓**      | **✓**      | **✓**   | **x**      |
| [WhatsApp 360Dialog (on-premise API)](https://docs.rocket.chat/docs/whatsapp-360dialog)        | **x**     | **x**   | **✓**      | **x**      | **x**   | **x**      |
| [WhatsApp 360Dialog (Cloud API)](https://docs.rocket.chat/docs/whatsapp-360dialog-cloud-api)   | **x**     | **x**   | **✓**      | **x**      | **x**   | **x**      |
| [Whatsapp Cloud](https://docs.rocket.chat/docs/whatsapp-cloud-app)                             | **x**     | **✓**   | **✓**      | **x**      | **x**   | **x**      |
| [Zapier](/docs/zapier-app)                                             | **x**     | **✓**   | **✓**      | **✓**      | **✓**   | **x**      |
| [ClamAV](/docs/clamav-app)                                             | **✓**     | **✓**   | **✓**      | **✓**      | **✓**   | **x**      |
| [Whatsapp Sandbox](https://docs.rocket.chat/docs/whatsapp-sandbox)                             | **x**     | **x**   | **✓**      | **x**      | **x**   | **x**      |
| [Rasa](https://docs.rocket.chat/docs/rasa-app)                                                 | **✓**     | **✓**   | **✓**      | **x**      | **x**   | **x**      |
| [Zoom](/docs/zoom)                                                     | **x**     | **✓**   | **✓**      | **✓**      | **✓**   | **x**      |
| [ChatGPT](/docs/chatgpt-app)                                           | **x**     | **✓**   | **✓**      | **✓**      | **✓**   | **x**      |
| [ModAssist](/docs/mod-assist-app)                                      | **x**     | **✓**   | **✓**      | **✓**      | **✓**   | **x**      |
| [Mod Perspective](/docs/mod-perspective-app)                           | **x**     | **✓**   | **✓**      | **✓**      | **✓**   | **x**      |
