---
title: "Pexip App"
description: "Integrate the Pexip app with Rocket Chat. Enable secure voice and video collaboration across teams."
slug: /docs/pexip-app
sidebar_position: 1
custom_edit_url: null
---

# Pexip App
{{snippet.Premium}}

:::note

This app can also work in a fully air-gapped environment. If your workspace is subscribed to any of Rocket.Chat's [premium plans](/docs/our-plans), follow the [Air-gapped App installation guide](/docs/air-gapped-workspace-configuration), and continue with the configuration instructions below.

:::

[Pexip](https://www.pexip.com/) is a purpose-built video communication platform that empowers organizations to transform their operations with video conferencing. Pexip’s technology provides a customized solution with data privacy and business continuity features for secure spaces. Pexip offers both self-hosted and as-a-service deployment options for premium video conferencing.

The integration between Rocket.Chat and Pexip enables secure and compliant communication, ideal for organizations operating within strict regulatory requirements for internal and external communications, such as government, financial services, healthcare, and other sectors.

**Key features of the Rocket.Chat - Pexip integration**

- Initiate calls from Rocket.Chat directly without switching tools.

- Record and list call details to check users who joined the call.

- Maintain a record of the call history.

In this guide, let's take a look at the underlying architecture of the integration and the app configuration steps.

## Architecture {#architecture}

This integration is made possible by connecting Rocket.Chat with [**Pexip Infinity**](https://docs.pexip.com/admin/admin_intro.htm) through its external policy API. The **Pexip** app in Rocket.Chat acts as a relay between the two platforms. Rocket.Chat users initiate a video call to a Pexip conferencing node and trigger an external policy request to Pexip. The policy server creates a single-use **Virtual Meeting Room** (VMR) and responds with the meeting parameters. This VMR is made available in the Rocket.Chat room for its duration.

:::note

Verify network connectivity from the Pexip Infinity conferencing nodes to the Rocket.Chat server. Pexip must be able to reach Rocket.Chat over:

- HTTPS (port 443) when Rocket.Chat is exposed through a proxy or load balancer (recommended)

- HTTP (port 80) when Rocket.Chat is accessed directly without a proxy.

:::

![](/img/d360/Rocket.Chat%20Pexip%20Architecture.avif)

Rocket.Chat Pexip Architecture

## Set up the Pexip app {#set-up-the-pexip-app}

For a complete setup, here are some requirements you need:

- A workspace subscribed to any of Rocket.Chat's [premium plans](/docs/our-plans).

- A [Pexip infinity server deployed](https://docs.pexip.com/admin/installation_overview.htm) with:

  - [Valid certificates and intermediate certificates](https://docs.pexip.com/admin/certificate_management.htm).

  - [A suitable network routing between Rocket.Chat and Pexip Infinity](https://docs.pexip.com/admin/port_usage.htm)

  - Only one location for each Rocket.Chat workspace, but that location can contain multiple **Conferencing Nodes**.

### Download the Pexip app {#download-the-pexip-app}

To download the **Pexip** app, follow these steps:

1.  Click the **Marketplace** icon ![Screenshot 2025-12-23 130453.png](/img/d360/Screenshot%202025-12-23%20130453%281%29.png) from the menu bar at the top.

2.  Click **Explore**.

3.  Search for the **Pexip** app and click **Install**.

4.  Accept the required permissions.

### Pexip app configuration {#pexip-app-configuration}

To set up the **Pexip** app on your Rocket.Chat workspace, follow these steps:

1.  Confirm that the app is enabled on your workspace.

2.  [Configure the Pexip server](https://docs.pexip.com/admin/integrate_policy.htm) with a remote policy to make service configuration requests before connecting with Rocket.Chat.

3.  On the **Pexip App Info** screen, go to **Details.**

4.  Copy the **GET policy/v1/service/configuration** and paste it in the Pexip server’s policy profile settings. For example, `https://<workspace-url>/api/apps/public/7fc612f5-b585-xxxx-xxxx-6d2c13e2f451`

5.  Copy the **POST events URL** and add it to the **Events Sink** on your Pexip server. For example, `https://<workspace-url>/api/apps/public/7fc612f5-b585-xxxx-xxxx-6d2c13e2f451/events`

:::note

- The events sink informs the workspace when a call on Pexip Infinity has ended. This way, the call message block on your workspace is updated with the appropriate call status.

- You can refer to the [Integrating Rocket.Chat with Pexip Infinity](https://docs.pexip.com/admin/rocket_chat_intro.htm) guide for further details.

:::

1.  On the **Pexip App Info** screen, go to **Settings**. Update the **Base URL** with the URL of your running Pexip server.

2.  Click **Save Changes**.

Additional settings details are as follows:

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="770"><p>Field</p></th>
<th data-colwidth="770"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="770"><p><strong>Base URL</strong>*</p></td>
<td data-colwidth="770"><p>The URL where the Pexip server is running.</p></td>
</tr>
<tr class="even">
<td data-colwidth="770"><p><strong>Meeting URL</strong>*</p></td>
<td data-colwidth="770"><p>The path used to generate the full meeting URL. It is prefilled by default with <code>/webapp/conference?conference={callid}</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="770"><p><strong>API Username</strong></p></td>
<td data-colwidth="770"><p>The API username to use for authenticated calls. If specified, Rocket.Chat will ignore any API calls that do not include this username and password.</p></td>
</tr>
<tr class="even">
<td data-colwidth="770"><p><strong>API Password</strong></p></td>
<td data-colwidth="770"><p>The password to use along with the <strong>API Username</strong>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="770"><p><strong>Theme Name</strong></p></td>
<td data-colwidth="770"><p>Name of the Pexip theme to be used on Rocket.Chat calls.</p>
<p>In Pexip Infinity's settings, you can configure different UI <a href="https://docs.pexip.com/admin/themes.htm">themes</a> to use for your calls. If you want to use a specific theme for calls initiated by Rocket.Chat, enter the theme name in this field.</p></td>
</tr>
<tr class="even">
<td data-colwidth="770"><p><strong>Lock Conferences</strong></p></td>
<td data-colwidth="770"><p>Whether conferences should be locked on creation. When enabled, call owners must accept each participant.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="770"><p><strong>Allow multiple concurrent calls on the same room</strong></p></td>
<td data-colwidth="770"><p>Enable this option to allow the creation of multiple conference calls in the same room. When disabled, Rocket.Chat will only create one Pexip Conference per room and re-use it for every new call. Users can then connect to the meeting using the room's internal name.<br />
When using persistent chat, disable this option to maintain a single discussion for conference calls in the same room.</p></td>
</tr>
<tr class="even">
<td data-colwidth="770"><p><strong>Participant name overlay text</strong></p></td>
<td data-colwidth="770"><p>Enable this option to display the names or aliases of all participants in a text overlay along the bottom of their video image.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="770"><p><strong>Meeting layout</strong></p></td>
<td data-colwidth="770"><p>Select the meeting layout from the drop-down menu. This determines how the participants are displayed in the meeting room. This does not limit the total number of call participants.</p></td>
</tr>
<tr class="even">
<td data-colwidth="770"><p><strong>Static Host Pin</strong></p></td>
<td data-colwidth="770"><p>A pin code to identify meeting hosts. Leave empty to generate a new unique pin for every meeting.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="770"><p><strong>Static Guest Pin</strong></p></td>
<td data-colwidth="770"><p>Set a pin code to grant meeting access to guests. Leave empty to generate a new unique pin for every meeting.</p></td>
</tr>
</tbody>
</table>

### Configure conference calls using the Pexip app {#configure-conference-calls-using-the-pexip-app}

To configure the Pexip video conference on your workspace, follow the steps in the [Conference Call Admin Guide](/docs/conference-call-admin-guide).

## Initiate calls using the Pexip app {#initiate-calls-using-the-pexip-app}

After successfully installing and configuring the Pexip app, you can initiate a secure Pexip call within any Rocket.Chat room using any of the following methods:

- Enter the `/pexip` slash command. When you enter the `/pexip` command in any room, a new Pexip Virtual Meeting Room (VMR) is automatically created.

- Alternatively, select the video call icon ![](/img/d360/Screenshot%202025-04-29%20113554.png) from the room menu bar and click **Start Call**.

In both cases, a call message block is sent to the room, containing a **Join** button that allows others to participate in the call. If you have set **Static Host Pin** and **Static Guest Pin**, click the information icon to see this information. If you initiate the call in a Direct Message (DM), this action will ring the other participant(s) and present them with options to accept or reject the call.

Upon joining the Pexip call, users are prompted to provide their details and grant permission to use their camera and microphone. The list of participants in the VMR is displayed within the call message block in the Rocket.Chat room. For more details, refer to the [Conference Call User’s Guide](/docs/conference-call-users-guide) to start using the app.

:::note

If you have configured more than one conference call provider, for example, Pexip and Google Meet:

- Using the `/pexip` slash command initiates a conference call using the Pexip app, regardless of the default provider.

- Clicking the call button from the room header initiates a conference call using the default provider that you have selected in the [settings](/docs/conference-call-admin-guide).

:::

## Persistent chat with Pexip app {#persistent-chat-with-pexip-app}

Rocket.Chat supports persistent chat for conference calls on Pexip by creating dedicated [discussion rooms](/docs/discussions) in your workspace. These discussion rooms allow participants to exchange messages during the call and continue the conversation effectively within the workspace even after the call has ended. With persistent chat, all interactions from the call are preserved, ensuring that important conversations are easily accessible and can be revisited or extended as needed.

:::note

This feature is available exclusively to workspaces running version [6.11](https://github.com/RocketChat/Rocket.Chat/releases/tag/6.11.0) or higher, and it requires Pexip Infinity v35+ along with the Pexip App v1.6.1+.

:::

### Enable persistent chat {#enable-persistent-chat}

To enable this feature, follow these steps:

1.  Navigate to **Manage** ![Screenshot 2025-12-23 130522.png](/img/d360/Screenshot%202025-12-23%20130522.png) **\> Workspace \> Settings \> Discussion** and confirm that discussions are enabled on your workspace.

2.  Go to **Manage** ![Screenshot 2025-12-23 130522.png](/img/d360/Screenshot%202025-12-23%20130522.png) **\> Workspace \> Settings \> General** and disable **Restrict access inside any Iframe**.

3.  Go to **Manage** ![Screenshot 2025-12-23 130522.png](/img/d360/Screenshot%202025-12-23%20130522.png) **\> Workspace \> Settings \> Conference call** and enable **Persistent Chat**.

4.  You can also set a name for the discussion. By default, discussions are named as `[current-date] Conference Call Chat History`. For more information about the settings, refer to the [Conference Call Admin Guide](/docs/conference-call-admin-guide).

### Access the call discussions {#access-the-call-discussions}

When a call is [initiated](/docs/pexip-app#initiate-calls-using-the-pexip-app) in a room, a call message block is sent to the room, containing a **Join** button and a ![](/img/d360/image%2854%29.png)discussion icon. Simultaneously, Rocket.Chat generates a dedicated discussion for that call. The discussions are not displayed automatically. To access the discussion, users can click the **discussion icon** ![](/img/d360/image%2854%29.png)displayed on the call message block, as shown in the following screenshot:

![](/img/d360/image-1736319555999.png)

The discussions are also displayed in the sidebar when a user sends a message to the discussion.

These discussions won’t appear in the room’s discussion list. However, you can still access them through the **Call History**:

1.  In a room, click the kebab menu in the menu bar and select **Calls**.

2.  This will display a history of all calls in the room.

3.  Click the **discussion icon** for the call you want to access, as shown in the following screenshot:

![](/img/d360/Screenshot%202025-01-08%20124440.png)

To access the discussion from the call on Pexip:

1.  Click the **Rocket.Chat** icon from the Pexip toolbar on the left of the window.

2.  The linked discussion will open in an embedded window. If this is your first time using the feature, you’ll be prompted to log in.

3.  You can view any previous messages in the discussion and continue exchanging messages with other participants during the call. These messages will remain accessible on your workspace even after the call ends.

:::note

Users do not need to be present in the call to participate in the discussion room as long as they have access to it within the workspace.

:::
