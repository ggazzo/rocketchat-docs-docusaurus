---
title: "Native Video (LiveKit)"
slug: /docs/livekit
sidebar_position: 5
custom_edit_url: null
---

# Native Video (LiveKit)
{{snippet.Premium}}{{snippet.Alpha}}

:::note

Available from Rocket.Chat 9.0.0 .

:::

LiveKit is a built-in conference call provider that runs directly in the Rocket.Chat call window. Unlike external conference call providers, it doesn't require users to open a separate website or install an additional app. To enable LiveKit, connect a LiveKit server to your workspace, configure its connection details, and select it as the default conference call provider.

## Prerequisites {#prerequisites}

Before you begin, make sure you have:

- Rocket.Chat 9.0.0 or later

- A premium plan and an active LiveKit add-on. LiveKit is available on [Commercial, Government, and Defense plans](/docs/our-plans). [Contact the Sales team](https://www.rocket.chat/sales-contact) if you don’t have one.

- A LiveKit server that your users' browsers and apps can reach, either self-hosted or LiveKit Cloud. See the [official documentation](https://docs.livekit.io/transport/self-hosting/) for more details on setup.

- Your LiveKit server credentials including its WebSocket URL, API key, and API secret.

## Configure LiveKit {#configure-livekit}

1.  Navigate to **Manage** → **Workspace** → **Settings** → **Conference Call → LiveKit**.

2.  Toggle on **LiveKit Enabled.**

3.  Fill in the LiveKit settings:

    |                                   |                                                                                        |
    |-----------------------------------|----------------------------------------------------------------------------------------|
    | Settings                          | Description                                                                            |
    | **LiveKit URL**                   | The WebSocket address of your LiveKit server, for example `wss://livekit.example.com`. |
    | **API Key**                       | The API key of your LiveKit server.                                                    |
    | **API Secret**                    | The secret paired with the API key.                                                    |
    | **Access token lifetime (hours)** | The maximum validity period of a participant's access token, in hours.                 |

4.  Navigate back to **Manage** → **Workspace** → **Settings** → **Conference Call.**

5.  Toggle on **Enable call window**.

6.  In **Default provider**, select **LiveKit**. The **LiveKit** option appears in the list once **Enable call window** and **LiveKit Enabled** are on.

7.  Click **Save changes**.

## Initiate calls using LiveKit {#initiate-calls-using-livekit}

Once LiveKit is configured correctly, you can start conference calls immediately.

1.  In any room, click the video call icon ![](/img/d360/Screenshot%202025-04-29%20113554%282%29.png) from the room menu bar. The call opens in a new tab.

2.  Adjust your microphone, speaker, and camera settings. From Rocket.Chat 9.1.0, you can also adjust your microphone noise cancellation settings.

3.  For direct messages, you can select **Ring people** before starting the call to notify the user. For other rooms, update the **Call name** and click **Start Call.**

## Call controls {#what-livekit-adds-to-calls}

The following table describes several controls that help you manage the call effectively.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="732">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="366"><p><strong>Control</strong></p></th>
<th data-colwidth="366"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="366"><p><strong>Mute/Unmute</strong></p></td>
<td data-colwidth="366"><p>Turn your microphone on or off and select your audio devices. Open the menu to update your microphone, speaker, and noise cancellation settings.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p><strong>Video</strong></p></td>
<td data-colwidth="366"><p>Toggles your video on or off. Open the menu to select your camera and video resolution.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="366"><p><strong>Share screen</strong></p></td>
<td data-colwidth="366"><p>Share your screen or a specific application window with other participants.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p><strong>Raise hand</strong></p></td>
<td data-colwidth="366"><p>Raise or lower your hand to indicate that you want to speak. Raised hands appear in a queue so participants can see who wants to speak next.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="366"><p><strong>React</strong></p></td>
<td data-colwidth="366"><p>Send an emoji reaction during the call.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p><strong>Layout and Connection info</strong></p></td>
<td data-colwidth="366"><p>Click the kebab menu to access the layout selection and connection info:</p>
<ul>
<li><p>Switch between Grid, Spotlight, and Sidebar layouts to change how participants and shared screens appear.</p></li>
<li><p>View call connection and performance statistics, including bandwidth, latency, and video resolution.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="366"><p><strong>Participants</strong></p></td>
<td data-colwidth="366"><p>View the people currently in the call and see who is participating.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p><strong>Chat</strong></p></td>
<td data-colwidth="366"><p>Send messages to other participants during the call. Messages are also posted in the call's thread in the corresponding workspace room, so participants can access the conversation outside the call.</p></td>
</tr>
</tbody>
</table>

## FAQs {#faqs}

<details>
<summary>Do I have to host my own LiveKit server?</summary>

No. You can either self-host your LiveKit server alongside your workspace or use [LiveKit Cloud](https://docs.livekit.io/intro/cloud/). Either way, you have to provide your workspace with the server's WebSocket URL, API key, and API secret.

</details>

<details>
<summary>Why doesn't LiveKit appear in the Default provider list?</summary>

The **LiveKit** option appears in **Default provider** only after you turn on **Enable call window** and **LiveKit Enabled**. To make it available, follow these steps.

1.  Go to **Manage → Workspace → Settings → Conference Call**.

2.  Turn on **Enable call window** and **LiveKit Enabled**.

3.  In **Default provider**, select **livekit**.

4.  Click **Save changes**.

</details>

<details>
<summary>Can I have LiveKit alongside other conference call providers?</summary>

Yes. You can keep apps such as Jitsi or Pexip installed. New calls only use the provider selected in Default provider.

</details>

<details>
<summary>Are native video calls and screen sharing peer-to-peer, like Rocket.Chat Voice calls?</summary>

No. The two features send media in different ways.

Rocket.Chat Voice sends audio directly between users over a peer-to-peer WebRTC connection. The audio goes through another server only when a TURN server has to relay the call because a direct connection isn't possible, or when SIP integration routes the call through your SIP provider.

Native video calls always go through your LiveKit server, which works as a Selective Forwarding Unit (SFU). Each participant sends their audio, video, and screen share to the server once. The server then forwards those streams to everyone else in the call.

</details>

<details>
<summary>How many participants can native video handle at the same time?</summary>

In our tests, about 200 participants used native video at the same time with no drop in call quality. Capacity depends on your LiveKit server's CPU and bandwidth.

</details>

<details>
<summary>What hardware do I need for native video and screen sharing?</summary>

While we are yet to publish the official sizing guide, you can use the following guidance to plan your setup.

- Call media doesn't pass through your Rocket.Chat server. A single call with about 10 participants adds no significant CPU or RAM load to a standard deployment.

- Your LiveKit server's capacity depends on its CPU and bandwidth. In a 10-person call with every camera on, the server receives 10 video tracks and 10 audio tracks, one of each per participant. Each participant receives the tracks of the other 9, so the server forwards up to 90 video and 90 audio tracks (10 × 9). A screen share adds one more incoming track, which the server forwards to the other 9 participants.

- Bandwidth is usually the main limit. LiveKit recommends 10 Gbps networking for production. On cloud providers, use compute-optimized instance types.

</details>

<details>
<summary>Which ports must be open on a self-hosted LiveKit server?</summary>

Open the following ports on your firewall so that browsers and apps can reach your LiveKit server.

|             |          |                                     |
|-------------|----------|-------------------------------------|
| Port        | Protocol | Used for                            |
| 443         | TCP      | HTTPS and TURN over TLS             |
| 80          | TCP      | Issuing the TLS certificate         |
| 7881        | TCP      | WebRTC over TCP when UDP is blocked |
| 3478        | UDP      | TURN over UDP                       |
| 50000-60000 | UDP      | WebRTC media                        |

:::warning

Your LiveKit domain needs an SSL certificate from a trusted certificate authority. Self-signed certificates don't work.

:::

</details>

<details>
<summary>Can I use native video in the mobile app?</summary>

Yes, you can. In the Rocket.Chat mobile app version 4.78.0 and later, native video calls open inside the app instead of in a browser. Your workspace must use HTTPS. Screen sharing isn't available in the mobile app.  
For details on how to start and join calls on mobile, see the [Conference Call User's Guide](/docs/conference-call-users-guide).

</details>

## Related topics {#related-topics}

- [Conference Call Admin Guide](/docs/conference-call-admin-guide): Configure where calls are available, persistent chat, and the call window.

- [Conference Call User's Guide](/docs/conference-call-users-guide): Start, join, and manage conference calls.

- [LiveKit documentation](https://docs.livekit.io): Deploy and run a LiveKit server.
