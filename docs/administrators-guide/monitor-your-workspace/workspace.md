---
title: "View Workspace Details"
description: "Explore Rocket Chat subscription options. Manage secure communications and collaboration features by plan."
slug: /docs/workspace
sidebar_position: 2
custom_edit_url: null
---

# View Workspace Details
The **Workspace** menu gives you a consolidated view of statistics and other information about your workspace. This can help you to better evaluate your workspace and monitor the various activities.

To access this menu, go to **Manage** → **Workspace**. It shows your workspace plan, version number, registration status, and support window.

## Version {#version}

The version card at the top of the **Workspace** page shows your Rocket.Chat version and the following status items:

- **Plan limits**: **Operating within plan limits** or **Plan limits reached**.

- **Version support**: **Version supported until** a date, or **Version not supported**. If version support information isn't available, for example in air-gapped workspaces, **Check support availability** is shown instead.

- **Registration**: **Workspace registered** or **Workspace not registered**.

Depending on the status, the card also shows one of the following buttons: **Register workspace** if the workspace isn't registered, **Update version** if the version is outdated, or **Manage subscription** if the plan limits are reached.

## Deployment {#deployment}

The **Deployment** card displays the following information related to your server deployment.

|                               |                                                                                                                                                                                                                                                                                |
|-------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Field                         | Description                                                                                                                                                                                                                                                                    |
| **Version**                   | The current version of your Rocket.Chat server. This can be different from the latest version if not updated.                                                                                                                                                                  |
| **Site URL**                  | Your workspace public URL.                                                                                                                                                                                                                                                     |
| **Hashed Site URL**           | A hashed version of the Site URL.                                                                                                                                                                                                                                              |
| **Deployment ID**             | Your server's deployment ID.                                                                                                                                                                                                                                                   |
| **Cloud Workspace ID**        | Your workspace ID.                                                                                                                                                                                                                                                             |
| **Apps Engine Version**       | The version of Apps-Engine. It can be different from the latest if not updated.                                                                                                                                                                                                |
| **Node Version**              | The Node.js version your server is running on.                                                                                                                                                                                                                                 |
| **Database Migration**        | The date of the database migration to the current Rocket.Chat version.                                                                                                                                                                                                         |
| **MongoDB**                   | The MongoDB version that your server is using.                                                                                                                                                                                                                                 |
| **Commit Details**            | Details on the recent commit of your server and the release version.                                                                                                                                                                                                           |
| **Web client commit details** | The commit and branch that the web client was built from. This field appears only when the web client was built from a different commit than the server, for example when the web client is served from another host.                                                          |
| **PID**                       | It is the process ID of the operating system process that is running the Rocket.Chat deployment.                                                                                                                                                                               |
| **Instances**                 | Click the **Instances** button to view all the [instances](/docs/running-multiple-instances) running in the workspace. You can also call the [Get Instances](https://docs.rocket.chat/v1-api/apidocs/get-instances) endpoint to view the instances running for your workspace. |

## Usage {#usage}

The following details on the **Workspace** page provide an overview of the workspace usage:

### Users {#users}

|             |                                                  |
|-------------|--------------------------------------------------|
| Field       | Description                                      |
| **Online**  | The number of users that are currently `online`. |
| **Busy**    | The number of users that are in `busy` mode.     |
| **Away**    | The number of users with the `away` status.      |
| **Offline** | The number of `offline` users.                   |
| **Total**   | The total number of users on the workspace.      |

### Types {#types}

|                           |                                                                            |
|---------------------------|----------------------------------------------------------------------------|
| Field                     | Description                                                                |
| **Users Connected**       | The number of users currently connected to the workspace.                  |
| **Activated Users**       | The number of activated users on your workspace.                           |
| **Activated Guests**      | The number of [guest](/docs/guest-users) users that have been activated.   |
| **Deactivated Users**     | The number of inactive users.                                              |
| **Rocket.Chat App Users** | The number of Rocket.Chat app users. For example, bot users and app users. |

### Uploads {#uploads}

|                        |                                                                                                                                       |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------|
| Field                  | Description                                                                                                                           |
| **Total Uploads**      | The total number of file uploads made on the server. For details on configuring file uploads, see [File Storage](/docs/file-storage). |
| **Total Uploads Size** | The total size of all uploads.                                                                                                        |

:::note

Click the **See on engagement dashboard** button to view more usage statistics on the Engagement dashboard. This button is disabled for workspaces on the community [plan](/docs/our-plans). For details, see [View User Engagement Metrics](/docs/engagement).

:::

## Total rooms {#total-rooms}

|                     |                                                               |
|---------------------|---------------------------------------------------------------|
| Field               | Description                                                   |
| **Channels**        | Total number of [channels](/docs/channels) in your workspace. |
| **Private groups**  | Total number of private channels in the workspace.            |
| **Direct messages** | Total number of direct messages created in the workspace.     |
| **Discussions**     | Total number of [discussions](/docs/discussions).             |
| **Omnichannel**     | Total number of Omnichannel rooms.                            |
| **Total**           | Total number of all rooms in the workspace.                   |

## Messages {#messages}

|                                 |                                                                      |
|---------------------------------|----------------------------------------------------------------------|
| Field                           | Description                                                          |
| **Messages in channels**        | Total number of messages in public channels only.                    |
| **Messages in private groups**  | Total number of messages in private channels only.                   |
| **Messages in direct messages** | Total number of messages that have been sent in all direct messages. |
| **Messages in Omnichannel**     | The total number of messages in Omnichannel.                         |
| **Messages in discussions**     | Total messages in discussions.                                       |
| **Total**                       | Total messages sent and received in the workspace.                   |

## Download info {#download-info}

To download info about your server:

1.  Click the **Download info** button at the top right of the **Workspace** page.

2.  Save the `statistics.json` file when the download is prompted.

## Refresh {#refresh}

Refreshing info on your Rocket.Chat server will prompt the latest stats to be pulled. To refresh, click the **Refresh** button at the top right of the **Workspace** screen.

:::note

You can also use the [Statistics API](https://docs.rocket.chat/v1-api/apidocs/statistics-management-api) endpoints to view your workspace’s usage details.

:::

## Next steps {#next-steps}

To track user activity over time, see [View User Engagement Metrics](/docs/engagement).
