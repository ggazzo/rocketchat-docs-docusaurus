---
title: "View User Engagement Metrics"
description: "Use engagement tools in Rocket Chat. Measure collaboration, user activity, and secure communications performance."
slug: /docs/engagement
sidebar_position: 3
custom_edit_url: null
---

# View User Engagement Metrics
{{snippet.Premium}}

Rocket.Chat’s **Engagement** dashboard shows metrics about users, messages, and channel activity in your workspace.

To access this menu, go to **Manage** → **Workspace** → **Engagement**. The engagement dashboard has tabs for **Users**, **Messages**, and **Channels**. At the top of the page, you can switch between UTC (default) and your local time zone. The time zone applies to the **Users** and **Messages** tabs.

## View user metrics {#view-user-metrics}

From the **Users** tab, you can view the following metrics:

- **New users**: The total number of new users for a selected period, and how much this number increased or decreased compared to the previous period.

- **Active users**: The number of users using the workspace daily, weekly, and monthly.

- **Users by time of day**: The number of users by time of day for a selected period. The darker the color of the brick, the more users are online at that time. Hover over a brick to see the exact number of users for that hour.

- **When is the chat busier?**: The days or hours when your chat is busiest.

## View messages metrics {#view-messages-metrics}

From the **Messages** tab, you can view the following metrics:

- **Messages sent**: The total number of messages sent for a selected period, and how much this number increased or decreased compared to the previous period.

- **Where are the messages being sent?**: For a selected period, a chart of messages by room type (private chats, private channels, and public channels), and the top five rooms where the most messages are sent.

## View channels metrics {#view-channels-metrics}

The **Channels** tab lists the rooms in your workspace, including public channels, private channels, and direct messages, for a selected period (**Last 7 days**, **Last 30 days**, or **Last 90 days**). For each room, the table shows the following columns:

- **Channel**: The room name.

- **Created**: The date the room was created.

- **Last active**: The date of the room's last activity.

- **Messages sent**: The number of messages sent in the period, and how much this number increased or decreased compared to the previous period.

Use the pagination controls at the bottom of the table to show 25, 50, or 100 rooms per page.

## Download metrics {#download-metrics}

In each section, select a period (**Last 7 days**, **Last 30 days**, or **Last 90 days**) and click the download icon next to it. A `.csv` file is downloaded to your machine. The **Active users** section has a download icon but no period selector, and the **When is the chat busier?** section can't be downloaded.

## Next steps {#next-steps}

To connect external analytics tools to your workspace, see [Configure Workspace Analytics](/docs/analytics).
