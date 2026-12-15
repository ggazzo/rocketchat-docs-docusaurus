---
title: "Configure Mobile Settings and Push Notifications"
description: "Enable push notifications in Rocket Chat. Deliver real-time alerts, maintain secure messaging, and ensure reliable communication across mobile and desktop devices."
slug: /docs/push
sidebar_position: 5
custom_edit_url: null
---

# Configure Mobile Settings and Push Notifications
Administrators can control how the Rocket.Chat [mobile app](/docs/desktop-mobile-apps) behave on user devices and how push notifications reach those devices. This page covers both: the **Mobile** settings, which apply to the app itself, and the **Push** settings, which control whether, how, and what notifications are sent.

## Configure mobile settings {#configure-mobile-settings}

Mobile settings define what users can do in the mobile app and whether the app must be unlocked before use.

To configure mobile settings:

1.  Go to **Manage → Workspace → Settings → Mobile**.

2.  Update the settings below as required, then click **Save changes**.

    |                                 |                                                                                                                                                                                   |
    |---------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
    | Setting                         | Description                                                                                                                                                                       |
    | **Allow Save Media to Gallery** | Lets users save images, videos, and files from conversations to their device gallery.                                                                                             |
    | **Force screen lock**           | Requires users to unlock the app with a PIN or biometric authentication, such as fingerprint or Face ID.                                                                          |
    | **Force screen lock after**     | Available under **Screen Lock**. Sets how long, in seconds, after the user's latest session ends before the app asks them to unlock it again. The default is `1800` (30 minutes). |

Use **Force screen lock** together with a short **Force screen lock after** value when your organization's policies require stricter device-level security.

------------------------------------------------------------------------

## Choose a push delivery method {#choose-a-push-delivery-method}

Push notifications alert users to new messages when they aren't actively using the mobile app. Rocket.Chat can deliver them in two ways:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="377"><p>Method</p></th>
<th data-colwidth="377"><p>When to use it</p></th>
<th data-colwidth="377"><p>What you manage</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="377"><p><strong>Rocket.Chat push gateway</strong></p>
<p>(recommended)</p></td>
<td data-colwidth="377"><p>Your users use the official Rocket.Chat mobile apps from the App Store or Google Play.</p></td>
<td data-colwidth="377"><p>Nothing beyond enabling the gateway. Rocket.Chat holds the Apple (APN) and Google (FCM) credentials the official apps need.</p></td>
</tr>
<tr class="even">
<td data-colwidth="377"><p><strong>Your own credentials</strong></p></td>
<td data-colwidth="377"><p>You publish your own white-labeled version of the mobile app.</p></td>
<td data-colwidth="377"><p>Your own APN and FCM credentials, and your own build of the app. See the <a href="/rocketchat-docs-docusaurus/docs/mobile-app-white-labelling">Mobile App White Labeling guide</a>.</p></td>
</tr>
</tbody>
</table>

The official mobile apps only work with the Rocket.Chat gateway. If you disable the gateway and enter your own credentials, users must install your white-labeled app to receive notifications.

------------------------------------------------------------------------

## Enable push notifications {#enable-push-notifications}

### Before you begin {#before-you-begin}

To use the Rocket.Chat push gateway, your workspace must meet these requirements:

- The workspace is [registered](https://docs.rocket.chat/docs/setup-your-workspace#3-register-your-workspace) under **Setup Wizard → Organization Info → Register Server**. If it isn't registered, the gateway won't work even when **Enable Gateway** is on.

- You have accepted the [Cloud Service Privacy Terms Agreement](/docs/setup-wizard#cloud-info) under **Manage → Workspace → Settings → Setup Wizard → Cloud Info → Cloud Service Privacy Terms Agreement**.

- If your server is behind a firewall, it can reach `gateway.rocket.chat`. See [Firewall Configuration](/docs/firewall-configuration) for the full list of required URLs.

To enable push notifications:

1.  Go to **Manage → Workspace → Settings → Push**.

2.  Update the settings below as required, then click **Save changes**.

3.  Restart Rocket.Chat.

    1.  Changes to **Enable**, **Enable Gateway**, **Gateway**, and **Production** take effect only after a restart.

4.  Click **Send a test push to my user** to confirm notifications arrive. Before testing, log in to the mobile app with the same user and put the app in the background.

|                                 |                                                                                                                                                                                                                                                         |
|---------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Setting                         | Description                                                                                                                                                                                                                                             |
| **Enable**                      | Turns push notifications on or off for the workspace.                                                                                                                                                                                                   |
| **Enable Gateway**              | Sends notifications through the Rocket.Chat push gateway. Available only when **Enable** is on, the workspace is registered, and the Cloud Service Privacy Terms are accepted. Turn it off only if you use your own credentials (see the next section). |
| **Gateway**                     | The gateway address. The default is `https://gateway.rocket.chat`. To use more than one gateway, enter each on its own line.                                                                                                                            |
| **Production**                  | Available only when the gateway is turned off. When on, Rocket.Chat uses your production APN credentials. When off, it uses your APN dev credentials and Apple's sandbox environment, for testing development builds of your app.                       |
| **Send a test push to my user** | Sends a test notification to the mobile devices of the user you're logged in as. Available when **Enable** is on.                                                                                                                                       |

------------------------------------------------------------------------

## Use your own APN and FCM credentials {#use-your-own-apn-and-fcm-credentials}

When **Enable Gateway** is off, Rocket.Chat sends notifications directly to Apple (APN) and Google (FCM) using credentials you provide. Use this method only with a white-labeled mobile app built for your workspace.

In **Manage → Workspace → Settings → Push → Certificates and Keys**, fill in the credentials for the platforms you support:

|                  |                                                                                             |
|------------------|---------------------------------------------------------------------------------------------|
| Platform         | Settings                                                                                    |
| iOS, production  | **APN Passphrase**, **APN Key**, **APN Cert**                                               |
| iOS, development | **APN Dev Passphrase**, **APN Dev Key**, **APN Dev Cert** (used when **Production** is off) |
| Android          | **Google FCM API Credentials**                                                              |

For how to generate these credentials, see the [Configuring Push Notifications guide](/docs/configuring-push-notifications).

------------------------------------------------------------------------

## Control what notifications show {#control-what-notifications-show}

Privacy settings control how much of a message appears in a push notification and who can see its content on the way to the device. Find them under **Manage → Workspace → Settings → Push → Privacy**.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="566"><p>Setting</p></th>
<th data-colwidth="566"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="566"><p><strong>Show Channel/Group/Username in Notification</strong></p></td>
<td data-colwidth="566"><p>When on, the notification shows the room or sender name.</p></td>
</tr>
<tr class="even">
<td data-colwidth="566"><p><strong>Show Message in Notification</strong></p></td>
<td data-colwidth="566"><p>When on, the notification shows the message text. When off, users see a generic notification and must open the app to read the message.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="566"><p><strong>Hide message content from Apple and Google (and the Gateway, if enabled)</strong></p></td>
<td data-colwidth="566"><p>Premium plans only.</p>
<p>When on, Rocket.Chat sends the message ID and a generic "You have a new message" text instead of the message. See <a href="/rocketchat-docs-docusaurus/docs/push#whats-sent-when-message-content-is-hidden">What's sent when message content is hidden</a>.</p></td>
</tr>
</tbody>
</table>

For compliance-sensitive environments, such as those subject to HIPAA, turn on **Hide message content from Apple and Google** so message content stays on your server.

### What's sent when message content is hidden {#whats-sent-when-message-content-is-hidden}

When **Hide message content from Apple and Google** is on, each push notification sent to the gateway contains only the following data:

|                                          |                                                                                                                                             |
|------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------|
| Field                                    | What it contains                                                                                                                            |
| `text`                                   | The generic text "You have a new message", in the recipient's language. No title is sent.                                                   |
| `payload.host`                           | Your workspace URL.                                                                                                                         |
| `payload.messageId`                      | The ID of the new message.                                                                                                                  |
| `payload.notificationType`               | Always `message-id-only`.                                                                                                                   |
| `badge`                                  | The recipient's unread count, shown on the app icon.                                                                                        |
| `sound`                                  | Always `default`.                                                                                                                           |
| `notId`                                  | A number generated from the workspace ID and the room ID, used to group notifications by room on the device. The room ID itself isn't sent. |
| `userId`                                 | The recipient's Rocket.Chat user ID.                                                                                                        |
| `uniqueId`                               | Your workspace's unique ID.                                                                                                                 |
| `apn.category`, `gcm.style`, `gcm.image` | Notification display options, including the URL of your workspace icon.                                                                     |
| `topic`                                  | The bundle ID of the iOS app. iOS only.                                                                                                     |
| `token`                                  | The push token of the recipient's device.                                                                                                   |

The request also includes internal fields (`from`, `createdAt`, `createdBy`, `sent`, and `sending`) that contain no user or message data.

The notification doesn't include the message text, the room ID or name, the room type, the sender's username or name, the thread ID, or encrypted message content. The mobile app uses the message ID to fetch the message from your workspace before showing it. If the app can't reach your workspace, the notification shows "You have a new message".

------------------------------------------------------------------------

## Set default notification preferences {#set-default-notification-preferences}

The **Push Notifications Default Alert** setting decides which messages trigger a push for users who haven't chosen their own preference. Set it under **Manage → Workspace → Settings → Accounts →** [**Default User Preferences**](/docs/accounts#set-default-user-preferences).

Users can override this default in two places:

- [**Account preferences**](/docs/manage-your-account-settings#notifications)**:** applies to all their rooms.

- [**Room preferences**](/docs/room-options#manage-notification-preferences)**:** applies to a single room and takes priority over account preferences.

In large rooms, Rocket.Chat stops sending notifications for every message once the room exceeds **Max Room Members Before Disabling All Message Notifications** (default: 100). Users can still change their preference for that room to receive all notifications. Change the limit under **Manage → Workspace → Settings → General → Notifications**, or set it to `0` to disable it. See [Notifications settings](/docs/general#notifications-settings).

------------------------------------------------------------------------

## Monitor push notification usage {#monitor-push-notification-usage}

Push notifications sent through the Rocket.Chat gateway count toward your workspace's monthly limit. To check your usage:

1.  Log in to [Rocket.Chat Cloud portal.](https://cloud.rocket.chat/)

2.  Click **Workspaces** in the left menu and select your workspace.

3.  Under **Push Notifications (current month)**, see how many push notifications your workspace has used this month, followed by its limit.

4.  To see past usage, go to **Push Notifications Usage**, choose **Monthly** or **Daily**, and select a period.

To raise the limit, see Rocket.Chat [plans](/docs/our-plans).

------------------------------------------------------------------------

## When push notifications are sent {#when-push-notifications-are-sent}

Whether a user gets a push depends on server settings, notification preferences, mentions, and room membership, not on their status. When a push is due, Rocket.Chat queues it and decides when to send it based on the user's connection state:

|                                              |                       |
|----------------------------------------------|-----------------------|
| Connection state                             | When the push is sent |
| **Online** (active in a Rocket.Chat session) | After 120 seconds     |
| **Away** (connected but idle)                | Immediately           |
| **Offline** (no active session)              | Immediately           |

The 120-second delay gives online users time to read the message on the device they're already using. If they do, the push is never sent.

Rocket.Chat also manages the queue as follows:

- When a user reads messages, all of their queued notifications are cleared.

- When one of a user's notifications is sent, any other notifications waiting for that user are sent right away.

Self-managed workspaces can change these delays with the environment variables `NOTIFICATIONS_SCHEDULE_DELAY_ONLINE`, `NOTIFICATIONS_SCHEDULE_DELAY_AWAY`, and `NOTIFICATIONS_SCHEDULE_DELAY_OFFLINE`, in seconds. A negative value stops push notifications for users in that state.

------------------------------------------------------------------------

## Troubleshoot push notifications {#troubleshoot-push-notifications}

If users don't receive push notifications, first click **Send a test push to my user** under **Manage → Workspace → Settings → Push**. If the test fails, check that push is enabled, that you restarted Rocket.Chat after changing push settings, and that your server can reach the gateway.

If the test succeeds but a user still misses notifications, check whether one of these applies:

- The user's account or room preference for mobile notifications is set to **Nothing**, or the user has no preference and **Push Notifications Default Alert** is set to **Nothing**.

- The user turned off notifications for the room.

- The user has ignored the sender.

- The message mentions `@all` or `@here`, and the user muted group mentions for the room.

- The room has more members than **Max Room Members Before Disabling All Message Notifications**.

- The message is in a thread the user isn't following.

- The user read the message on another device within 120 seconds, so the queued push was cleared.

- The user isn't logged in to the mobile app on their device.

The user's status, including **Busy**, does not stop push notifications. It affects desktop notifications only.

------------------------------------------------------------------------

## FAQs {#faqs}

<details>
<summary>Why do I see the error "Server notifications are misconfigured!"?</summary>

This error appears when your server is not correctly configured to send push notifications. As a result, mobile push notifications may not be delivered.

In most cases, this can be resolved by verifying the following:

- **Rocket.Chat version:** Ensure your server is running **version 0.74.3 or later**.

- **Rocket.Chat Cloud registration:** Your server must be registered with Rocket.Chat Cloud to enable push notifications. To verify registration status, go to:  
  `https://<your-server>/admin/cloud`. If your server is not registered, complete the registration process on that page.

If the issue persists after confirming these steps, restart your server and re-test push notifications.

</details>

<details>
<summary>Why are my users not receiving push notifications?</summary>

If users are not receiving push notifications on mobile devices, verify the following configuration and conditions:

- **Push notifications are enabled:** Go to **Manage** → **Workspace** → **Settings** → **Push** and confirm that push notifications are enabled.

- **Server connectivity:** Ensure your server has outbound internet access and can reach `https://gateway.rocket.chat`.

- **Push notification quota:** Community workspaces are limited to **10,000 push notifications per month**. If the quota is exceeded, push notifications will not be delivered until the monthly limit resets.

- **User notification settings:** Confirm that users:

  - Have not disabled notifications in their account preferences

  - Have not muted the specific room

  - Have allowed notifications at the mobile OS level (iOS/Android settings)

If all of the above are correctly configured and the issue persists, restart the server and re-test. You can also review server logs for push-related errors.

</details>

<details>
<summary>Why does the Send a test push to my user button not work?</summary>

If the test push is not received, verify the following:

- You’re logged into the Rocket.Chat mobile app with the same account the test is being sent to.

- The mobile app is **minimized or closed**. Push notifications are not displayed while the app is open and active.

- Push notifications are enabled and properly configured under **Manage** → **Workspace** → **Settings** → **Push**.

</details>

<details>
<summary>Can I test push notifications for other users?</summary>

No. The **Send a test push to my user** button only works for the currently logged-in user. It cannot be used to send test push notifications on behalf of other users.

</details>

<details>
<summary>Can I use a custom push gateway instead of Rocket.Chat’s?</summary>

Yes. To use your own push gateway:

- Disable the **Enable gateway** toggle.

- Provide your own certificates and keys in the **Certificates and keys** section.

</details>

<details>
<summary>What happens when the monthly notification limit is reached?</summary>

Once the monthly quota is exhausted, Rocket.Chat stops sending push notifications.

- **Community workspaces** are limited to 10,000 push notifications per month.

- To continue receiving push notifications, upgrade to a [**premium plan**](/docs/our-plans).

</details>
