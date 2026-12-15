---
title: "Zoom"
slug: /docs/zoom
sidebar_position: 24
custom_edit_url: null
---

# Zoom
{{snippet.Premium}}

Zoom integration with Rocket.Chat allows users to create and join virtual meetings with audio and video capabilities, facilitating "face-to-face" collaboration when in-person meetings are impossible. This integration enhances user engagement and streamlines communication, enabling more efficient and rapid collaboration within Rocket.Chat.

The Zoom app integration in Rocket.Chat enables users to manage meetings—including initiation, scheduling, joining, recording, and sharing—directly within a channel. It also allows for participant and duration tracking, automated or custom reminders for upcoming meetings, and seamless recognition of Zoom URLs pasted into channels, eliminating the need to switch between applications.

> The new Zoom app version 2.3.0 now supports multi-meeting capabilities and can be set as the [default video-conferencing provider](/docs/conference-call-admin-guide). Ensure you are using Rocket.Chat v6.3.0 or higher to utilize these features.

Integrate Zoom with Rocket.Chat to:

- Initiate Zoom calls within channels, rooms, discussions, or direct messages.

- Join Zoom meetings directly through Rocket.Chat.

- Use `/zoom` slash commands to create new meeting rooms.

- Paste Zoom URLs in channels for direct rendering in the Zoom interface.

:::danger

**Prerequisites for integration**

- For multiple users to create Zoom meetings in the workspace, a paid Zoom account is required.

- Users **must** have same email accounts on both Rocket.Chat and Zoom to enable meeting creation.

- Users **must** be in the same organization on Zoom to enable meeting creation. Here is [the official guide](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0061789) that teaches you how to add users to your Zoom account.

- A Server-to-Server OAuth app **must be created** on the Zoom marketplace prior to integration.

:::

## Create server-to-server OAuth app at Zoom marketplace {#create-servertoserver-oauth-app-at-zoom-marketplace}

To create a new server-to-server OAuth app from the Zoom marketplace, follow the instructions mentioned below:

1.  Sign in to [Zoom Marketplace](https://marketplace.zoom.us/).

2.  From the top navigation bar, select **Develop \> Build App**.

3.  From the available list of app types, choose **Server-to-Server OAuth** and click **Create**.

4.  Enter a name for the app and click **Create.**

5.  From the **App Credentials** section, copy the app's **Account ID**, **Client ID,** and **Client Secret**.

6.  Click continue to proceed to the **Information** section. Provide the **basic information** of your app, such as the name, description, and company name. This will show on the app listing card.

7.  Update your **developer's contact information** and continue to **Feature**.

8.  Define the **features** of your app. Then, head to the **Scopes** section.

9.  Click on **Add Scopes** button and search for this scope: **View and manage all user meetings**. In the provided view, select the option that shows `meeting:write:meeting:admin` with the label “create a meeting for a user.”

10. After adding this scope, continue to the last step for **Activation**. Your app will now be ready for activation. Once activated, your app can invoke the selected Zoom APIs.

Now that you've created the server-to-server OAuth app at Zoom marketplace, visit the Rocket.Chat marketplace in your workspace to install the Zoom app.

## Install the Zoom app {#install-the-zoom-app}

To **install the Zoom app** in your workspace,

- Go to **Marketplace** ![](/img/d360/Screenshot%202025-12-23%20130453.png) \> **Explore**.

- Search for the **Zoom** app and click on the item.

- Click **Install** and accept the **needed permissions** to install.

To update the app,

- Go to **Marketplace** ![](/img/d360/Screenshot%202025-12-23%20130453.png) \> **Installed**.

- Search for the **Zoom** app and click on the item.

- You will find the **Update** button right below the app name and description.

- Click on the **Update** button to update to the latest version of the Zoom app.

## Configure the Zoom app {#configure-the-zoom-app}

To configure the Zoom app,

- Navigate to the **Zoom App Info** screen and select the **Settings** tab.

- Paste the **Account ID**, **Client ID,** and **Client Secret** of the server-to-server OAuth app you created at the Zoom marketplace.

- Click **Save Changes**.

## Use the Zoom app {#use-the-zoom-app}

To use the Zoom app in a [room](/docs/rooms),

- Run the slash command `/zoom start` to generate a new Zoom meeting link. It generates a Zoom meeting link, and anyone in that room can click the link to join the meeting.

- You can also run `/zoom start <topic>` to add a title to the meeting. For example, `/zoom start Designers Daily Standup`.

:::warning

No one can join the call until the host signs in and admits others.

:::
