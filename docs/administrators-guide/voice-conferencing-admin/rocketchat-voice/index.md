---
title: "Rocket.Chat Voice"
slug: /docs/rocketchat-voice
custom_edit_url: null
---

# Rocket.Chat Voice
{{snippet.Premium}}

**Rocket.Chat Voice** enables real-time voice communication directly within your Rocket.Chat workspace. This removes the need to switch between apps or depend on external phone systems. Built on **WebRTC**, it supports in-app voice calls between workspace users. You can also extend functionality with **SIP integration** to connect with external phone networks and traditional VoIP systems.

------------------------------------------------------------------------

## Key features {#key-features}

Rocket.Chat Voice provides core calling functionality within your workspace. Key features include:

- **Intra-workspace calling**  
  Make and receive voice calls between users in your workspace using WebRTC.

- **Call controls**  
  Use essential call functions such as transfer, hold, mute, and unmute.

- **External calling** *(with SIP integration)*  
  Place and receive calls to and from external phone numbers through a configured SIP provider.

- **PBX features** *(with SIP integration)*  
  Enable advanced telephony features like user extensions and call routing through SIP-based PBX systems.

- **Screen sharing** ![Beta](/img/d360/Beta.svg)

  Share your screen during a voice call.

- **Mobile support** ![Beta](/img/d360/Beta.svg)

  Make and receive voice calls on the go directly from your mobile device.

------------------------------------------------------------------------

## Setup options {#setup-options}

Rocket.Chat offers two integration paths for enabling voice calling, allowing administrators to choose based on organizational infrastructure and compliance needs.

### 1. Standard WebRTC integration {#1-standard-webrtc-integration}

This method offers the fastest way to enable voice calls. It uses the built-in WebRTC engine and requires minimal configuration. An **ICE server** is needed to facilitate peer-to-peer call negotiation.

- **Best for**: Organizations seeking a lightweight, low-maintenance voice solution.

- For instructions, see [Configure Rocket.Chat Voice via Standard WebRTC](/docs/configure-voice-via-standard-webrtc).

### 2. SIP integration {#2-sip-integration}

Designed for enterprises with existing telephony infrastructure or stringent compliance requirements, this method routes voice calls through a WebRTC-compatible **SIP provider** using a **Drachtio signaling gateway**.

- **Best for**: Organizations requiring full control over call routing, compliance, and archiving.

- For instructions, see [Configure Rocket.Chat Voice via SIP Integration](/docs/configure-voice-via-sip-integration).

------------------------------------------------------------------------

## FAQs {#faqs}

<details>
<summary>What plan do I need for Rocket.Chat Voice?</summary>

Rocket.Chat Voice requires an active [premium plan](/docs/our-plans). If you need to upgrade, [contact the Sales team](https://www.rocket.chat/sales-contact).

</details>

<details>
<summary>Which platforms support Rocket.Chat Voice?</summary>

Rocket.Chat Voice is available on the following platforms:

- Web

- Desktop app

- Mobile app (beta)

For mobile, the workspace administrator must [enable the **Mobile ringing** setting](/docs/team-voice-calls-user-guide#enable-mobile-ringing) before users can make or receive calls. Screen sharing isn't available in the mobile app. In mobile browsers, it depends on whether the browser supports screen capture.

</details>

<details>
<summary>Can I make calls to external phone numbers (PSTN) with Rocket.Chat Voice?</summary>

Yes, but only when SIP integration is configured. To place or receive calls from traditional phone numbers or external VoIP systems, you need SIP integration. For instructions, see [Configure Rocket.Chat Voice via SIP Integration](/docs/configure-voice-via-sip-integration).

</details>

<details>
<summary>How do I enable SIP integration for Rocket.Chat Voice?</summary>

SIP integration depends on your network architecture. For instructions, see [Configure Rocket.Chat Voice via SIP Integration](/docs/configure-voice-via-sip-integration). For guidance with your deployment, contact our [Sales team](https://www.rocket.chat/sales-contact).

</details>

<details>
<summary>Can I use LDAP to automatically assign voice call extensions to users?</summary>

If you are using LDAP, you can map the [**Extension field** setting](/docs/ldap-data-sync-settings#mapping) in your LDAP Data Sync configuration to automatically assign extensions to users from your directory. If this attribute is not configured in your LDAP mapping, extensions must be assigned manually. For details, see [Configure Rocket.Chat Voice via SIP Integration](/docs/configure-voice-via-sip-integration#step-4-assign-extensions-to-users).

</details>

<details>
<summary>Does screen sharing stop if a call is transferred?</summary>

Screen sharing stops automatically when a call is transferred. If you need to continue sharing your screen with the new recipient, you will need to restart screen sharing once the transferred call is connected on their end.

</details>

------------------------------------------------------------------------

## Next steps {#next-steps}

Depending on your role, choose the appropriate next step:

- **Workspace administrators**: Start with [Set up Rocket.Chat Voice Permissions](/docs/set-up-voice-permissions). Then follow [Configure Rocket.Chat Voice via Standard WebRTC](/docs/configure-voice-via-standard-webrtc) or [Configure Rocket.Chat Voice via SIP Integration](/docs/configure-voice-via-sip-integration) to configure voice calling in your workspace.

- **End users**: To learn how to make and receive calls and use other calling features, see [Rocket.Chat Voice User Guide](/docs/team-voice-calls-user-guide).

To set up video conferencing in your workspace, see [Conference Call Admin Guide](/docs/conference-call-admin-guide).
