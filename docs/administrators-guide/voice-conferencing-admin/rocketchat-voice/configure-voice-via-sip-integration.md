---
title: "Configure Rocket.Chat Voice via SIP Integration"
description: "Enable and configure Rocket Chat Voice using SIP Integration for secure voice communication"
slug: /docs/configure-voice-via-sip-integration
sidebar_position: 3
custom_edit_url: null
---

# Configure Rocket.Chat Voice via SIP Integration
{{snippet.Premium}}

By default, Rocket.Chat Voice uses WebRTC for peer-to-peer calls between users within a workspace. While this is effective for internal calls, it does not support calls to or from the Public Switched Telephone Network (PSTN).

The SIP integration routes all Rocket.Chat voice calls through a controlled SIP-based telephony infrastructure, enabling:

- **PSTN connectivity**: Placing and receiving calls from traditional external phone numbers.

- **Centralized control and compliance**: Routing calls through a single system for logging, recording, and regulatory compliance.

- **PBX integration**: Connecting to existing Private Branch Exchange (PBX) or Voice over IP (VoIP) systems.

This guide explains the architecture and required workspace setup for configuring Rocket.Chat Voice via SIP.

## Core components of Rocket.Chat Voice SIP integration {#core-components-of-rocketchat-voice-sip-integration}

At its core, the SIP integration bridges the WebRTC protocol (used by Rocket.Chat clients) with the standard SIP protocol (used by SIP providers and the PSTN). This process is facilitated by three primary components: **Drachtio**, **a SIP provider**, and optional **ICE servers**.

### 1. Drachtio {#1-drachtio}

Drachtio is the signaling translator between the Rocket.Chat server and your SIP provider. It converts Rocket.Chat’s internal call signaling into standard SIP messages and translates SIP responses back into Rocket.Chat’s internal protocol.

:::note

Once your Drachtio server is operational, configure a dedicated password for it. This password is required for the Rocket.Chat server to authenticate its connection to the Drachtio signaling gateway.

:::

### 2. SIP provider {#2-sip-provider}

The SIP provider handles SIP registration, routes calls, manages Real-time Transport Protocol (RTP) media, and connects to external networks like the PSTN. It decides the destination of a call—another Rocket.Chat user, an internal extension, or the PSTN.

:::note

Rocket.Chat has verified [FreeSWITCH](https://signalwire.com/freeswitch) as a compatible SIP provider. However, any WebRTC-compatible SIP provider that supports SRTP and ICE may also work.

:::

### 3. ICE server (optional) {#3-ice-server-optional}

ICE servers are highly recommended to establish reliable audio connections, especially for participants behind firewalls or Network Address Translators (NATs). ICE includes two key servers:

1.  **STUN (Session Traversal Utilities for NAT):** Helps a client discover its own public IP address and port when behind a NAT, allowing it to attempt a direct, low-latency connection to another peer.

2.  **TURN (Traversal Using Relays around NAT):** When a direct P2P connection is impossible (e.g., due to restrictive firewalls), the TURN server acts as an **audio relay**, routing the entire media stream to guarantee the call connects.

If no ICE servers are configured, calls will still work only if clients or the SIP provider can directly reach one another, for example, in simple local networks. In most real-world deployments, using an ICE server is necessary to maintain reliable connectivity.

:::note

By default, STUN is enabled using the public service provided by Google. For better control and reliability, configure your own STUN servers in **ICE servers** and your TURN servers in **TURN servers**. For details, see [Configure SIP settings](#configure-sip-settings).

:::

## How calls work through SIP integration {#how-calls-work-through-sip-integration}

When a user makes or receives a call through the SIP integration, Rocket.Chat coordinates several components to connect the client with the external telephony network.

#### Outbound call flow (Rocket.Chat → SIP/PSTN) {#outbound-call-flow-rocketchat-→-sippstn}

This sequence details a user initiating a call from the Rocket.Chat client to an external destination.

1.  When a user starts a call from the Rocket.Chat client, the Rocket.Chat server sends a signaling request to Drachtio through its internal socket connection.

2.  Drachtio translates Rocket.Chat’s internal signaling into standard SIP messages and forwards them to the configured SIP provider (for example, FreeSWITCH).

3.  The SIP provider determines how to route the call—either to another Rocket.Chat user, an internal PBX extension, or the Public Switched Telephone Network (PSTN).

4.  Once the call is accepted, the audio is exchanged through a direct UDP connection between the SIP provider and the user's browser (or its TURN server). With FreeSWITCH, one of the ports configured in the RTP range is used for this connection.

5.  The SIP provider exchanges RTP and SIP messages with Rocket.Chat, Drachtio, and any external PBX involved in the call.

#### Inbound call flow (SIP/PSTN → Rocket.Chat) {#inbound-call-flow-sippstn-→rocketchat}

This sequence details a user receiving a call initiated from the external telephony network.

1.  When an incoming call arrives from the SIP provider or the PSTN, Drachtio receives the SIP INVITE.

2.  Drachtio signals the Rocket.Chat server over its socket connection. Each Rocket.Chat instance maintains its own persistent connection to the Drachtio service, which distributes signaling messages to ensure consistent and reliable call handling.

3.  Rocket.Chat identifies the target user and notifies the recipient in the workspace to accept or decline the call.

4.  Once the user accepts, Rocket.Chat completes the signaling exchange through Drachtio.

5.  The SIP provider establishes an RTP session with the user’s browser to begin exchanging audio.

## Prerequisites {#prerequisites}

Before you begin the setup, verify that you have the following:

1.  An **active** [**premium plan**](/docs/our-plans) and the **Rocket.Chat Voice add-on** on your workspace. If you don’t have these, contact the [Sales team](https://www.rocket.chat/sales-contact).

2.  An active **Drachtio server** running on an IP address accessible only to Rocket.Chat and the SIP provider. Avoid exposing it to the public internet to prevent spam.

3.  A **SIP provider** deployed and configured to accept traffic from Drachtio.

4.  **ICE server** setup (optional).

:::note

To simplify the process of setting up the necessary dependencies, Rocket.Chat has a preconfigured Docker setup that bundles FreeSWITCH and Drachtio.

:::

## Configure SIP settings {#configure-sip-settings}

Once the prerequisites are ready, proceed to configure the SIP integration settings within your workspace.

### Step 1: Enable team voice calls {#step-1-enable-team-voice-calls}

1.  Go to **Manage** → **Workspace** → **Settings** → **Team voice calls (VoIP)**.

### Step 2: Configure WebRTC (ICE) {#step-2-configure-webrtc-ice}

Go to **WebRTC settings** and update the following fields to ensure call connectivity across firewalls:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="579"><p>Field</p></th>
<th data-colwidth="579"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="579"><p><strong>Screen sharing</strong></p></td>
<td data-colwidth="579"><p>Enable users to share their screen during voice calls. For details, see <a href="/rocketchat-docs-docusaurus/docs/team-voice-calls-user-guide#screen-sharing">Rocket.Chat Voice User Guide</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="579"><p><strong>Mobile ringing</strong> <img src="/rocketchat-docs-docusaurus/img/d360/Beta.svg" alt="Beta" /></p></td>
<td data-colwidth="579"><p>Allow users to make and receive voice calls using the mobile app. For details, see <a href="/rocketchat-docs-docusaurus/docs/team-voice-calls-user-guide#configure-voice-calls-on-mobile">Rocket.Chat Voice User Guide</a>.</p>
<p>This feature is experimental and may not yet be fully supported by the mobile app. When enabled, it sends additional push notifications to users.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="579"><p><strong>ICE servers</strong></p></td>
<td data-colwidth="579"><p>Enter a comma-separated list of your STUN and/or TURN servers used to gather network address candidates for Voice calls. Only one working address is needed for a call, but all configured servers are contacted before the call starts.</p>
<ul>
<li><p><strong>Format</strong>: <code>[username:password@]stun:host:port</code> or <code>[username:password@]turn:host:port</code>.</p></li>
<li><p>Usernames and passwords may be HTML-encoded.</p></li>
</ul>
<p>By default, STUN is enabled using the public service provided by Google.</p>
<p>This setting is readable by anyone who can reach your workspace. Enter TURN servers that need credentials in <strong>TURN servers</strong> instead.</p></td>
</tr>
<tr class="even">
<td data-colwidth="579"><p><strong>ICE gathering timeout</strong></p></td>
<td data-colwidth="579"><p>Specify how long (in milliseconds) the system should wait for ICE candidate gathering to complete before starting a call.</p>
<p>A longer timeout ensures TURN servers have time to respond, but may delay call setup. For local or STUN-only setups, a shorter timeout may reduce call startup delays.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="579"><p><strong>TURN servers</strong></p></td>
<td data-colwidth="579"><p>Enter a JSON list of TURN servers and their credentials. Unlike <strong>ICE servers</strong>, this setting isn't public. For the format and details, see <a href="/rocketchat-docs-docusaurus/docs/configure-voice-via-standard-webrtc#configure-private-turn-servers">Configure Rocket.Chat Voice via Standard WebRTC</a>.</p></td>
</tr>
</tbody>
</table>

### Step 3: Configure SIP integration {#step-3-configure-sip-integration}

1.  Go to **SIP integration** settings and update the following fields to configure your Drachtio and SIP provider connection:

    <table data-bordercollapse="collapse" data-borderstyle="solid" width="898">
    <colgroup>
    <col style="width: 50%" />
    <col style="width: 50%" />
    </colgroup>
    <tbody>
    <tr class="header">
    <th data-colwidth="241"><p>Field</p></th>
    <th data-colwidth="657"><p>Description</p></th>
    </tr>
    &#10;<tr class="odd">
    <td data-colwidth="241"><p><strong>SIP integration enabled</strong></p></td>
    <td data-colwidth="657"><p>Turn on to enable all related configuration fields and route external calls through the provider.</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="241"><p><strong>Route internal calls through the SIP integration</strong></p></td>
    <td data-colwidth="657"><p>When enabled, intra-workspace calls between Rocket.Chat users also pass through the SIP provider. It is useful for call recording or unified routing policies.</p>
    <p>Routing internal calls through SIP is in beta and isn't recommended for production use.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="241"><p><strong>Match callers by normalized phone number</strong></p></td>
    <td data-colwidth="657"><p>From Rocket.Chat 9.1, when enabled, Rocket.Chat converts an incoming caller's number to E.164, the international standard format, before looking it up in the called user's contacts. This matches a caller even when the number is saved in a different format, for example, a call from +49301234567 matches a contact saved as +49 30 1234567. A number that arrives without a country code is matched exactly as received. Turn it off to match the number exactly as the phone system sends it. Enabled by default.</p>
    <p>When a number matches, the call widget and call history show the contact's name. For details, see <a href="/rocketchat-docs-docusaurus/docs/team-voice-calls-user-guide#see-contact-names-for-external-calls">Rocket.Chat Voice User Guide</a>.</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="241"><p><strong>Drachtio host</strong></p></td>
    <td data-colwidth="657"><p>The hostname or IP address where your Drachtio signaling gateway is running. Rocket.Chat connects here to send call signaling.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="241"><p><strong>Drachtio port</strong></p></td>
    <td data-colwidth="657"><p>The port on which Drachtio listens for socket signaling traffic (typically 9022 or as configured).</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="241"><p><strong>Drachtio password</strong></p></td>
    <td data-colwidth="657"><p>The authentication password Rocket.Chat uses to communicate securely with Drachtio.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="241"><p><strong>SIP server host</strong></p></td>
    <td data-colwidth="657"><p>The hostname or IP address of your SIP provider. This defines where Drachtio forwards SIP requests.</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="241"><p><strong>SIP server port</strong></p></td>
    <td data-colwidth="657"><p>The SIP port configured on your SIP server for Rocket.Chat incoming signaling (commonly 5060 for UDP/TCP or 5061 for TLS).</p></td>
    </tr>
    </tbody>
    </table>

2.  After completing the configuration, click **Save changes**.

:::warning

Every SIP environment is unique, and network architecture plays a key role in achieving stable and compliant voice call integration. To ensure a successful deployment, contact the [Sales team](https://www.rocket.chat/sales-contact) for guidance with your SIP integration setup.

:::

### Step 4: Assign extensions to users {#step-4-assign-extensions-to-users}

After successfully connecting your SIP server, the next step is to assign extensions to the users who'll be making and receiving voice calls in your workspace. Each extension is a unique identifier on your SIP server that allows a user to place and receive voice calls.

To assign an extension to a user:

1.  Go to **Manage** → **Workspace** → **Users**.

2.  Click the name of the user you want to assign an extension to.

3.  On the user's info page, click **Edit**.

4.  Enter the extension number in the **Voice call extension** field.

5.  Click **Save**.

:::note

- If you're using LDAP, you can automatically assign user extensions by mapping the [**Extension field**](/docs/ldap-data-sync-settings#mapping) setting. If this attribute isn't configured in your LDAP mapping, you must assign extensions manually.

- The **Voice call extension** field is only visible when SIP integration has been enabled in the workspace.

:::

## Next steps {#next-steps}

- For answers to common questions about Rocket.Chat Voice, see [Rocket.Chat Voice FAQ](https://docs.rocket.chat/docs/rocketchat-voice-faq).

- If you haven't set up calling permissions yet, see [Set up Rocket.Chat Voice Permissions](/docs/set-up-voice-permissions).

- To learn how end users make and receive calls, see [Rocket.Chat Voice User Guide](/docs/team-voice-calls-user-guide).
