---
title: "Set up Rocket.Chat Voice Permissions"
description: "Learn how to configure Rocket.Chat Voice permissions to enable secure voice communication"
slug: /docs/set-up-voice-permissions
sidebar_position: 1
custom_edit_url: null
---

# Set up Rocket.Chat Voice Permissions
{{snippet.Premium}}

To let users make voice calls, assign calling permissions to their roles. These permissions apply to both [standard WebRTC](/docs/configure-voice-via-standard-webrtc) and [SIP integration](/docs/configure-voice-via-sip-integration) setups. Follow these steps to configure the role permissions that allow users to start making voice calls from your workspace:

1.  Go to **Manage** → **Workspace** → **Permissions**.

2.  Locate the roles for the users you want to grant calling access to (for example, `user` or a custom role).

3.  Enable the following permissions as needed:

    <table data-bordercollapse="collapse" data-borderstyle="solid" width="888">
    <colgroup>
    <col style="width: 50%" />
    <col style="width: 50%" />
    </colgroup>
    <tbody>
    <tr class="header">
    <th data-colwidth="295"><p>Permission</p></th>
    <th data-colwidth="593"><p>Description</p></th>
    </tr>
    &#10;<tr class="odd">
    <td data-colwidth="295"><p>Allow internal voice calls</p></td>
    <td data-colwidth="593"><p>Essential for <a href="/rocketchat-docs-docusaurus/docs/configure-voice-via-standard-webrtc">standard WebRTC calls</a> and allows workspace members to make voice calls to one another.</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="295"><p>Allow external voice calls</p></td>
    <td data-colwidth="593"><p>Allows users to place and receive calls through the SIP provider, including PSTN calls. This works only when <a href="/rocketchat-docs-docusaurus/docs/configure-voice-via-sip-integration">SIP integration</a> is fully configured.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="295"><p>Share screen in voice calls</p></td>
    <td data-colwidth="593"><p>Allows users to share their screen during a voice call. Users without this permission can still see screens shared by other participants. The <code>admin</code> and <code>user</code> roles have this permission by default. You can't select it for the <code>guest</code> role. The permission ID is <code>allow-screen-share-voice-calls</code>.</p>
    <p>This permission applies only when <strong>Screen sharing</strong> is turned on in the <a href="/rocketchat-docs-docusaurus/docs/configure-voice-via-standard-webrtc#configure-webrtc-settings">WebRTC settings</a>. If <strong>Screen sharing</strong> is off, no one can share their screen in voice calls, whatever their permissions.</p></td>
    </tr>
    </tbody>
    </table>

Once the necessary permissions have been set up, end users can make and receive voice calls in Rocket.Chat. For details, see [Rocket.Chat Voice User Guide](/docs/team-voice-calls-user-guide).

## Next steps {#next-steps}

To configure voice calling with the built-in WebRTC engine, see [Configure Rocket.Chat Voice via Standard WebRTC](/docs/configure-voice-via-standard-webrtc).
