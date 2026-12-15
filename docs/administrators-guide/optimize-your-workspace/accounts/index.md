---
title: "Accounts Settings"
slug: /docs/accounts
custom_edit_url: null
---

# Accounts Settings
The Accounts settings control what workspace members can change in their accounts, how they register and log in, and their default preferences. Most settings can be enabled or disabled, and they apply to all users in the workspace.

To open these settings, go to **Manage → Workspace → Settings → Accounts**.

To add your own profile fields, see [Configure Custom Fields for Users](/docs/custom-fields).

## Set user account settings {#set-user-account-settings}

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="640"><p>Field</p></th>
<th data-colwidth="640"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="640"><p><strong>Allow Anonymous Read</strong></p></td>
<td data-colwidth="640"><p>If this option is enabled, people can read messages without creating an account or logging in. Anonymous users are only allowed to read messages on public channels.</p>
<p>By default, the <code>general</code> channel is visible to anyone who accesses the workspace.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Allow Users to Delete Own Account</strong></p></td>
<td data-colwidth="640"><p>If this option is enabled, users can delete their own accounts from their profile settings. When a user is deleted, all their messages are deleted too.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Allow User Profile Change</strong></p></td>
<td data-colwidth="640"><p>If this option is disabled, users cannot change their information from their profile settings. Users will need to contact the workspace administrator to do so. Admins can update a user’s information from the <a href="/rocketchat-docs-docusaurus/docs/manage-workspace-users">Users</a> tab. Users who must change their password when they next log in also need this setting enabled.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Allow User Avatar Change</strong></p></td>
<td data-colwidth="640"><p>If this option is disabled, users cannot change their profile avatar. Users will need to contact the workspace administrator to do so. Admins can update a user’s information from the <a href="/rocketchat-docs-docusaurus/docs/manage-workspace-users">Users</a> tab.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Allow Name Change</strong></p></td>
<td data-colwidth="640"><p>If this option is disabled, users cannot change their profile names. Users will need to contact the workspace administrator to do so. Admins can update a user’s information from the <a href="/rocketchat-docs-docusaurus/docs/manage-workspace-users">Users</a> tab.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Allow Custom Status Message</strong></p></td>
<td data-colwidth="640"><p>Enabling this option allows users to create a custom status message.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Allow Username Change</strong></p></td>
<td data-colwidth="640"><p>If this option is disabled, users cannot change their usernames. Users will need to contact the workspace administrator to do so. Admins can update a user’s information from the <a href="/rocketchat-docs-docusaurus/docs/manage-workspace-users">Users</a> tab.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Allow Email Change</strong></p></td>
<td data-colwidth="640"><p>If this option is disabled, users cannot change their account email address. Users will need to contact the workspace administrator to do so. Admins can update a user’s information from the <a href="/rocketchat-docs-docusaurus/docs/manage-workspace-users">Users</a> tab.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Allow Password Change</strong></p></td>
<td data-colwidth="640"><p>If this option is disabled, users cannot change their account password. Users will need to contact the workspace administrator to do so. Admins can update a user’s information from the <a href="/rocketchat-docs-docusaurus/docs/manage-workspace-users">Users</a> tab. This also applies to users who must change their password when they next log in. If this setting is disabled, they can't set a new password and see an error.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Allow Password Change for OAuth Users</strong></p></td>
<td data-colwidth="640"><p>If you have configured an <a href="/rocketchat-docs-docusaurus/docs/oauth">OAuth method</a> for user identification, you can disable this option if you don’t want users to change their passwords. You can choose to manage the user’s information from the identity provider you are using.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Allow Email Notifications</strong></p></td>
<td data-colwidth="640"><p>Enable this option to allow users to receive email notifications. The workspace’s <a href="/rocketchat-docs-docusaurus/docs/configure-email">email settings</a> must be configured.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Allow Feature Preview</strong></p></td>
<td data-colwidth="640"><p>Enable this option to make feature preview available to all workspace members, giving them access to experimental features. For details, see <a href="/rocketchat-docs-docusaurus/docs/feature-preview">Feature Preview</a>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Custom Fields to Show in User Info</strong></p></td>
<td data-colwidth="640"><p>Enter additional fields to display in the user information panel. The value must be an array of objects where the key is the label and the value the field name.</p>
<p>For example:</p>
<pre data-language="json"><code>[
  {&quot;Role Label&quot;: &quot;role&quot;},
  {&quot;Twitter Label&quot;: &quot;twitter&quot;}
] </code></pre>
<p>For details, see <a href="/rocketchat-docs-docusaurus/docs/custom-fields">Configure Custom Fields for Users</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Login Expiration in Days</strong></p></td>
<td data-colwidth="640"><p>Enter the number of days after which a user is logged out if they are inactive. The default value is <code>90</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Placeholder for Email or Username Login Field</strong></p></td>
<td data-colwidth="640"><p>You can change the placeholder text for the <code>email</code> or <code>username</code> fields on the login screen.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Placeholder for Password Login Field</strong></p></td>
<td data-colwidth="640"><p>You can change the placeholder text for the <code>password</code> field on the login screen.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Confirm Placeholder for Password Login Field</strong></p></td>
<td data-colwidth="640"><p>You can change the placeholder text for the <code>confirm password</code> field on the login screen.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Forget user session on window close</strong></p></td>
<td data-colwidth="640"><p>Enable this option to log out users when they close the web browser window running Rocket.Chat. This setting applies only to web clients and does not affect mobile or desktop apps.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Fields to Consider in Search</strong></p></td>
<td data-colwidth="640"><p>Specify the fields to consider when searching for users. The default value is <code>username, name, bio, nickname</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Default Directory Listing</strong></p></td>
<td data-colwidth="640"><p>Select the default directory to be displayed when you access the <strong>Directory</strong>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Allow Invisible Status Option</strong></p></td>
<td data-colwidth="640"><p>Enable this option to allow users to set the invisible status.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Restore defaults</strong></p></td>
<td data-colwidth="640"><p>Click the button to return configurations to their default values.</p></td>
</tr>
</tbody>
</table>

:::warning

The **Two Factor Authentication**, **Password Policy**, and **Password History** sections also appear on this settings page.

- For details on the 2FA settings, see [Two Factor Authentication Configuration](/docs/two-factor-authentication-configuration).

- For the password policy and password history settings, see [Set Password Policy and History](/docs/set-password-policy-and-history).

:::

------------------------------------------------------------------------

## Set privacy settings {#set-privacy-settings}

To access these settings, go to **Manage → Workspace → Settings → Accounts → Privacy**.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th><p><strong>Field</strong></p></th>
<th><p><strong>Description</strong></p></th>
</tr>
&#10;<tr class="odd">
<td><p><strong>User status hiding</strong></p>
<p><img src="/rocketchat-docs-docusaurus/img/d360/Premium%20%281%29.svg" /></p></td>
<td><p>Enable this option to let users hide their online status from specific people. Anyone the user hides their status from sees them as offline. This is a premium feature; on Community workspaces, the setting is unavailable and a <strong>See paid plan</strong> option is displayed instead.</p></td>
</tr>
</tbody>
</table>

------------------------------------------------------------------------

## Set default user preferences {#set-default-user-preferences}

To access these settings, go to **Manage → Workspace → Settings → Accounts → Default User Preferences**.

:::note

Default user preferences for notifications apply to all users in your workspace until a user changes them for themselves.

:::

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th><p>Field</p></th>
<th><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td><p><strong>Enable Auto Away</strong></p></td>
<td><p>When this option is enabled, it automatically changes the user's status to <code>Away</code> when they exit Rocket.Chat. Users can also enable or disable auto-away from their profiles. For details, see <a href="/rocketchat-docs-docusaurus/docs/manage-your-account-settings#user-presence">Manage Your Account Settings</a>.</p></td>
</tr>
<tr class="even">
<td><p><strong>Idle Time Limit</strong></p></td>
<td><p>Set the time (in seconds) a user status takes to become idle. The default value is <code>300</code>.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Require Interaction to Dismiss Desktop Notification</strong></p></td>
<td><p>If this option is enabled, the notification prompts are active until the user interacts with them. It uses the browser's <code>requireInteraction</code> parameter to show the desktop notification until the user interacts with it.</p></td>
</tr>
<tr class="even">
<td><p><strong>Desktop Notifications Default Alert</strong></p></td>
<td><p>Select when the desktop notification alert is triggered. By default, the value is <code>All messages</code>. This only concerns the groups and channels the user belongs to.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Show desktop notifications for voice calls</strong></p></td>
<td><p>Enable this option to display desktop notifications for incoming voice calls.</p></td>
</tr>
<tr class="even">
<td><p><strong>Push Notifications Default Alert</strong></p></td>
<td><p>This setting allows users to choose whether to receive push notifications. By default, the value is <code>All messages</code>.</p>
<p>To configure mobile push notifications, see <a href="/rocketchat-docs-docusaurus/docs/push">Configure Push Notifications</a>.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Unread Tray Icon Alert</strong></p></td>
<td><p>Disabling this stops the unread tray icon from displaying.</p></td>
</tr>
<tr class="even">
<td><p><strong>Use Emojis</strong></p></td>
<td><p>Enable this option to use emojis in your workspace.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Convert ASCII to Emoji</strong></p></td>
<td><p>Enable this option to automatically convert ASCII characters to emojis in messages.</p></td>
</tr>
<tr class="even">
<td><p><strong>Auto Load Images</strong></p></td>
<td><p>Disabling this option prevents images from loading automatically when a room is opened. Users will be able to view images only when they click it to load it.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Save Mobile Bandwidth</strong></p></td>
<td><p>When enabled, this option helps to save mobile data.</p></td>
</tr>
<tr class="even">
<td><p><strong>Collapse Embedded Media by Default</strong></p></td>
<td><p>Enabling this option causes embedded media cards to collapse in messages.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Hide Usernames</strong></p></td>
<td><p>Enable this option to hide usernames in conversation rooms.</p></td>
</tr>
<tr class="even">
<td><p><strong>Hide Roles</strong></p></td>
<td><p>When this option is enabled, user <a href="/rocketchat-docs-docusaurus/docs/roles-in-rocketchat">roles</a> are not displayed in rooms.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Hide Contextual Bar by clicking outside of it</strong></p></td>
<td><p>Enabling this option closes the right sidebar once you click outside of it. Otherwise, you need to close it using the close button.</p></td>
</tr>
<tr class="even">
<td><p><strong>Display Avatars</strong></p></td>
<td><p>Enabling this option displays the user's avatars in room messages.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Group by Type</strong></p></td>
<td><p>Enabling this option lets you group rooms by type in the left sidebar, such as, DMs, channels, teams, and discussions. If this option is disabled, all rooms are listed together and sorted by the latest conversations.</p></td>
</tr>
<tr class="even">
<td><p><strong>Theme Appearance</strong></p></td>
<td><p>This allows you to set the theme of the workspace (light or dark mode). The default is <code>Match System</code>, which matches the user’s device theme.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Sidebar items view mode</strong></p></td>
<td><p>This option lets you choose the left sidebar size, <code>Extended</code>, <code>Medium</code>, <code>Condensed</code>. The <code>Extended</code> mode size displays the latest message in the left sidebar. By default, the value is <code>Medium</code> and only the room names are displayed.</p></td>
</tr>
<tr class="even">
<td><p><strong>Display Avatars in Sidebar</strong></p></td>
<td><p>Disabling this option disables avatars from showing in the left sidebar.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Unread on top</strong></p></td>
<td><p>Enabling this option displays all unread messages at the top of the left sidebar.</p></td>
</tr>
<tr class="even">
<td><p><strong>Sort by</strong></p></td>
<td><p>This lets you sort the list by user activity or alphabetical order.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Always show thread replies in main channel</strong></p></td>
<td><p>When this option is enabled, all replies under a thread will also be displayed directly in the main room. When this option is disabled, thread replies will be displayed based on the sender's choice.</p></td>
</tr>
<tr class="even">
<td><p><strong>Also send thread message to channel behavior</strong></p></td>
<td><p>Select the behavior of messages sent in a thread.</p>
<p><a href="/rocketchat-docs-docusaurus/docs/threads">Threads</a> contain a <code>Also send to channel</code> option that displays a thread message in the room also. With this setting, you can select a default behavior for thread replies.</p>
<ul>
<li><p><strong>Selected for first reply, unselected for following replies</strong>: The <code>Also send to channel</code> thread option will be selected for first replies and unselected for all other replies. Users can then select or unselect this option when sending thread replies.</p></li>
<li><p><strong>Selected by default</strong>: The <code>Also send to channel</code> thread option will be selected for all thread replies.</p></li>
<li><p><strong>Unselected by default</strong>: The <code>Also send to channel</code> thread option will be unselected for all thread replies.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td><p><strong>Group favorites</strong></p></td>
<td><p>Enabling this option groups favorite rooms together at the top of the left sidebar.</p></td>
</tr>
<tr class="even">
<td><p><strong>Enter key Behaviour</strong></p></td>
<td><p>Select the result of using the <code>Enter</code> key. The available options are:</p>
<ul>
<li><p><strong>Normal mode (send with Enter)</strong></p></li>
<li><p><strong>Alternative mode (send with Enter+Ctrl/Alt/Shift/CMD)</strong></p></li>
<li><p><strong>Desktop mode (only sends with enter on desktop)</strong></p></li>
</ul></td>
</tr>
<tr class="odd">
<td><p><strong>Offline Email Notifications</strong></p></td>
<td><p>Select when users should receive email notifications when they are offline.</p></td>
</tr>
<tr class="even">
<td><p><strong>New Room Notification</strong></p></td>
<td><p>Select the notification when a new room is created or joined.</p></td>
</tr>
<tr class="odd">
<td><p><strong>New Message Notification</strong></p></td>
<td><p>Select the notification for new messages.</p></td>
</tr>
<tr class="even">
<td><p><strong>Mute Focused Conversations</strong></p></td>
<td><p>When this option is enabled, no notifications are sent for focused/open conversations.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Master volume</strong></p></td>
<td><p>Controls the volume for all sounds coming from your workspace.</p></td>
</tr>
<tr class="even">
<td><p><strong>Notification volume</strong></p></td>
<td><p>Set the volume for message notifications, both for when the workspace is open or not.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Call ringer volume</strong></p></td>
<td><p>Set the volume for all incoming voice and video call notifications.</p></td>
</tr>
<tr class="even">
<td><p><strong>Send chat transcript via email</strong></p></td>
<td><p>If this option is enabled for Omnichannel, the transcript is always sent to contacts at the end of the conversation. This preference may be overridden by an admin setting.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Notify calendar events</strong></p></td>
<td><p>If this option is enabled, users are notified of calendar events. This setting can be used if you are using <a href="https://docs.rocket.chat/docs/outlook-calendar">Outlook Calendar</a> in your workspace.</p></td>
</tr>
<tr class="even">
<td><p><strong>Enable mobile ringing</strong></p></td>
<td><p>Enable this option to allow ringing on mobile for new calls.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Sidebar sections order</strong></p></td>
<td><p>As an admin, you can select and change the order of room categories displayed on the left-hand sidebar. The available options are:</p>
<ul>
<li><p><code>Incoming calls</code></p></li>
<li><p><code>Queued chats</code></p></li>
<li><p><code>Chats in progress</code></p></li>
<li><p><code>On hold</code></p></li>
<li><p><code>Unread</code></p></li>
<li><p><code>Favorites</code></p></li>
<li><p><code>Teams</code></p></li>
<li><p><code>Discussions</code></p></li>
<li><p><code>Channels</code></p></li>
<li><p><code>Direct messages</code></p></li>
<li><p><code>Conversations</code></p></li>
</ul></td>
</tr>
<tr class="even">
<td><p><strong>Accounts Default User Preferences Features Preview</strong></p></td>
<td><p>Displays all the feature preview settings selected by the user.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Restore defaults</strong></p></td>
<td><p>Click the button to return configurations to their default values.</p></td>
</tr>
</tbody>
</table>

------------------------------------------------------------------------

## Set user and room avatars {#set-user-and-room-avatars}

To access these settings, go to **Manage → Workspace → Settings → Accounts → Avatar**.

|                                             |                                                                                                                                                                                                                                |
|---------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Field                                       | Description                                                                                                                                                                                                                    |
| **Resize Avatars**                          | Enable this option to resize user avatars to a predefined size. This feature requires ImageMagick or GraphicsMagick installed on your server.                                                                                  |
| **Avatar Size**                             | The desired size (in pixels) after resizing the avatar. The default value is `200`.                                                                                                                                            |
| **Avatar External Provider URL**            | Set a URL from which avatars can be loaded. For example, `https://acme.com/api/v1/{username}`.                                                                                                                                 |
| **Room Avatar External Provider URL**       | The URL from where the room avatar is loaded. For example, `https://acme.com/api/v1/{roomId}`.                                                                                                                                 |
| **Avatar cache time**                       | This sets the duration (in seconds) for which the HTTP protocol is told to cache the avatar images. The default value is `3600`.                                                                                               |
| **Block Unauthenticated Access to Avatars** | When this option is enabled, this feature restricts unauthenticated users from accessing avatars.                                                                                                                              |
| **Set Default Avatar**                      | If this setting is enabled, Rocket.Chat tries to find a default avatar based on the user’s OAuth account. A user without an uploaded or OAuth avatar gets an initials avatar. Rocket.Chat doesn't fetch avatars from Gravatar. |

------------------------------------------------------------------------

## Configure iframe login page {#configure-iframe-login-page}

Iframe authentication in Rocket.Chat enables user authentication via your custom login page in your web application, rather than the Rocket.Chat login page. For iframe authentication configuration details, see [Configuring iFrame auth](/docs/configuring-iframe-auth).

If you have configured iframe, you can access the following settings from **Manage → Workspace → Settings → Accounts → Iframe**.

:::note

The login page can be created in any programming language or web framework.

:::

|                |                                                                                                                                                                                    |
|----------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Field          | Description                                                                                                                                                                        |
| **Enabled**    | Enable this option to authenticate users using your own login page instead of Rocket.Chat's login page via the [iframe integration](/docs/customize-and-embed-iframe-integration). |
| **Iframe URL** | Enter the URL of the page you want to show as the login page of your Rocket.Chat instance. The login page then communicates back to Rocket.Chat using `postMessage` API.           |
| **API URL**    | Enter the URL, which refers to the endpoint on the third-party system. This checks if the user is already logged in to that system.                                                |
| **API Method** | Specify the API (POST) method Rocket.Chat will use to submit information to the `API URL`.                                                                                         |

:::note

- If the user has already logged into the third-party system, the `API URL` should communicate to Rocket.Chat and return a JSON object containing either a `token` or `loginToken` property, otherwise (if the user is not already logged in) the `API URL` should return an empty body with the status `401`.

- Enabling Iframe Integration changes the login flow for the Rocket.Chat mobile applications (Android & iOS). When this setting is enabled, the mobile app will bypass the default login interface and attempt to load the authentication page within a WebView. For this process to work correctly, you must ensure that:

  - The Iframe setting is set to **Enabled**.

  - The **Iframe URL** is defined.

  - The **API URL** is defined.

:::

:::warning

If you enable iframe without defining valid URLs, the mobile app may close unexpectedly or fail to load the login screen, because the WebView has no valid target to render.

:::

------------------------------------------------------------------------

## Failed login attempt settings {#failed-login-attempt-settings}

To access these settings, go to **Manage → Workspace → Settings → Accounts → Failed Login Attempts**. These settings help you handle login attempts in your workspace.

|                                                          |                                                                                                                                                                                                                                                                                                                                                                        |
|----------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Field                                                    | Description                                                                                                                                                                                                                                                                                                                                                            |
| **Enable collect log in data**                           | When this option is enabled, it allows collecting data on failed login attempts.                                                                                                                                                                                                                                                                                       |
| **Block failed login attempts by Username**              | Enable this option to block failed login attempts with the username automatically.                                                                                                                                                                                                                                                                                     |
| **Amount of failed attempts before blocking user**       | Set the number of failed login attempts before automatically blocking the user. The default value is `10`.                                                                                                                                                                                                                                                             |
| **Duration of user block (in minutes)**                  | Set the duration of time (in minutes) for which the user is blocked, and the time in which the failed attempts can happen before the counter resets. After this time passes, the user is unblocked. The default value is `5`.                                                                                                                                          |
| **Block failed login attempts by IP**                    | Enable this option to block IP addresses after failed login attempts.                                                                                                                                                                                                                                                                                                  |
| **Amount of failed attempts before blocking IP address** | Set the number of failed login attempts before automatically blocking an IP address. The default value is `50`. You may want to set a higher number of allowed failed attempts per IP, especially if your users access the system from shared networks or dynamic IP addresses. This will prevent users from unintentionally locking themselves out of their accounts. |
| **Duration of IP address block (in minutes)**            | Set the duration of time (in minutes) for which an IP is blocked, and the time in which the failed attempts can happen before the counter resets. The default value is `5`.                                                                                                                                                                                            |
| **IP Whitelist**                                         | Enter a list of comma-separated IP addresses to be whitelisted.                                                                                                                                                                                                                                                                                                        |
| **Notify of failed login attempts**                      | When this option is enabled, a channel is notified of all failed login attempts.                                                                                                                                                                                                                                                                                       |
| **Channel to send the notifications**                    | Enter the channel to which the failed login attempts are sent. Make sure that the channel exists and enter the channel name without the `#` symbol.                                                                                                                                                                                                                    |

------------------------------------------------------------------------

## Login logs settings {#login-logs-settings}

To access these settings, go to **Manage → Workspace → Settings → Accounts → Login Logs**.

|                                                     |                                                                                                 |
|-----------------------------------------------------|-------------------------------------------------------------------------------------------------|
| Field                                               | Description                                                                                     |
| **Log (on console) failed login attempts**          | Enable this option to log all failed login attempts on the console.                             |
| **Show Username on failed login attempts logs**     | When this option is enabled, usernames are shown on the console for all failed login attempts.  |
| **Show UserAgent on failed login attempts logs**    | Enable this option to display the user agent on failed login attempts.                          |
| **Show Client IP on failed login attempts logs**    | Enable this option to display the client IP address on the console on any failed login attempt. |
| **Show Forwarded IP on failed login attempts logs** | Enable this option to display the forwarded IP on any failed login attempts.                    |

------------------------------------------------------------------------

## Configure user registration settings {#configure-user-registration-settings}

To access these settings, go to **Manage → Workspace → Settings → Accounts → Registration**.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="584"><p>Field</p></th>
<th data-colwidth="584"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="584"><p><strong>Send email to user when user is activated</strong></p></td>
<td data-colwidth="584"><p>Enable this option to send an email to the user after their account has been activated. Make sure that <a href="/rocketchat-docs-docusaurus/docs/configure-email">email</a> has been configured on your workspace. A new user account is activated once they log in to the workspace.</p></td>
</tr>
<tr class="even">
<td data-colwidth="584"><p><strong>Send email to user when user is deactivated</strong></p></td>
<td data-colwidth="584"><p>If this option is enabled, users receive an email after their account is deactivated. Make sure that <a href="/rocketchat-docs-docusaurus/docs/configure-email">email</a> has been configured on your workspace. Admins can deactivate users from the <a href="/rocketchat-docs-docusaurus/docs/manage-workspace-users">Users</a> tab.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="584"><p><strong>Default Username Prefix Suggestion</strong></p></td>
<td data-colwidth="584"><p>This is the prefix that is suggested when a user is creating a username. The default value is <code>user</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="584"><p><strong>Require Name For Signup</strong></p></td>
<td data-colwidth="584"><p>If this option is enabled, the user's name is required to create an account.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="584"><p><strong>Require Password Confirmation</strong></p></td>
<td data-colwidth="584"><p>If this option is enabled, the user has to enter their password twice when registering.</p></td>
</tr>
<tr class="even">
<td data-colwidth="584"><p><strong>Require email verification to login</strong></p></td>
<td data-colwidth="584"><p>Enable this option to allow only verified users to log in. Email verification can be done when a user creates an account. Admins can manually verify a user’s email from the <a href="/rocketchat-docs-docusaurus/docs/manage-workspace-users">Users</a> tab. Ensure SMTP is configured to enable this setting.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="584"><p><strong>Mark Email for External Accounts Verified</strong></p></td>
<td data-colwidth="584"><p>If this option is enabled, the email addresses of users who sign up through external services, such as OAuth or LDAP, are marked as verified automatically.</p></td>
</tr>
<tr class="even">
<td data-colwidth="584"><p><strong>Manually Approve New Users</strong></p></td>
<td data-colwidth="584"><p>If this option is enabled, new users must wait for a user with the <code>view-user-administration</code> permission to approve their account before using the workspace.</p>
<p>Admins can manage this on the <a href="/rocketchat-docs-docusaurus/docs/manage-workspace-users">Users</a> page (from the <strong>Pending</strong> tab).</p></td>
</tr>
<tr class="odd">
<td data-colwidth="584"><p><strong>Allowed Domains List</strong></p></td>
<td data-colwidth="584"><p>Enter a comma-separated list of email domains that are allowed.</p></td>
</tr>
<tr class="even">
<td data-colwidth="584"><p><strong>Blocked Domains List</strong></p></td>
<td data-colwidth="584"><p>Enter a comma-separated list of email domains that are not allowed to be used on the workspace.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="584"><p><strong>Blocked Username List</strong></p></td>
<td data-colwidth="584"><p>Enter a comma-separated list of usernames (case-insensitive) to be blocked.</p></td>
</tr>
<tr class="even">
<td data-colwidth="584"><p><strong>Use Default Blocked Domains List</strong></p></td>
<td data-colwidth="584"><p>Enable this option to block the email domains in the <a href="https://github.com/RocketChat/Rocket.Chat/blob/develop/apps/meteor/server/lib/defaultBlockedDomainsList.ts">default blocked domains list</a>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="584"><p><strong>Use DNS Domain Check</strong></p></td>
<td data-colwidth="584"><p>When this option is enabled, users cannot register with invalid domains.</p></td>
</tr>
<tr class="even">
<td data-colwidth="584"><p><strong>Registration Form</strong></p></td>
<td data-colwidth="584"><p>Select how the registration form is presented. The options are as follows:</p>
<ul>
<li><p><strong>Public</strong>: The form is made public, and anyone can access it.</p></li>
<li><p><strong>Disabled</strong>: The form is disabled, and users can not register through it.</p></li>
<li><p><strong>Secret URL</strong>: The form is only accessible using a specific URL.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="584"><p><strong>Registration Form Secret URL</strong></p></td>
<td data-colwidth="584"><p>Enter a string to be added to the secret URL. A random string is recommended for that. For example, <code>https://open.rocket.chat/register/[secret_hash]</code>. Copy this URL to share the form with anyone.</p></td>
</tr>
<tr class="even">
<td data-colwidth="584"><p><strong>Invite URL Type</strong></p></td>
<td data-colwidth="584"><p>The URL type can either be direct or through a proxy.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="584"><p><strong>Registration Form Link Replacement Text</strong></p></td>
<td data-colwidth="584"><p>Enter the text to be displayed in place of the registration form when it is disabled.</p></td>
</tr>
<tr class="even">
<td data-colwidth="584"><p><strong>Registration with Authentication Services</strong></p></td>
<td data-colwidth="584"><p>Enable this option to allow registration with third-party authentication services like Google or GitHub.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="584"><p><strong>Default Roles for Authentication Services</strong></p></td>
<td data-colwidth="584"><p>Enter the default roles (comma-separated values) that users are given when registering through authentication services.</p></td>
</tr>
<tr class="even">
<td data-colwidth="584"><p><strong>Default Roles for Users</strong></p></td>
<td data-colwidth="584"><p>Enter the default roles (comma-separated values) that users are given when registering through manual registration, including via API.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="584"><p><strong>Password Reset</strong></p></td>
<td data-colwidth="584"><p>Enable this option to allow users to reset their passwords.</p></td>
</tr>
<tr class="even">
<td data-colwidth="584"><p><strong>Custom Fields</strong></p></td>
<td data-colwidth="584"><p>Enter valid <code>JSON</code> key-value pairs of additional fields to be added during user registration. For details, see <a href="/rocketchat-docs-docusaurus/docs/custom-fields">Configure Custom Fields for Users</a>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="584"><p><strong>Restore defaults</strong></p></td>
<td data-colwidth="584"><p>Click the button to return configurations to their default values.</p></td>
</tr>
</tbody>
</table>

## Next steps {#next-steps}

To add your own fields to user profiles, see [Configure Custom Fields for Users](/docs/custom-fields). Then, to set rules for message editing, deleting, and link previews, see [Message Settings](/docs/message).
