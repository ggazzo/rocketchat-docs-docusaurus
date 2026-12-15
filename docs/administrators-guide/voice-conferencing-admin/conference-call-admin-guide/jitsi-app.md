---
title: "Jitsi App"
description: "Set up the Jitsi app in Rocket Chat. Enable secure video meetings and reliable communications."
slug: /docs/jitsi-app
sidebar_position: 2
custom_edit_url: null
---

# Jitsi App
[Jitsi](https://jitsi.github.io/handbook/docs/architecture/) is a collection of open-source projects for voice, video conferencing, and instant messaging. Jitsi provides users with secure, scalable, and easy-to-use video conferencing platforms with state-of-the-art video quality and features. The [Jitsi Meet project](https://jitsi.org/Projects/JitsiMeet) is a bandwidth-efficient WebRTC-compatible SFU (server-based) solution from our FOSS partner, [Jitsi](https://jitsi.org/).

**Jitsi Meet** is a fully encrypted, open-source video conferencing solution that enables users to share screens and collaboratively edit documents together while video conferencing. It is browser-ready and doesn’t require a client to install the application, as you can invite users via a custom URL.

**Key features of the Rocket.Chat - Jitsi integration**

- Directly initiate calls from DMs, channels, teams, and discussions.

- Identify the moderator of the call automatically.

- Check user names and avatars before initiating a call

Here are a few additional features for our [premium plans](/docs/our-plans):

- Record and list call details to check users who joined the call.

- Ring users before initiating a call to provide a visual and audio indicator for them.

- A record of the call history.

## Download the Jitsi app {#download-the-jitsi-app}

:::note

This app can also work in a fully air-gapped environment. Follow the [Air-gapped App installation guide](/docs/air-gapped-workspace-configuration#install-apps-in-an-airgapped-workspace) and continue with the configuration instructions below.

:::

A [Jitsi server](https://jitsi.github.io/handbook/docs/devops-guide/) is required for this integration.

To download the **Jitsi** app on your workspace, follow these steps:

1.  Click the **Marketplace** icon ![Screenshot 2025-12-23 130453.png](/img/d360/Screenshot%202025-12-23%20130453%281%29.png) from the menu bar at the top.

2.  Click **Explore**.

3.  Search for the **Jitsi** app.

4.  Click **Install**. Accept the terms and conditions and the required permissions.

## Set up the Jitsi app {#set-up-the-jitsi-app}

To set up the **Jitsi** app on your workspace, follow these steps:

1.  Confirm that the app is enabled.

2.  Go to the **Settings** tab and update the following fields:

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="737"><p>Field</p></th>
<th data-colwidth="737"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="737"><p><strong>Domain</strong></p></td>
<td data-colwidth="737"><p>Your Jitsi server domain. For example, <code>jitsi.test.rocket.chat</code>.</p>
<p>Rocket.Chat desktop app requires Jitsi version 2.0.10073 or higher to support calling functionality.</p></td>
</tr>
<tr class="even">
<td data-colwidth="737"><p><strong>Title prefix</strong></p></td>
<td data-colwidth="737"><p>Text that is added before the title when identifying a conference call URL.</p>
<p>For example, <code>https://jitsi.test.rocket.chat/RocketChat663b75818a8cfe91babdc15e</code>. Here <code>RocketChat</code> is the prefix. This is displayed in the URL and the call name when you join the call.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="737"><p><strong>Title suffix</strong></p></td>
<td data-colwidth="737"><p>Text that is added after the title when identifying a conference call.</p></td>
</tr>
<tr class="even">
<td data-colwidth="737"><p><strong>Use SSL</strong></p></td>
<td data-colwidth="737"><p>Determines if the call URL uses <code>https</code> or <code>http</code>. Enable this option to use <code>https</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="737"><p><strong>Chrome Extension Id</strong></p></td>
<td data-colwidth="737"><p>Enter the ID of an extension from Chrome's extension list. If the specified extension is installed on your browser, it is used to render the call instead of Jitsi's standard web interface.</p></td>
</tr>
<tr class="even">
<td data-colwidth="737"><p><strong>Use Authentication Token</strong></p></td>
<td data-colwidth="737"><p>When enabled, Rocket.Chat will generate a JWT token.</p>
<p>You may configure Jitsi to require user authentication before allowing access to the calls. This authentication token is generated based on the rest of the parameters in this section, and the values for them must match the parameters configured in Jitsi.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="737"><p><strong>Application ID (iss)</strong></p></td>
<td data-colwidth="737"><p>The app ID to use when generating authentication tokens.</p></td>
</tr>
<tr class="even">
<td data-colwidth="737"><p><strong>Application Secret</strong></p></td>
<td data-colwidth="737"><p>The app secret to use when generating authentication tokens.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="737"><p><strong>Use JaaS (8x8)</strong></p></td>
<td data-colwidth="737"><p>The provided URL is obtained from a JaaS provider like <a href="https://www.8x8.com/products/apis/video">8x8</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="737"><p><strong>The private key you downloaded in BASE64 encoded format</strong></p></td>
<td data-colwidth="737"><p>Must be in base64 format to preserve the format, use <code>base64 -i ".pk file"</code> to get the base64 string.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="737"><p><strong>8x8 API key id</strong></p></td>
<td data-colwidth="737"><p>The API key ID you get from 8x8.</p></td>
</tr>
<tr class="even">
<td data-colwidth="737"><p><strong>Limit token to Jitsi Room</strong></p></td>
<td data-colwidth="737"><p>If enabled, generated tokens will grant access only to the intended Jitsi room.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="737"><p><strong>Token Auditor</strong></p></td>
<td data-colwidth="737"><p>The auditor's name to use when generating authentication tokens.</p></td>
</tr>
<tr class="even">
<td data-colwidth="737"><p><strong>Token Expiration</strong></p></td>
<td data-colwidth="737"><p>The expiring time of the authentication tokens.</p></td>
</tr>
</tbody>
</table>

1.  Click **Save changes**.

## Configure conference calls using the Jitsi app {#configure-conference-calls-using-the-jitsi-app}

To configure the **Jitsi** video conference on your workspace, follow these steps:

1.  Go to **Manage** ![Screenshot 2025-12-23 130522.png](/img/d360/Screenshot%202025-12-23%20130522.png) \> **Workspace** \> **Settings** \> **Conference Call**.

2.  Select Jitsi as the **Default Provider**.

3.  You can enable or disable the call option in DMs, public channels, private channels, and teams according to your needs.

4.  Click **Save changes**.

## Initiate calls using the Jitsi app {#initiate-calls-using-the-jitsi-app}

After successfully installing and configuring the Jitsi app, you can initiate a secure Jitsi call inside any Rocket.Chat room by using the slash command `/jitsi` or selecting the video call icon ![](/img/d360/Screenshot%202025-04-29%20113554%281%29.png) from the room header.

:::note

If you have configured more than one conference call provider, for example, **Jitsi** and **Google Meet**:

- Using the `/jitsi` slash command initiates a conference call using the **Jitsi** app, regardless of the default provider.

- Clicking the call button from the room header initiates a conference call using the default provider that you have selected in the [settings](/docs/conference-call-admin-guide).

:::

Follow [Conference Call User's Guide](/docs/conference-call-users-guide) to start using it.

:::warning

When using mobile apps to join a public server, Jitsi may redirect users to a browser to [complete authentication](https://jitsi.org/blog/authentication-on-meet-jit-si/) before joining calls. Users can choose to stay on the call screen within the app while waiting for another participant to log in, then they can continue the call via their mobile app. However, if you're using a private Jitsi server, there's no need for anyone to sign in.

:::
