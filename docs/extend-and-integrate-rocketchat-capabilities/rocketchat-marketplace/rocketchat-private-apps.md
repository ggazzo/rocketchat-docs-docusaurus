---
title: "Manage Private Apps"
description: "Learn how to build and manage private apps in Rocket Chat. Extend your secure communication platform with custom features for enterprise needs."
slug: /docs/rocketchat-private-apps
sidebar_position: 1
custom_edit_url: null
---

# Manage Private Apps
Rocket.Chat allows you to develop and deploy private apps tailored to your specific workspace needs. Unlike public apps, these are manually installed and are only functional within the workspaces where they are uploaded. You can also share your app package privately with other workspace owners for use in their respective environments.

To start developing a Rocket.Chat app, see the [Apps-Engine](/docs/rocketchat-apps-engine) guide.

**With Apps-Engine, you can create apps to**:

- Display interactive and dynamic content on their interface, like a modal or the room’s contextual bar.

- Create buttons in the UI for users to interact with native content.

- Create slash commands for users to trigger more generic interactions.

- Register endpoints to receive data from other applications and services.

- Work on both desktop and mobile clients.

- Send messages to users, create and manage public channels, groups, discussions, and threads.

:::warning

**Finding the Marketplace:**

The Marketplace is an icon ![](/img/d360/Screenshot%202025-12-23%20130453.png) in the top navigation bar of your workspace, not a text menu item. Hover over the icon to see the **Marketplace** label.

:::

------------------------------------------------------------------------

## Upload and install a private app {#upload-and-install-a-private-app}

:::warning

Private app upload is available on the [Starter](/docs/our-plans#starter-plan) and premium plans ([Commercial](/docs/our-plans#commercial-plan), [Government](/docs/our-plans#government-plan), [Defense](/docs/our-plans#defense-plan)).

On cloud-hosted workspaces, you can upload private apps only on a Dedicated private cloud workspace. Standard cloud and Premium cloud workspaces run on shared infrastructure and do not support private app installation. See [Cloud hosting comparison](/docs/rocketchat-cloud-hosting-service-level-agreement-sla#cloud-hosting-comparison) for the hosting tiers.

:::

To install a private app:

1.  Package the app in a `.zip` format.

2.  In the top navigation bar, click the **Marketplace** icon, then select **Explore → Private Apps**.

3.  Click **Upload Private App**.

4.  Click **Browse Files** and select your `.zip` package.

5.  Agree to the required permissions to finalize the installation. Once complete, your app will be installed and ready to use.

------------------------------------------------------------------------

## Enable or disable a private app {#enable-or-disable-a-private-app}

Private apps are enabled automatically after installation. You can disable an app temporarily without uninstalling it. Choose one of the following methods to enable or disable a private app:

#### From the Marketplace

To enable or disable an app from the marketplace:

1.  In the top navigation bar, click the **Marketplace** icon, select **Explore → Private Apps**, then search for the app.

2.  Select the kebab **(⋮)** menu next to the app.

3.  Click **Enable** or **Disable**.

#### From the App Info

To enable or disable an app from the App Info page:

1.  In the top navigation bar, click the **Marketplace** icon, select **Explore → Private Apps**, then search for the app.

2.  Click the app to open the app’s **App Info** page.

3.  Select the kebab **(⋮)** menu under the app name and description.

4.  Click **Enable** or **Disable**.

------------------------------------------------------------------------

## Run many private apps in production {#run-many-private-apps-in-production}

Starter and premium plans have no limit on the number of private apps. See [App installation and usage limits by plans](/docs/rocketchat-marketplace#app-installation-and-usage-limits-by-plans). In practice, the limit is your server resources, because of how apps run:

- Each installed app runs in its own process on every Rocket.Chat instance. For example, 10 apps on a workspace with 4 instances run 40 app processes, and each new app adds one process per instance.

- Disabled apps still start a process when an instance starts. Uninstall apps you no longer use instead of only disabling them.

- When several apps handle the same message event, they run one after another, so a slow app also delays the apps after it. Each call to an app times out after 30 seconds by default. To change this, set `APPS_ENGINE_RUNTIME_TIMEOUT`. See [Deployment Environment Variables](/docs/deployment-environment-variables).

### Monitor your apps {#monitor-your-apps}

- **CPU and memory per app**: App processes aren't included in the Rocket.Chat Node.js heap metrics. Monitor them at the operating system or container level. Each app process's command line contains `--subprocess <appId>`, so you can match a process to its app.

- **Prometheus**: Three app metrics report data: `rocketchat_apps_installed`, `rocketchat_apps_enabled`, and `rocketchat_apps_failed`. Set an alert on `rocketchat_apps_failed`. The `rocketchat_apps_bridge_methods` and `rocketchat_apps_bridge_methods_seconds` metrics are defined but don't currently report data. See [Prometheus](/docs/prometheus).

- **Status and errors per instance**: Use the **Instances** and **Logs** tabs on the app's **App Info** page. See [Instances](/docs/app-info-panel-overview#instances).

### Before you install an app in production {#before-you-install-an-app-in-production}

- Test the app on a staging workspace that has the same number of instances as production.

- Review the permissions the app requests on its **Security** tab.

- Make sure the app's message event handlers respond quickly, well within the call timeout.

- Uninstall apps you no longer use.

------------------------------------------------------------------------

## Private app limit for Community workspaces from 7.0 {#private-app-limit-for-community-workspaces-from-70}

Starting with Rocket.Chat version 7.0, only workspaces on **premium plans** can install and use private apps. For Community users, the following changes apply:

- **Exemption to existing private apps**: If you had private apps installed and enabled before upgrading to version 7.0, you will still be able to use them. Rocket.Chat will exempt these apps from the private app limit policy.

- **Re-enabling disabled apps**: If you disabled an app before updating to version 7.0, you can re-enable and use it after the update.

- **Uninstalling private apps**: If you uninstall a private app after upgrading to version 7.0, you will not be able to re-upload or reinstall it.

- **Downgrading from Premium to Community**: You will be able to continue using the apps you have after downgrading your workspace.
