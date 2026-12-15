---
title: "Air-gapped Workspace Configuration"
description: "Configure a Rocket.Chat workspace in air-gapped mode. Learn offline setup steps, licence handling, and secure management for isolated environments."
slug: /docs/air-gapped-workspace-configuration
sidebar_position: 3
custom_edit_url: null
---

# Air-gapped Workspace Configuration
{{snippet.Premium}}

Air-gapped workspaces are mostly isolated from the public internet, which limits the availability of certain cloud-based Rocket.Chat services like [mobile push notifications](/docs/push) and access to the [Rocket.Chat Marketplace](/docs/rocketchat-marketplace). This guide outlines the alternative configurations you can use to adapt your air-gapped workspace for these limitations.

## Set up push notifications in air-gapped workspaces {#set-up-push-notifications-in-airgapped-workspaces}

Since air-gapped servers lack internet connectivity and block most external connections, standard push notifications via FCM (Firebase Cloud Messaging) or APNS (Apple Push Notification Service) are unavailable by default. Here are some alternative options to consider for configuring push notifications in air-gapped workspaces:

1.  **Allow controlled outbound traffic**

If your setup functions as a regular server with a strict firewall rather than a completely sealed network, you can configure outbound traffic to allow push notifications by opening specific ports according to FCM and APNS guidelines. Refer to the official [FCM](https://firebase.google.com/docs/cloud-messaging/network-configuration) and [APNS](https://support.apple.com/en-us/HT203609) documentation for the exact port and IP configuration.

:::warning

This approach compromises the air-gapped security model and must be carefully considered by your security team.

:::

1.  **Build a custom push mechanism**

For workspaces that must remain fully air-gapped, develop a custom Rocket.Chat app that handles internal push notifications through your desired messaging infrastructure. Refer to the [Rocket.Chat Apps-Engine documentation](/docs/rocketchat-apps-engine) for more details.

## Install apps in an air-gapped workspace {#install-apps-in-an-airgapped-workspace}

Rocket.Chat allows you to extend and bring new functionalities to your air-gapped workspace through [Rocket.Chat Apps](/docs/rocketchat-marketplace). These apps can enhance collaboration, productivity, and workspace functionalities.

Depending on your workspace plan, there are two ways to install Marketplace apps in an air-gapped workspace:

1.  [**Commercial**](/docs/our-plans#commercial-plan)**,** [**Government**](/docs/our-plans#government-plan)**, and** [**Defense**](/docs/our-plans#defense-plan) **plans**: Request specific Marketplace apps through [Rocket.Chat Support](/docs/support-center) using your registered contact.

2.  [**Starter**](/docs/our-plans) **workspace**: Manually download available public apps from the [Rocket.Chat Github repository](https://github.com/RocketChat).

Apps that require external cloud services will not function in an air-gapped environment. Here are some Rocket.Chat apps that can be used in an offline setting:

- [Data loss prevention](/docs/data-loss-prevention-dlp-app)

- [Jitsi](/docs/jitsi-app)

- [Pexip](/docs/pexip-app)

- [Poll](/docs/poll)

Alternatively, you can build a Rocket.Chat app tailored to your organization's custom needs. Refer to [Private App Development and Installation](/docs/rocketchat-private-apps) to learn more.
