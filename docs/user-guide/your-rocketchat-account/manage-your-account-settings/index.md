---
title: "Manage Your Account Settings"
slug: /docs/manage-your-account-settings
custom_edit_url: null
---

# Manage Your Account Settings
In this guide, you will learn how to access and manage your Rocket.Chat account settings through the browser, desktop, and mobile apps.

#### Web/Desktop

To access the account settings on the web browser or the desktop app, follow these steps:

- Login to your Rocket.Chat server with a valid username and password.

- Click your avatar.

- Under **Account**, select any of the settings to access the account settings**: Profile**, **Preferences**, **Accessibility, and Appearance**.

- On the left-hand pane, you can find the following tabs (depending on your workspace configuration):

  - [Profile](/docs/manage-your-account-settings#profile)

  - [Preferences](/docs/manage-your-account-settings#preferences)

  - [Security](/docs/manage-your-account-settings#security)

  - [Personal Access Tokens](/docs/manage-personal-access-tokens)

  - [Omnichannel](/docs/manage-your-account-settings#omnichannel)

  - [Feature Preview](/docs/feature-preview)

  - [Accessibility and appearance](/docs/accessibility-and-appearance)

  - [Manage devices](/docs/manage-your-account-settings#manage-devices)

#### Mobile

To access the account settings on the mobile app, tap the hamburger menu next to the workspace name.

Tap **Settings,** and you can view and manage the following app configurations:

- **Language**: Set your preferred language from a range of Rocket.Chat supported languages.

- **Default browser**: Select the browser option where the links in Rocket.Chat should be opened by default. You can select the system default browser or the in-app browser option.

- **Theme**: Choose between using your device's default or a light or dark theme.

- **Media auto-download**: Select the auto-download options for images, videos, and audio. You can choose whether media is downloaded automatically when using **Wi-Fi and mobile data**, **Wi-Fi**, or **Never**.

- **Security and privacy**: Modify security and privacy settings. You can reset your end-to-end encryption key, set a screen lock for devices that support biometrics, log analytics events, and send crash reports to our backend. Crash reports help us track and solve bugs. We never track the content of your chats. The crash report and analytics events contain only the relevant information for us to identify and fix issues.

- **Get help**: This directs you to the Rocket.Chat help options—the documentation, [accessibility statement](/docs/accessibility-statement), and [glossary](/docs/glossary) of terms used.

- **Share this app**: Share the Rocket.Chat app link from the store to others so they can visit the link to install the mobile app.

- **Legal**: This directs you to the Rocket.Chat [Terms of Service](/docs/customer-terms-of-service) and the [Privacy Policy](/docs/privacy-policy).

- **Contact Us**: Email Rocket.Chat support team for your worries or inquiries. It redirects you to your default email client.

- **Review this app**: Review Rocket.Chat on either Google Play Store or Apple App Store. Depending device's operating system, you are taken to the respective store.

- **License**: Open and read Rocket.Chat mobile's MIT License.

- **App version**: Displays the version of Rocket.Chat mobile app that you are using.

- **Workspace version**: Displays the current Rocket.Chat workspace version.

- **Clear local server cache**: Delete cached information from your workspace.

- **Logout**: Logout from your workspace.

For more account settings, access the workspace from the browser or the desktop app and manage the options as described below.

Updating account settings is specific to your workspace and does not impact your account on other workspaces. Click **Save changes** for your updates to take effect.

Let's look at the settings for each tab in detail.

:::warning

Before you proceed, keep in mind that the settings displayed depend on your workspace account settings configured by the administrator. See [Accounts](/docs/accounts) to learn about the settings.

:::

## Profile {#profile}

You can update the following settings for your **Profile**:

- **Profile Picture**: You can upload a picture or enter a URL to change the avatar. If you want to use a URL, the **Add URL** button is disabled until you enter a valid image URL (HTTPS, HTTP, or data URL). If the URL is invalid or doesn't point to an image, an error message is displayed below the field. After entering a valid URL, click the **Add URL** button. This shows a preview of how the profile picture will look. Click **Save changes** to save the profile changes.

- **Name** and **Username**

- **Status message**: You can enter a custom status message that is displayed along with your availability.

- **Nickname**

- **Bio**: You can enter a short description for your account.

- **Email**: You also have the option to send a verification email to confirm your identity. If you change your email address, you can resend the verification email.

- **Phone numbers**: You can add up to 10 phone numbers. For each one, enter the number in **Phone number** and, optionally, a name such as Home in **Label** (up to 50 characters). Click **Add number** to add another number, or the **Remove** icon next to a number to delete it.

- Click **Logout from other Logged In Locations** to log out of your account from other clients.

- Click **Delete my account** to delete your account from this workspace.

:::note

If the **Allow Users to Delete Own Account** setting is disabled in your workspace’s [Account settings](/docs/accounts#set-user-account-settings), you won’t be able to delete your account. Contact your workspace administrator for assistance.

:::

------------------------------------------------------------------------

## Preferences {#preferences}

On the **Preferences** tab, you can configure and set your preferences for your account on the workspace. These preferences include the following:

### Localization {#localization}

In the **Localization** section, you can set the **Language** for the Rocket.Chat user interface.

Rocket.Chat determines the language displayed in your workspace based on the following priority:

1.  **User preference**: This is the language you choose for your account under the user preferences. It takes priority over all other options.

2.  **Browser language**: If you haven't selected a language under user preferences, Rocket.Chat uses the language configured in your web browser when you access the workspace in a web browser.

3.  [**Server language**](/docs/general): This is the default language set by the Rocket.Chat workspace administrator. It's only used as a last resort if neither your user preference nor browser language is available.

### Global {#global}

This displays a list of all the actions for which you selected **Don’t ask me again**.

### User presence {#user-presence}

You can choose to set your status automatically to `active` and `away` based on your activity.

- **Enable Auto-Away**: Enable the auto-away functionality, which changes the status to `away` after an idle period. When you are active again, the status is automatically set to `active`.

- **Idle time limit**: Set the time in seconds to wait before the status changes to `away`.

:::note

- You do not receive push notifications on your mobile device when using your web or desktop client. If you are idle for 60 seconds, you will be considered away, and all your mentions will be pushed to your mobile client after 60 seconds. However, if you disable auto-away, you won't receive any push notifications unless your screen goes off due to your computer settings.

- If you do not see any changes in the user presence after enabling auto-away and setting an idle time limit, try refreshing the page.

:::

:::warning

For more details about presence, see [User Presence and Status](/docs/user-presence-and-status).

:::

### Notifications {#notifications}

Select the general notification types and preferences:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="671"><p>Setting</p></th>
<th data-colwidth="671"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="671"><p><strong>Desktop Notifications</strong></p></td>
<td data-colwidth="671"><p>Click the <strong>Test Desktop Notification</strong> button to see how notifications are displayed on the desktop.</p>
<p>If you are using a web browser, ensure the web notifications are enabled. You can check this by clicking the settings icon next to the URL in the browser’s address bar.</p></td>
</tr>
<tr class="even">
<td data-colwidth="671"><p><strong>Require Interaction to Dismiss Desktop Notification</strong></p></td>
<td data-colwidth="671"><p>When this setting is enabled, notifications must be attended to before they can be dismissed. They will remain in the notification panel until they are visited or closed.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="671"><p><strong>Show Desktop Notifications For</strong></p></td>
<td data-colwidth="671"><p>Select the type of messages that should trigger desktop or browser notifications. Upon starting Rocket.Chat in a browser, you are asked to allow desktop notifications.<br />
The notification options are as follows:</p>
<ul>
<li><p><strong>Default</strong>: This selects the default user preferences set in the workspace <a href="/rocketchat-docs-docusaurus/docs/accounts#set-default-user-preferences">account settings</a> by the workspace admin.</p></li>
<li><p><strong>All messages</strong>: You will receive notifications for all messages.</p></li>
<li><p><strong>Mentions</strong>: You will receive notifications only when you are mentioned in any room.</p></li>
<li><p><strong>Nothing</strong>: You do not receive any notifications.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="671"><p><strong>Show desktop notifications for voice calls</strong></p></td>
<td data-colwidth="671"><p>Enable this option to display desktop notifications for voice calls. This only works if <a href="/rocketchat-docs-docusaurus/docs/rocketchat-voice">Rocket.Chat Voice</a> is configured on your workspace.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="671"><p><strong>Send Push Notifications For</strong></p></td>
<td data-colwidth="671"><p>Select the type of messages that should trigger push notifications for the mobile app. The options are as follows:</p>
<ul>
<li><p><strong>All messages</strong>: You will receive notifications for all messages.</p></li>
<li><p><strong>Mentions</strong>: You will receive notifications only when you are mentioned in any room.</p></li>
<li><p><strong>Nothing</strong>: You do not receive any notifications.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="671"><p><strong>Offline Email Notifications</strong></p></td>
<td data-colwidth="671"><p>Set the type of message notifications you want to receive by email. These notifications are only sent to your email address if you are offline.<br />
The options are as follows:</p>
<ul>
<li><p><strong>Default</strong>: This selects the default user preferences set in the workspace <a href="/rocketchat-docs-docusaurus/docs/accounts#set-default-user-preferences">account settings</a> by the workspace admin.</p></li>
<li><p><strong>Every Mention/DM</strong>: You will receive email notifications for every mention and DM.</p></li>
<li><p><strong>Disabled</strong>: Email notifications are disabled.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="671"><p><strong>Receive login detection emails</strong></p></td>
<td data-colwidth="671"><p>Enable this option to get an email notification whenever a login is made to your account.</p>
<p>This option is available only on the <a href="/rocketchat-docs-docusaurus/docs/our-plans">premium plans</a> when the <a href="/rocketchat-docs-docusaurus/docs/device-management">Device Management</a> settings are enabled.</p></td>
</tr>
<tr class="even">
<td data-colwidth="671"><p><strong>Enable mobile ringing</strong></p></td>
<td data-colwidth="671"><p>Enable this option to allow mobile ringing for video calls.</p>
<p>This option is only available if the workspace admin enables the <strong>Enable mobile ringing</strong> setting in <strong>Settings</strong> → <strong>Conference call</strong>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="671"><p><strong>Notify calendar events</strong></p></td>
<td data-colwidth="671"><p>Enable this option to receive notifications for calendar events. This can be used when <a href="https://docs.rocket.chat/docs/outlook-calendar">Outlook Calendar</a> is configured in your workspace.</p></td>
</tr>
</tbody>
</table>

:::note

- **Mentions** in rooms include using `@username`, `@here`, and `@all`.

- To receive **email notifications**, you must verify your email address. You can do this by going to the **Profile** tab and clicking **Resend verification mail**. If you don’t see this option, contact your workspace administrator for assistance in verifying your email.

- If you are using the mobile app, you can access the notification settings by tapping the hamburger menu → **Profile** → click the settings icon on the top-right.

:::

### Messages {#messages}

Select how you want the messages and media to be displayed:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="363"><p>Setting</p></th>
<th data-colwidth="363"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="363"><p><strong>Unread Tray Icon Alert</strong></p></td>
<td data-colwidth="363"><p>Enable this option to highlight unread messages.</p></td>
</tr>
<tr class="even">
<td data-colwidth="363"><p><strong>Always show thread replies in the main channel</strong></p></td>
<td data-colwidth="363"><p>When this option is enabled, all replies under a thread will also be displayed directly in the main room. When disabled, thread replies are displayed based on the message sender's choice.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="363"><p><strong>Also send thread messages to channel behavior</strong></p></td>
<td data-colwidth="363"><p>When replying to a thread, select how your replies should be sent to the room:</p>
<ul>
<li><p><strong>Selected for the first reply, unselected for the remaining</strong>: The first reply to the thread is displayed in the main room, while subsequent replies are not.</p></li>
<li><p><strong>Selected by default</strong>: The <strong>Also send to channel</strong> checkbox is always selected when replying to a thread. When the reply is sent, it's also displayed in the main room.</p></li>
<li><p><strong>Unselected by default</strong>: The <strong>Also send to channel</strong> checkbox is not selected when replying to a thread, and the reply is not displayed in the main room when it is sent.</p></li>
</ul>
<p>@@ADM_OPEN note@@</p>
<p>When replying to a thread, you can select or unselect the <strong>Also send to channel</strong> checkbox based on your preference.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="even">
<td data-colwidth="363"><p><strong>Use Emojis</strong></p></td>
<td data-colwidth="363"><p>Enable this option to use emojis in messages.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="363"><p><strong>Convert ASCII to Emoji</strong></p></td>
<td data-colwidth="363"><p>Enable this option to convert ASCII characters to emojis in your messages.</p></td>
</tr>
<tr class="even">
<td data-colwidth="363"><p><strong>Auto Load Images</strong></p></td>
<td data-colwidth="363"><p>Enable this option to automatically load images and avoid having to click them to preview.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="363"><p><strong>Save Mobile Bandwidth</strong></p></td>
<td data-colwidth="363"><p>Saves mobile data when the app is open. Commonly known as data saver.</p></td>
</tr>
<tr class="even">
<td data-colwidth="363"><p><strong>Collapse embedded media by default</strong></p></td>
<td data-colwidth="363"><p>Enable this option to collapse media such as link previews, screenshots, videos, and audio messages.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="363"><p><strong>Hide Contextual Bar by clicking outside of it</strong></p></td>
<td data-colwidth="363"><p>Automatically closes the right sidebar in rooms when you click outside them.</p></td>
</tr>
<tr class="even">
<td data-colwidth="363"><p><strong>Enter key behavior</strong></p></td>
<td data-colwidth="363"><p>Configure what the <code>Enter</code> <strong></strong> key does.</p>
<ul>
<li><p><strong>Normal mode</strong> (send message with <code>Enter</code>)</p></li>
<li><p><strong>Alternative mode</strong> (send message with <code>Enter + Ctrl/Alt/Shift/CMD</code>)</p></li>
<li><p><strong>Desktop mode</strong> (only sends messages with <code>Enter</code> on desktop)</p></li>
</ul></td>
</tr>
</tbody>
</table>

### Highlights {#highlights}

- **Highlight words**: Enter a comma-separated list of words or phrases to trigger notifications when mentioned by anyone in public or private channels of which you are a member. Highlight words are not case-sensitive.

### Sound {#sound}

Configure audio and notification sounds.

- **Master volume**: Control the volume for all sounds coming from your workspace.

- **Notification volume**: Adjust the volume for message notifications, whether the workspace is open or minimized.

- **Caller ringer volume:** Set the volume for all incoming [voice call](/docs/rocketchat-voice) and [video conference call](/docs/rocketchat-conference-call) notifications.

- **New Room Notification**: Select the sound to play when added to a new room.

- **New Message Notification**: Select the sound to play for every new message.

- **Mute Focused Conversations**: When enabled, open and active rooms will not create notifications.

### My Data {#my-data}

You can download your personal data on the workspace as HTML or export it as JSON. When you click any of the download options, you'll be notified that your data file is being generated and will receive a link to download it via email once it's ready. Additionally, you're informed of how many other operations are queued ahead of yours. Workspace admins can refer to the [User Data Download Settings](/docs/user-data-download) to configure this feature appropriately.

------------------------------------------------------------------------

## Security {#security}

You can update the following account security settings depending on your workspace settings.

### Password {#password}

This tab is displayed if the settings to change passwords in [Accounts](/docs/accounts) are enabled.

- Update your **password** and **confirm the new password**.

- Then, click **Save Changes**.

### Two-factor authentication {#twofactor-authentication}

This tab is displayed if 2FA is enabled in the workspace settings. See [Two Factor Authentication User Guide](/docs/two-factor-authentication-user-guide) to learn how to use the 2FA feature in Rocket.Chat.

### End-to-end encryption {#endtoend-encryption}

:::warning

This tab is displayed if [E2EE is enabled](/docs/configure-e2e-encryption) in the workspace settings.

:::

E2EE allows you to create encrypted rooms or enable encryption for existing rooms.

Your E2EE password (a mnemonic phrase) is not stored on the server, so you must store it securely to access encrypted messages on all your devices.

#### Change E2EE password {#change-e2ee-password}

To set a new E2EE password:

1.  Under **Change E2EE password**, enter your new password in the **New E2EE password** field.

2.  Make sure your password meets all of the following requirements:

    - At least **30 characters** long

    - Contains at least **one uppercase letter**

    - Contains at least **one lowercase letter**

    - Contains at least **one number**

    - Contains at least **one symbol**

3.  Once all requirements are met, click **Save changes**. After that, you’ll see a confirmation message saying **“Your encryption key was saved successfully.”**

:::warning

Changing your E2EE password updates the key used to encrypt and decrypt your messages.

:::

#### Reset E2EE password {#reset-e2ee-password}

If you forget your password or need to generate a new one:

1.  Click **Reset E2EE password**.

2.  You will be logged out. Log back in with your account credentials.

    - If 2FA is enabled, you may need to enter a TOTP code.

3.  After login, a banner will prompt you to **save your new E2EE password**.

    - This password is only shown once, so copy and store it securely.

4.  You’ll regain access to encrypted rooms once at least one other member of each room is online.

:::warning

For more details about how end-to-end encryption works in rooms, channels, and teams, see [End-to-End Encryption User Guide](/docs/end-to-end-encryption-user-guide).

:::

------------------------------------------------------------------------

## Omnichannel {#omnichannel}

**Hide conversation after closing:** Redirect agents to the home page after closing a conversation.

**Conversational Transcript** settings:

- **Export chat transcript as PDF**: Always export the transcript as PDF at the end of conversations.

- **Send chat transcript via email**: Always send the transcript to contacts at the end of conversations.

------------------------------------------------------------------------

## Manage devices {#manage-devices}

{{snippet.Premium}}

The **Manage Devices** menu lets you monitor and log out of your devices remotely. Here, you can see a list of all the devices you’ve used to log into your Rocket.Chat workspace. Click on any device to view the client, device operating system, your last login activity, and device ID.

To log out of a device, select the device you want to disconnect and then click **Logout**. Your device will be logged out from the workspace, and the current session will end. You can log back into your account whenever you need it.

------------------------------------------------------------------------

To learn about the accessibility and appearance settings, see the next topics.
