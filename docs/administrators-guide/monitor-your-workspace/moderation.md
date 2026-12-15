---
title: "Moderate Reported Messages and Users"
description: "Explore moderation tools in Rocket Chat. Manage secure communications, enforce policies, and ensure compliance."
slug: /docs/moderation
sidebar_position: 10
custom_edit_url: null
---

# Moderate Reported Messages and Users
Moderation in Rocket.Chat allows workspace admins and room moderators to review reported messages and users and take action on them.

To access this menu, go to **Manage** → **Workspace** → **Moderation**. The following tabs are displayed on the **Moderation** page:

- Reported messages

- Reported users

## Reported messages {#reported-messages}

The **Reported messages** tab displays the messages that have been reported. You can find the following information:

- The users whose messages are reported.

- The reported message.

- The room in which the message is reported.

- The date and time on which the message is reported.

- The number of reported messages of the user.

### Reported messages actions {#reported-messages-actions}

Click the **⋮** (three-dots icon) next to a report to view all the actions you can take for the user and the message that was reported:

- **See messages**: View the details of the reported messages.

- **Dismiss reports**: Delete the reports. The messages are not affected.

- **Delete all messages**: Delete the reported messages from the rooms and dismiss the report.

- **Deactivate user**: Deactivate the user, delete the reported messages from the rooms, and dismiss the reports. The user cannot log in unless reactivated. Their login tokens are cleared and their OAuth access tokens, refresh tokens, and authorization codes are revoked, so they can no longer use the API with previously issued credentials.

- **Reset user avatar**: Remove the current user avatar.

## Reported users {#reported-users}

The **Reported users** tab displays the users who have been reported. You can find the following information:

- The reported user.

- The date and time at which the user is created.

- The user's email.

- The date and time at which the user is reported.

- The number of times the user is reported.

### Reported users actions {#reported-users-actions}

Click the **⋮** (three-dots icon) next to a report to view all the actions you can take for the reported user:

- **See reports**: View the details of the reported user.

- **Dismiss reports**: Delete the reports. The messages are not affected.

- **Deactivate user**: Deactivate the user and dismiss the reports. The user cannot log in unless reactivated. Unlike on the **Reported messages** tab, the user's messages are not deleted.

- **Reset user avatar**: Remove the current user avatar.

## Search reports {#search-reports}

You can search and filter the reports in the following ways:

- Use the **Search** field to find specific reports.

- Click the **All** drop-down menu to find the reports for a specific duration of time. You can select any of the following options:

  - **Today**

  - **Yesterday**

  - **This week**

  - **Previous week**

  - **This month**

  - **All**

:::note

- **Moderation** is available to all workspaces from version 6.2 or above.

- To learn how users report messages, see [Messaging Options](/docs/messaging-options#message-actions).

- You can also install content moderation apps that screen the rooms and report offensive messages automatically. For details, see [Content Moderation Apps](/docs/content-moderation-apps).

:::

## Next steps {#next-steps}

To control how long messages and files are kept in your workspace, see [Configure Retention Policies](/docs/configure-retention-policies).
