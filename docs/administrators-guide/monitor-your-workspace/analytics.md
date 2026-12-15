---
title: "Configure Workspace Analytics"
description: "Explore analytics in Rocket Chat. Gain insights into secure communications, collaboration trends, and workspace health."
slug: /docs/analytics
sidebar_position: 4
custom_edit_url: null
---

# Configure Workspace Analytics
You have the option to configure workspace analytics by setting up and integrating external tools. Setting up analytics allows you to see how users interact with your workspace, helps measure metrics, and monitors different user experience measures. To access analytics settings, go to **Manage** → **Workspace** → **Settings** → **Analytics**.

Rocket.Chat provides the following options to set up workspace analytics:

## Configure Google Analytics {#configure-google-analytics}

Make sure you have set up the necessary Google Analytics configuration from your Google account. Then, follow these steps in your Rocket.Chat workspace:

1.  On the **Analytics** page, select the **Google Analytics** tab.

2.  Enable the option to use Google Analytics.

3.  Enter the **Tracking ID** you received from your Google Analytics configuration.

4.  Click **Save**.

## Configure Matomo (formerly, Piwik) {#configure-matomo-formerly-piwik}

{{snippet.Deprecated}}

You can choose an open-source alternative [Matomo](https://matomo.org/), formerly Piwik, for analytics. Make sure you have completed the necessary configurations. Then, on the **Analytics** page, select the **Piwik** tab and update the following settings:

- **Enable**: Enable this option to use Piwik analytics.

- **URL**: Enter the URL where the Piwik resides; include the trailing slash. Example: `https://piwik.rocket.chat/`

- **Client ID**: The site ID for identifying your site. Example: `17`

- **Additional Piwik sites**: Takes additional Piwik website URLs and site IDs to track the same data into different websites. Example:

```
[
   {
      "trackerURL":"https://my.piwik.domain2/",
      "siteId":42
   },
   {
      "trackerURL":"https://my.piwik.domain3/",
      "siteId":15
   }
]
```

- **Prepend domain**: Enable this option to prepend the site domain to the page title when tracking.

- **All subdomains**: This lets you track visitors across all subdomains.

- **Hide outgoing links**: Takes in URLs, one domain per line, without any separator to hide their clicks in the outlinks report.

## Set tracking features {#set-tracking-features}

Once you have saved the analytics configurations of your choice, you can choose the type of data you want to track.

1.  On the **Analytics** page, select the **Features Enabled** tab.

2.  Enable the **Messages** option to track custom events related to actions a user does on messages.

3.  Enable the **Rooms** option to track custom events related to actions on a channel or group (for example, create, leave, and delete rooms).

4.  Enable the **Users** option to track custom events related to actions related to users (for example, password reset times and profile picture change).

------------------------------------------------------------------------

## View workspace analytics report {#view-workspace-analytics-report}

Rocket.Chat collects anonymous usage data, such as feature usage and session lengths, to improve the product. The collected data doesn’t identify you personally or include sensitive information. To see what data is collected, go to **Manage** → **Workspace** → **Reports**. The **Analytic reports** page lists the data that Rocket.Chat collects from your workspace.

:::note

If you are not an admin user, ensure you have the **View Logs** permission to view the analytics report. To assign this permission to a role, go to **Manage** → **Workspace** → **Permissions**. Search for the **View Logs** permission and select the checkbox for the role that you want to assign this permission to.

:::

## Next steps {#next-steps}

To control which logs and metrics your workspace emits, see [Configure Workspace Logs](/docs/configure-workspace-logs).
