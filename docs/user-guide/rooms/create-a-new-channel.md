---
title: "Create a New Channel"
description: "Learn how to create new channels in Rocket Chat. Enable secure team communications and structured collaboration."
slug: /docs/create-a-new-channel
sidebar_position: 10
custom_edit_url: null
---

# Create a New Channel
You can create a new channel in Rocket.Chat from the web, desktop, or mobile app.

:::note

Channels have restrictions on their naming. To update the regex used for channel name validation, go to Manage → Workspace → Settings → General →UTF8.

:::

#### Web/Desktop

To create a channel from the browser or desktop app:

1.  On the menu bar, click **Create new** ![](/img/d360/Screenshot%202025-12-22%20194724.png) → **Channel** ![](/img/d360/image%28241%29.png)

2.  Enter a **name** and (optional) **topic** for the channel.

3.  (Optional) Add **members**, or skip this step to [add them later](/docs/manage-room-members#add-members-to-a-room).

4.  Choose whether the channel should be [private or public](/docs/channels#channel-security-and-permissions).

5.  (Optional) Expand **Advanced settings** to configure your preferred [security and permission settings](/docs/channels#channel-security-and-permissions):

    1.  **Federated**: Enable [federation](/docs/decentralized-communication-with-federation-in-rocketchat) if supported in your workspace.

    2.  **Encrypted**: Enable [end-to-end encryption](/docs/configure-e2e-encryption) if available.

    3.  **Read-only**: Restrict message sending to admins only.

    4.  **Broadcast**: Allow only admins to post, while others can reply to messages as quoted DMs.

6.  When finished, click **Create**.

#### Mobile

To create a new channel from the Rocket.Chat mobile app:

1.  In the rooms list, tap the **Create new** button (+) at the bottom of the screen and select **Channel** ![](/img/d360/image%28241%29.png). On iOS 26, the button is next to the search field.

2.  (Optional) Add **members**, or skip this step to [add them later](/docs/manage-room-members#add-members-to-a-room).

3.  Tap **Next** and enter a channel **name** (required).

4.  Choose whether the channel should be [private or public](/docs/channels#channel-security-and-permissions).

5.  Update your preferred [security and permission settings](/docs/channels#channel-security-and-permissions), such as enabling **Read-only** or **Broadcast** mode.

6.  Tap **Create channel**.

:::warning

**If your workspace requires** [**encryption for private rooms,**](/docs/configure-e2e-encryption#force-encryption-on-private-rooms1) **encryption is turned on automatically for private channels and cannot be turned off.**

:::

## Join a channel {#join-a-channel}

You can join channels in Rocket.Chat through **search, invites, or mentions**:

- Use the **search bar** (`Ctrl/Cmd + K`) to look up channels and users. Public channels appear in the results; private channels do not.

- If you select a public channel you are not a member of, click **Join** to enter the channel.

- You can also join channels when another user invites or mentions you in them.

## Mark a channel as favorite {#mark-a-channel-as-favorite}

Marking a channel as a favorite keeps it pinned at the top of your sidebar for quick access.

You can favorite a channel in two ways:

- **From the sidebar:** Hover over the channel, click the kebab menu (**⋮**), then select **Favorite**.

- **Inside the channel:** At the top of the channel screen, click the **star** icon next to the channel name to mark that channel as **Favorite**.

To remove a channel from your favorites, repeat the same steps and select **Unfavorite**.

:::note

**Related resources**

- [**Rocket.Chat Room Roles**](/docs/room-roles): Learn about different roles and their permissions within channels.

- [**Manage Channels with the REST API:**](https://docs.rocket.chat/v1-api/apidocs/create-channel) Use API endpoints to automate channel management.

:::
