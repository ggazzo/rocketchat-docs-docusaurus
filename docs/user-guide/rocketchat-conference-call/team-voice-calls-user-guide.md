---
title: "Rocket.Chat Voice User Guide"
description: "Learn how to use team voice calls in Rocket Chat. Enable secure and efficient communication across teams."
slug: /docs/team-voice-calls-user-guide
sidebar_position: 2
custom_edit_url: null
---

# Rocket.Chat Voice User Guide
{{snippet.Premium}}

With Rocket.Chat Voice configured in your workspace, you can now make and receive voice calls directly within Rocket.Chat. Whether you’re connecting with a teammate or transferring an existing call to another user, this guide explains how workspace users can get the most out of the voice calling features in Rocket.Chat.

## Configure voice calls on mobile ![](/img/d360/Beta.svg) {#configure-voice-calls-on-mobile}

:::tip

Available on: Rocket.Chat 8.4.0+ \| Mobile app 4.72.0+

:::

Rocket.Chat supports voice calls on mobile, allowing users to make and receive calls directly from the mobile app.

To use voice calls on mobile devices, workspace administrators must first enable mobile ringing for the workspace. After it is enabled, users can choose whether to allow voice calls on their mobile devices through their [notification preferences](/docs/manage-your-account-settings#notifications).

### Enable mobile ringing {#enable-mobile-ringing}

Admins must enable mobile ringing across the workspace before users can receive voice calls on mobile.

1.  Go to **Manage → Workspace → Settings → Team Voice Calls (VoIP) → WebRTC Settings.**

2.  Enable **Mobile Ringing**.

3.  Click **Save Changes**.

### Configure mobile ringing preference {#configure-mobile-ringing-preference}

Once an admin has enabled mobile ringing on the workspace, each user can choose whether to allow voice calls on their mobile device. This setting is managed from the web or desktop app.

1.  Click your **avatar** in the top corner.

2.  Under **Account**, select **Preferences**.

3.  Navigate to the **Notifications** section.

4.  Enable or disable **Enable Mobile Ringing.**

5.  Click **Save Changes.**

:::warning

Mobile ringing is enabled by default for all users once the workspace setting is turned on. Users can disable this preference at any time. When disabled, users cannot receive any voice calls on their mobile device.

:::

## Starting a call {#starting-a-call}

#### Web/Desktop

You can easily start a voice call with any user by using the workspace dialpad or from a [direct message (DM)](/docs/direct-messages).

### Option 1: Start a call using the dialpad {#option-1-start-a-call-using-the-dialpad1}

1.  Click the **New voice call** icon ![](/img/d360/image-1764769306873.png) from the top main menu.

2.  In the call window pop-up, select the **username** or type the **extension number** you wish to dial.

3.  Click the **Device Settings** icon ![](/img/d360/image-1760561863620.png) to review and adjust your audio and speaker preferences before dialing.

4.  Finally, click the **Call** button.

### Option 2: Start a call from DM {#option-2-start-a-call-from-dm1}

1.  Open a [direct message (DM)](/docs/direct-messages) with the user you want to call.

2.  Click the **Voice Call** icon ![](/img/d360/Screenshot%202025-10-15%20at%2021.42.46.png) in the room menu bar to start the call. Alternatively, click the **Voice Call icon** from the user’s profile card.

3.  A call window pops up with the receiver’s name already pre-filled.

4.  Click the **Device Settings** icon ![](/img/d360/image-1760561863620.png) to review and adjust your audio and speaker preferences before dialing.

5.  Finally, click the **Call** button.

If your workspace admin turns on **Route internal calls through the SIP integration** (see [Configure Rocket.Chat Voice via SIP Integration](/docs/configure-voice-via-sip-integration)), the **Voice Call** icon appears in the DM room menu bar only when the other user has a voice call extension. For a user without an extension, the icon is hidden from the menu bar. You don't need an extension of your own to see it. When the setting is off, the icon appears in every DM.

When you initiate a call:

- A call widget appears at the top of your workspace.

- The call widget rings the recipient and shows the call status and connection progress.

![](/img/d360/Screenshot%202026-01-28%20at%2012.55.30.png)

Outgoing call

#### Mobile

![](/img/d360/Beta.svg)

You can start a voice call with any user from the main menu or directly from a room.

### Option 1: Start a call from the main menu {#option-1-start-a-call-from-the-main-menu}

1.  Tap the **hamburger icon** next to the workspace name.

2.  From the side panel, select **Voice Call**.

3.  In the call window, enter the **username** or **extension number** you wish to dial.

4.  Tap **Call**.

### Option 2: Start a call from a room {#option-2-start-a-call-from-a-room}

1.  Tap the call button in the room menu at the top.

2.  Enter the username you want to call. For direct messages, this field is pre-filled with the user you are currently chatting with.

3.  Tap **Call**.

When you initiate a voice call from the mobile app, the call screen opens and displays the recipient’s name and the current call status.

![](/img/d360/IMG_3190.jpg)

Outgoing call mobile

:::note

Before initiating a call, you can check the recipient’s [presence status](https://docs.rocket.chat/docs/user-status) (online, offline, busy, or away) in the call window to see whether they’re currently available to receive the call.

:::

------------------------------------------------------------------------

## Receiving a call {#receiving-a-call}

#### Web/Desktop

When you receive a call in Rocket.Chat, a call widget rings at the top of your workspace to notify you. It displays the caller’s name and provides options to handle the call:

![](/img/d360/Screenshot%202026-01-28%20at%2013.01.26.png)

Incoming call

- Click the **Accept icon** to answer and begin the conversation.

- Click the **Decline icon** to reject the call.

You can drag the call widget anywhere on your screen while you’re working.

From Rocket.Chat 8.9.0, when you receive a call through [SIP](/docs/configure-voice-via-sip-integration), the call widget identifies the caller in this order:

- If the number matches a user's assigned extension, the widget displays the user's name, avatar, and extension.

- From Rocket.Chat 9.1, if there is no matching extension but the number matches a phone number in your contacts, the widget displays the contact's name. See [See contact names for external calls](/docs/team-voice-calls-user-guide#see-contact-names-for-external-calls).

- If there is no matching extension or contact, the widget uses the caller name provided by the phone system.

- If neither a matching extension or contact nor a caller name is available, the widget displays only the extension.

#### Mobile

![](/img/d360/Beta.svg)

When you receive a voice call in the mobile app, a push notification appears on your device with the caller’s name and options to respond to the call. You can choose to answer or decline the call.

If your device is locked, the incoming call notification is displayed on the lock screen, allowing you to respond without opening the app.

------------------------------------------------------------------------

## Call controls {#call-controls}

#### Web/Desktop

When you are having a voice call inside a DM room, the in-room view is displayed. The following screenshot shows an example:

![](/img/d360/Screenshot%202026-07-02%20at%2017.51.04.png)

Outside DM rooms, the call widget is displayed. The following screenshot shows an example:

![](/img/d360/image-1783010993246.png)

The following table describes several controls that help you manage the conversation effectively.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="732">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="366"><p>Control</p></th>
<th data-colwidth="366"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="366"><p>Mute/Unmute <img src="/rocketchat-docs-docusaurus/img/d360/image-1760562143449.png" alt="Mute/Umnute" /></p></td>
<td data-colwidth="366"><p>Toggles your microphone on or off. Mute yourself when you need privacy or when there is background noise.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p>Hold <img src="/rocketchat-docs-docusaurus/img/d360/image-1760562194349.png" alt="Hold" /></p></td>
<td data-colwidth="366"><p>Temporarily pauses the call without disconnecting. The other user is placed on hold.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="366"><p>Transfer call <img src="/rocketchat-docs-docusaurus/img/d360/image-1760562325022.png" alt="Transfer call" /></p></td>
<td data-colwidth="366"><p>Redirect the current call to another available user in your workspace. Refer to <a href="/rocketchat-docs-docusaurus/docs/team-voice-calls-user-guide#transferring-a-call">Transfer a call section</a> for more details.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p>Audio control <img src="/rocketchat-docs-docusaurus/img/d360/image-1760562387774.png" alt="Audience control" /></p></td>
<td data-colwidth="366"><p>Opens the device settings menu, allowing you to select and configure your preferred microphone and speaker.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="366"><p>End call <img src="/rocketchat-docs-docusaurus/img/d360/image-1760562427617.png" alt="End call" /></p></td>
<td data-colwidth="366"><p>Disconnect from the current call.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p>Hide chat <img src="/rocketchat-docs-docusaurus/img/d360/image%28319%29.png" /></p></td>
<td data-colwidth="366"><p>The <strong>Hide chat</strong> option collapses the chat room and expands the call screen. To view the chat room again, click the <strong>Show chat</strong> button <img src="/rocketchat-docs-docusaurus/img/d360/image%28320%29.png" /></p></td>
</tr>
<tr class="odd">
<td data-colwidth="366"><p>Direct message <img src="/rocketchat-docs-docusaurus/img/d360/Screenshot%202026-01-28%20at%2012.27.51%281%29.png" /></p></td>
<td data-colwidth="366"><p>Return to the <a href="/rocketchat-docs-docusaurus/docs/direct-messages">direct message</a> with the user on the current call.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p>Share screen <img src="/rocketchat-docs-docusaurus/img/d360/share-screen.png" /></p></td>
<td data-colwidth="366"><p>Refer to the <a href="/rocketchat-docs-docusaurus/docs/team-voice-calls-user-guide#screen-sharing">screen sharing</a> section for details.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="366"><p>Open in new window <img src="/rocketchat-docs-docusaurus/img/d360/image-1783008157733.png" /></p></td>
<td data-colwidth="366"><p>Open the call in a separate window while keeping all call controls available. This allows you to continue reading messages or navigating between rooms in the main Rocket.Chat window during the call.</p>
<p>To move the call back to the main Rocket.Chat window, use either of the following options:</p>
<ul>
<li><p>In the separate call window, click <img src="/rocketchat-docs-docusaurus/img/d360/image-1783010896701.png" /><strong>Return</strong> <strong>to</strong> <strong>main</strong> <strong>window</strong>.</p></li>
</ul>
<ul>
<li><p>In the main Rocket.Chat window, click <strong>Show</strong> <strong>call</strong> <strong>here</strong> from the call widget to bring the active call back into view.</p></li>
</ul></td>
</tr>
</tbody>
</table>

#### Mobile

![](/img/d360/Beta.svg)

During a voice call on the mobile app, you can use the available call controls to manage the conversation and your audio settings.

![](/img/d360/IMG_3191%281%29.jpg)

The following table describes several controls that help you manage the conversation effectively.

|                                                    |                                                                                                           |
|----------------------------------------------------|-----------------------------------------------------------------------------------------------------------|
| Control                                            | Description                                                                                               |
| Speaker ![](/img/d360/image-1778587743757.png)     | Put the call in loud speaker mode.                                                                        |
| Hold ![](/img/d360/image-1778587827841.png)        | Temporarily pauses the call without disconnecting. The other user is placed on hold.                      |
| Mute/Unmute ![](/img/d360/image-1778587908694.png) | Toggles your microphone on or off. Mute yourself when you need privacy or when there is background noise. |
| Message ![](/img/d360/image-1778587997507.png)     | Return to the [direct message](/docs/direct-messages) with the user while the call remains active.        |
| End call ![](/img/d360/image-1778588055688.png)    | Disconnect from the current call.                                                                         |
| Dailpad ![](/img/d360/image-1778588134551.png)     | Open the dial pad to enter numbers during the call.                                                       |

------------------------------------------------------------------------

## Transferring a call {#transferring-a-call}

The transfer feature allows you to redirect the current call to a team member who is better equipped to assist with the conversation.

To transfer the call to another user,

1.  Click the **transfer** icon ![Transfer call](/img/d360/image-1760562325022.png) from the call control.

2.  In the transfer modal, enter the username or number you want to transfer the call to.

3.  Click **Hangup and transfer call**.

Once the transfer is initiated, the call ends for you and immediately begins ringing for the new recipient.

![](/img/d360/Screenshot%202025-11-03%20at%2015.08.50.png)

Outgoing call transfer

![](/img/d360/IMG_8320.jpg)

Incoming call transfer

:::warning

Call transfer is not supported on the mobile app.

:::

------------------------------------------------------------------------

## In-chat call details {#inchat-call-details}

Immediately after a voice call ends, a summary is automatically posted to the [direct message (DM)](/docs/direct-messages) room associated with the call. This record includes the following details:

- The user who initiated the call.

- The total call duration.

- The final outcome of the call, indicating whether the call was successfully completed, transferred to someone else, unanswered, or failed because of an error.

- The **call** **info** button ![](/img/d360/Screenshot%202026-01-28%20at%2013.11.49.png) provides more details about the call. Click the call info button to view the details.

![](/img/d360/Screenshot%202026-01-28%20at%2013.10.22.png)

------------------------------------------------------------------------

## Access voice call info and history {#access-voice-call-info-and-history}

To view your full voice call history:

1.  Click the **Call history & contacts** icon ![](/img/d360/Screenshot%202026-01-07%20at%2011.23.44.png) from the main menu.

2.  The **Calls** tab displays all voice calls associated with your account.

Each call entry shows the following information:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="668">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="224"><p><strong>Field</strong></p></th>
<th data-colwidth="444"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="224"><p><strong>Contact</strong></p></td>
<td data-colwidth="444"><p>The username or contact involved in the call.</p></td>
</tr>
<tr class="even">
<td data-colwidth="224"><p><strong>Type</strong></p></td>
<td data-colwidth="444"><p>Indicates if the call was incoming or outgoing.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="224"><p><strong>Status</strong></p></td>
<td data-colwidth="444"><p>The final outcome of the call (Ended, Transferred, Not Answered, or Failed).</p></td>
</tr>
<tr class="even">
<td data-colwidth="224"><p><strong>Date</strong></p></td>
<td data-colwidth="444"><p>When the call was initiated.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="224"><p><strong>Quick actions</strong></p></td>
<td data-colwidth="444"><p>Click the kebab menu (⋮) next to any record to access these options:</p>
<ol>
<li><p><strong>Voice call</strong>: Start a new call with the contact.</p></li>
<li><p><strong>Direct message</strong>: Open your DM with the contact.</p></li>
<li><p><strong>Jump to message</strong>: Navigate directly to the call summary message inside the DM chat.</p></li>
<li><p><strong>User info</strong>: Open the profile tab to view contact details</p></li>
</ol></td>
</tr>
</tbody>
</table>

### Search and filter call history {#search-and-filter-call-history}

- **Searching**: Use the search bar to find calls by contact name.

- **Filtering**: Narrow down the call history list using these filter options:

  <table data-bordercollapse="collapse" data-borderstyle="solid" width="603">
  <colgroup>
  <col style="width: 50%" />
  <col style="width: 50%" />
  </colgroup>
  <tbody>
  <tr class="header">
  <th data-colwidth="208"><p>Filter options</p></th>
  <th data-colwidth="395"><p>Description</p></th>
  </tr>
  &#10;<tr class="odd">
  <td data-colwidth="208"><p><strong>Direction</strong></p></td>
  <td data-colwidth="395"><p>Sort the call history by the direction of the call.</p>
  <ul>
  <li><p><strong>Outbound</strong>: Outgoing calls that you initiated.</p></li>
  <li><p><strong>Inbound</strong>: Incoming calls made to you.</p></li>
  <li><p><strong>All Directions</strong>: Both outbound and inbound calls.</p></li>
  </ul></td>
  </tr>
  <tr class="even">
  <td data-colwidth="208"><p><strong>Status</strong></p></td>
  <td data-colwidth="395"><p>Filter call history by the call status.</p>
  <ul>
  <li><p><strong>Ended</strong>: The call completed successfully.</p></li>
  <li><p><strong>Transferred</strong>: The call was transferred to another user or contact.</p></li>
  <li><p><strong>Not answered</strong>: The call was not answered.</p></li>
  <li><p><strong>Failed</strong>: The call failed due to an error.</p></li>
  </ul></td>
  </tr>
  </tbody>
  </table>

### View voice call info {#view-voice-call-info}

The **Call info** panel provides more details about a specific call. There are two ways to access the **Call info** panel:

1.  **From call history**: Click on any call record in your call history list.

2.  **From a DM**: Click the **call** **info** icon ![](/img/d360/Screenshot%202026-01-28%20at%2013.11.49.png) on the call summary card from the DM.

Once the panel is open, you will find the following information:

- **Contact**: The contact or username of the user involved.

- **Type**: Specifically identifies the call as an *Incoming Voice Call* or *Outgoing Voice Call*.

- **Outcome**: The final call status (e.g., Successfully Ended, Transferred, Not Answered, or Failed).

- **Timestamp**: The precise date and time the call occurred.

- **Call ID**: A unique alphanumeric identifier for the specific call.

Directly from the bottom of the **Call info** panel, you can perform these quick actions:

- **Direct message**: Instantly enter the DM room with the contact.

- **Call**: Start a new voice call with the user.

------------------------------------------------------------------------

## Manage your contacts {#manage-your-contacts}

Your contacts are next to your call history. To open them, click the **Call history & contacts** icon from the main menu, then select the **Contacts** tab. The **Favorites** tab lists only the contacts you've marked as favorite. Your contacts are personal, and other users can't see them.

:::note

Available from Rocket.Chat 9.1 and later. Your contacts list includes the contacts you create in Rocket.Chat. If your workspace administrator syncs personal contacts from Microsoft Exchange, your Outlook contacts also appear. For details, see [Microsoft Exchange Integration (Outlook Calendar)](/docs/microsoft-exchange-integration#contacts-and-caller-identification).

:::

Use the search bar to find a contact by name, company, email address, or phone number.

To choose which columns the list shows, click the kebab menu (⋮) in the table header. **Name**, **Email**, and **Phone** are always shown; you can show or hide **Categories**, **Company**, and **Office location**.

### Create a contact {#create-a-contact}

1.  In the **Contacts** tab, click **Create**.

2.  Enter the contact's **First name**. This is the only required field.

3.  (Optional) Enter a **Last name**, an **Email**, a **Phone** number, and a **Company**. You can add a **Label** to each email address and phone number, such as Mobile or Business. To add more, click **Add email** or **Add phone**. A contact can have up to 10 email addresses and 10 phone numbers.

4.  Click **Save**.

The contact appears in your contacts list. You can edit its details later.

### View and edit a contact {#view-and-edit-a-contact}

Click any contact in the list to open the **Contact info** panel. It shows the contact's email addresses, phone numbers, company, and **Source**: **Rocket.Chat** for contacts you created, or **Outlook** for synced contacts.

From the panel, click the phone icon next to a number to start a voice call, the email icon next to an address to write an email, or the copy icon to copy the number or address. The kebab menu (⋮) in the panel header and next to each contact in the list offers these options:

- **Call**: Start a voice call to one of the contact's phone numbers.

- **Email**: Write an email to one of the contact's addresses.

- **Favorite** or **Unfavorite**: Add the contact to your favorites or remove it.

- **Edit**: Change the contact's details.

- **Delete**: Permanently delete the contact.

**Edit** and **Delete** are available only for contacts you created in Rocket.Chat. Contacts synced from Outlook are read-only; change them in Outlook, and the next sync updates them in Rocket.Chat.

:::warning

When you select **Delete**, Rocket.Chat asks you to confirm. A deleted contact is removed permanently and can't be restored.

:::

### Mark favorite contacts {#mark-favorite-contacts}

To add a contact to your favorites, click the star icon next to the contact in the list, or select **Favorite** from the kebab menu. Favorite contacts appear in the **Favorites** tab.

For some Outlook contacts, the favorite status comes from Outlook and can't be changed in Rocket.Chat. For these contacts, the kebab menu shows **Favorite (Outlook)** or **Unfavorite (Outlook)** as an unavailable option.

### Sync your Outlook contacts {#sync-your-outlook-contacts}

When your workspace syncs personal contacts from Microsoft Exchange, your Outlook contacts are updated on a schedule that your administrator sets. To sync them now, click **Sync** in the **Contacts** or **Favorites** tab. The button shows how many of your contacts are synced from Outlook.

### See contact names for external calls {#see-contact-names-for-external-calls}

When you receive a call from an external phone number that matches a phone number in your contacts, the call widget shows the contact's name instead of the number. Your call history also shows the name of the matching contact for calls with external numbers. Rocket.Chat matches the number against your own contacts when the call takes place.

Your workspace administrator controls whether numbers saved in different formats can still match. For details, see [Configure Rocket.Chat Voice via SIP Integration](/docs/configure-voice-via-sip-integration#step-3-configure-sip-integration).

------------------------------------------------------------------------

## Screen sharing {#screen-sharing}

With Rocket.Chat version 8.3.0, voice calls include screen sharing for improved team collaboration. By default, screen sharing is enabled in the workspace. Admins can enable or disable the screen sharing setting from **Manage** → **Workspace** → **Settings** → **Team voice calls (VoIP)** → **WebRTC Settings**.

To share your screen, your role also needs the **Share screen in voice calls** permission. If it doesn't, the **Share screen** button doesn't appear, but you can still see screens that other participants share. Contact your workspace administrator if you need this permission.

To share your screen during a call, click the **Share screen** button ![](/img/d360/share-screen.png) from the call controls.

Once a user starts sharing their screen, they have the following screen options:

- **Pin the shared screen**: Click the **Pin** icon ![](/img/d360/Screenshot%202026-03-16%20135036.png) at the bottom-right to expand the screen and keep it in view. Click the **Unpin** icon ![](/img/d360/Screenshot%202026-03-16%20135107.png) to go back to the default screen view.

- **Stop sharing the screen**: Click the **Stop sharing** button on the shared screen, or click the **Stop sharing screen** icon ![](/img/d360/image%28316%29.png) from the [call controls](/docs/team-voice-calls-user-guide#call-controls).

:::note

To view the shared screen in full-screen mode, **hide** the chat and **pin** the screen.

:::

The following screenshot shows an example of screen sharing in progress in a voice call:

![](/img/d360/image%28315%29.png)

From Rocket.Chat 8.5, users viewing a shared screen can use the **Open in room**![](/img/d360/image-1783008157733.png) button from the call widget to jump to the direct message room without interrupting the call or screen sharing.

:::warning

- Screen sharing is not supported on mobile browsers, the mobile app, or external calls through SIP.

- Screen sharing stops automatically if the call is transferred.

:::

With Rocket.Chat Voice, you have a powerful tool that improves team coordination and collaboration, making it easier to stay connected and responsive. Enjoy the benefits of integrated voice calling in Rocket.Chat!
