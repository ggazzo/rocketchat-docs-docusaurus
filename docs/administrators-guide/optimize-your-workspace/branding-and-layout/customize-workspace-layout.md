---
title: "Customize Workspace Layout"
description: "Customise the layout of Rocket Chat. Ensure accessible, secure, and user-friendly communications."
slug: /docs/customize-workspace-layout
sidebar_position: 1
custom_edit_url: null
---

# Customize Workspace Layout
The **Layout** settings let you personalize how your Rocket.Chat workspace looks and behaves. You can edit home page content, customize the login page, run custom JavaScript for specific user events, apply custom CSS, and configure user interface options.

## Access the Layout settings {#access-the-layout-settings}

You can reach the Layout settings in two ways:

- From the admin menu, go to **Manage → Workspace → Settings → Layout**.

- From the workspace home screen, click **Customize** in the top right. This opens the Layout settings directly.

The settings are organized into six collapsible sections: **Custom scripts**, **Home page content**, **Login**, **Room header**, **Custom CSS**, and **User interface**. Each section is described below in the order it appears in the UI.

Each script and CSS field includes a **Full screen** button for easier editing of longer code.

------------------------------------------------------------------------

## Custom scripts {#custom-scripts1}

The **Custom scripts** section lets you execute JavaScript in response to specific events in the workspace. The following settings are available:

|                                        |                                                                                                    |
|----------------------------------------|----------------------------------------------------------------------------------------------------|
| Field                                  | Description                                                                                        |
| **Custom script for logout flow**      | Define a script that runs during the logout flow for all users.                                    |
| **Custom script for logged out users** | Define a script that runs for any user who is not logged in, such as visitors on the login screen. |
| **Custom script for logged in users**  | Define a script that runs for any logged-in user, for example, every time they enter the chat.     |

For example, the following script triggers a `Welcome` alert when a logged-in user opens the `/home` route:

```
if(window.location.pathname == '/home'){
    alert("Welcome")
}
```

The following screenshot shows the result of the script:

![Welcome alert shown on the home page](/img/d360/image%28327%29.png)

:::warning

Custom scripts that call the Meteor client API, such as `Meteor.userId()`, fail with `TypeError: Meteor.userId is not a function`. Rewrite these scripts to read the user from local storage and call the REST API, as shown below.

:::

### Get the logged-in user in a custom script {#get-the-logged-in-user-in-a-custom-script}

To identify the logged-in user in **Custom script for logged in users**, read the user ID and the authentication token from the browser's local storage. They are stored under the `Meteor.userId` and `Meteor.loginToken` keys. If [Forget user session on window close](/docs/accounts) is enabled, they are stored in session storage instead. Send them in the `X-User-Id` and `X-Auth-Token` headers of your REST API requests to the workspace.

For example, the following script gets the logged-in user's details from the `/api/v1/me` endpoint and writes the username to the browser console:

```
(async () => {
    const userId = localStorage.getItem('Meteor.userId');
    const authToken = localStorage.getItem('Meteor.loginToken');
    const response = await fetch('/api/v1/me', {
        headers: { 'X-User-Id': userId, 'X-Auth-Token': authToken }
    });
    const user = await response.json();
    console.log(user.username);
})();
```

For details on authenticated requests, see [Authenticate a REST Client](https://docs.rocket.chat/v1-api/apidocs/authenticate-a-rest-client).

------------------------------------------------------------------------

## Home page content {#home-page-content1}

This section lets you change the content of your workspace home page.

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
<td><p><strong>Home Title</strong></p></td>
<td><p>Enter the title displayed at the top of the workspace home screen.</p></td>
</tr>
<tr class="even">
<td><p><strong>Show home page button on sidebar header</strong></p></td>
<td><p>Enable this setting to display the <strong>Home</strong> button on your workspace's navigation menu.</p>
<p><img src="/rocketchat-docs-docusaurus/img/d360/image%28300%29.png" alt="Home button in the sidebar header" /></p></td>
</tr>
<tr class="odd">
<td><p><strong>Content block</strong></p></td>
<td><p>Enter the custom content displayed on the home page. The content may be placed inside a white block or, on a Premium plan, take up all the available space on the home page.</p></td>
</tr>
<tr class="even">
<td><p><strong>Show custom content to homepage</strong> <img src="/rocketchat-docs-docusaurus/img/d360/Premium%286%29.svg" alt="Premium" /></p></td>
<td><p>Enable this setting to display the custom content from the <strong>Content block</strong> field on the home page.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Show custom content only</strong></p></td>
<td><p>Enable this setting to hide all other content blocks on the home page. This can be enabled only when <strong>Show custom content to homepage</strong> is also enabled.</p></td>
</tr>
<tr class="even">
<td><p><strong>Terms of Service</strong></p></td>
<td><p>Enter the terms of service for your workspace. Also accessible at <code>Your-Server-URL/terms-of-service</code>. This is shown by default as a link on the workspace's login page.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Login Terms</strong></p></td>
<td><p>Enter the terms users must accept before they log in. The login terms are displayed on the login page.</p></td>
</tr>
<tr class="even">
<td><p><strong>Privacy Policy</strong></p></td>
<td><p>Enter your server's privacy policy. Also accessible at <code>Your-Server-URL/privacy-policy</code>. This is shown by default as a link on the workspace's login page.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Legal Notice</strong></p></td>
<td><p>Enter the legal notice for your server. Also accessible at <code>Your-Server-URL/legal-notice</code>. By default, this screen is reached through links on the login page.</p></td>
</tr>
<tr class="even">
<td><p><strong>Side Navigation Footer - Dark Theme</strong></p></td>
<td><p>Provide the logo or text shown at the bottom left of the sidebar in dark mode. The footer size is 260 x 70px. For better consistency, use images uploaded in your workspace assets. For details, see <a href="/rocketchat-docs-docusaurus/docs/assets">Manage Workspace Assets</a>.</p>
<p><img src="/rocketchat-docs-docusaurus/img/d360/image%28224%29.png" alt="Side navigation footer in dark mode" /></p></td>
</tr>
<tr class="odd">
<td><p><strong>Side Navigation Footer</strong></p></td>
<td><p>Provide the logo or text shown at the bottom left of the sidebar in light mode. Same dimensions and recommendations as <strong>Side Navigation Footer - Dark Theme</strong>.</p></td>
</tr>
</tbody>
</table>

------------------------------------------------------------------------

## Login {#login1}

Customize your workspace's login page.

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
<td><p><strong>Hide Logo</strong> <img src="/rocketchat-docs-docusaurus/img/d360/Premium%286%29.svg" alt="Premium" /></p></td>
<td><p>Enable this setting to hide the Rocket.Chat logo on the login page.</p></td>
</tr>
<tr class="even">
<td><p><strong>Hide Title</strong> <img src="/rocketchat-docs-docusaurus/img/d360/Premium%286%29.svg" alt="Premium" /></p></td>
<td><p>Enable this setting to hide the title on the login page.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Hide "Powered by"</strong> <img src="/rocketchat-docs-docusaurus/img/d360/Premium%286%29.svg" alt="Premium" /></p></td>
<td><p>Enable this setting to hide the <strong>Powered by</strong> watermark on the login page.</p></td>
</tr>
<tr class="even">
<td><p><strong>Login Template</strong> <img src="/rocketchat-docs-docusaurus/img/d360/Premium%286%29.svg" alt="Premium" /></p></td>
<td><p>Select the orientation of the login page layout. The options are <code>Horizontal</code> and <code>Vertical</code>. The following screenshot shows the <strong>Horizontal</strong> template:</p>
<p><img src="/rocketchat-docs-docusaurus/img/d360/image%28226%29.png" alt="Horizontal login template" /></p>
<p>The following screenshot shows the <strong>Vertical</strong> template:</p>
<p><img src="/rocketchat-docs-docusaurus/img/d360/image-1754639508936.png" alt="Vertical login template" /></p>
<p>For screen sizes less than 1440px, the display remains in the vertical format.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Show Default Login Form</strong></p></td>
<td><p>Enable this setting to display the default login form. If disabled, the login fields are not displayed. You can disable this setting if you want to use an <a href="/rocketchat-docs-docusaurus/docs/authentication">identity provider</a>.</p></td>
</tr>
</tbody>
</table>

:::warning

If you disable the **Show Default Login Form** option, the login fields are not displayed and you cannot log in with your username/email and password. To re-enable the login form, use one of these methods.

**Method 1: Environment variable**

Update your environment variable file by adding `OVERWRITE_SETTING_Accounts_ShowFormLogin=true`. For details, see [Manage Settings Using Environmental Variables](/docs/manage-settings-using-environmental-variables).

**Method 2: MongoDB shell**

- Connect to your Mongo shell and switch to the Rocket.Chat database:

  ```
  use rocketchat
  ```

- Check the current value of the setting:

  ```
  db.rocketchat_settings.findOne({"_id": "Accounts_ShowFormLogin"})
  ```

- Enable the form again:

  ```
  db.rocketchat_settings.updateOne({"_id": "Accounts_ShowFormLogin"}, {$set: {'value': true}})
  ```

:::

------------------------------------------------------------------------

## Room header {#room-header}

Control which actions appear in the room header toolbox, their order, and how many stay visible before the rest collapse into the kebab menu (⋮).

:::note

This section appears only when **Allow Feature Preview** is enabled for the workspace.

:::

|                         |                                                                                                                                                                                                                                                                                                                                                            |
|-------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Field                   | Description                                                                                                                                                                                                                                                                                                                                                |
| **Room Toolbox Layout** | A JSON array that defines the header toolbox layout for public channels, private channels, and direct messages. It takes effect only for users who have enabled the **Room Toolbox Layout** feature preview. For the JSON schema, field reference, and validation rules, see [Customize the Room Header Toolbox](/docs/customize-the-room-header-toolbox). |

------------------------------------------------------------------------

## Custom CSS {#custom-css}

In the **Custom CSS** section, you can define custom CSS to modify your workspace's appearance. For the available classes and colors, see [Customizing Colors](/docs/customizing-colors). For a consistent user experience, use the variables outlined in that guide. After saving the CSS changes, refresh the page to view the changes to the workspace.

For example, the following CSS snippet changes the color of buttons and secondary elements in rooms and settings:

```
* {
--rcx-color-button-background-primary-default: #004744;
--rcx-color-button-background-primary-hover: #008079;
--rcx-color-button-background-primary-press: #00756F;
--rcx-color-button-background-primary-focus: #00A59D;
--rcx-color-button-background-primary-keyfocus: #004744;
--rcx-color-button-background-primary-disabled: #B8FFFB;

--rcx-color-button-background-secondary-hover: #008079;
--rcx-color-button-background-secondary-press: #00756F;
--rcx-color-button-background-secondary-focus: #004744;
--rcx-color-button-background-secondary-keyfocus: #004744;
}
```

The following screenshot shows how a room looks with the CSS customization applied to primary and secondary elements, including hover and press states:

![Room with custom button colors applied](/img/d360/image%28299%29.png)

:::warning

- Customizing the user interface (UI) colors can significantly impact contrast, potentially leading to your UI not meeting [WCAG](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG) standards. Any color changes you make will apply to all color themes (light, dark, and custom themes).

- While many UI elements can be customized, we strongly recommend focusing your color changes on buttons only, as this keeps your brand colors without disrupting the user experience. Test the changes on a development workspace first.

:::

------------------------------------------------------------------------

## User interface {#user-interface1}

Define the user interface behavior for your workspace. These settings depend on your workspace's [Accounts](/docs/accounts) and [General](/docs/general) settings.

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
<td><p><strong>Display Roles</strong></p></td>
<td><p>Enable this setting to display user roles beside usernames in messages.</p></td>
</tr>
<tr class="even">
<td><p><strong>Group channels by type</strong></p></td>
<td><p>Enable this setting to group channels by category (<strong>Channel</strong>, <strong>Private Room</strong>, <strong>Direct Message</strong>, or <strong>Discussion</strong>) on the left sidebar.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Use Full Name Initials to Generate Default Avatar</strong></p></td>
<td><p>Enable this setting to generate default avatars from the user's full name instead of the username. Changes may take some time to reflect for existing users.</p>
<p>For example, if the username is <code>blue.ducks</code> and the full name is <code>Nate Richards</code>, the default avatar displays <code>BD</code> by default. With this setting enabled, it displays <code>NR</code> instead.</p></td>
</tr>
<tr class="even">
<td><p><strong>Use Real Name</strong></p></td>
<td><p>Enable this setting to display full names in messages instead of usernames.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Number of users' autocomplete suggestions</strong></p></td>
<td><p>Enter the number of autocomplete suggestions shown when tagging a user with the <code>@</code> symbol.</p>
<p>For example, if you set the value to <code>2</code>, a maximum of two users is suggested when you begin tagging (excluding additional users that may also be suggested based on your recent chats).</p></td>
</tr>
<tr class="even">
<td><p><strong>Unread Counter Style</strong></p></td>
<td><p>Select how unread message counters are displayed. The options are:</p>
<ul>
<li><p><strong>Different style for user mentions</strong>: The notification counter looks different for regular messages and user mentions.</p></li>
<li><p><strong>Same style for mentions</strong>: The notification counter looks the same for regular messages and user mentions.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td><p><strong>Allow Special Characters in Room Names</strong></p></td>
<td><p>Enable this setting to allow special characters such as <code>! @ # $ % ^ &amp; *</code> in room names. This setting does not affect the <a href="https://docs.rocket.chat/v1-api/apidocs/get-room-information">room display name</a>.</p></td>
</tr>
<tr class="even">
<td><p><strong>Show top navbar in embedded layout</strong></p></td>
<td><p>Enable this setting to display the top navigation bar in an <a href="/rocketchat-docs-docusaurus/docs/embedded-layout">embedded layout</a>.</p></td>
</tr>
</tbody>
</table>

## Next steps {#next-steps}

To choose which actions appear in the room header and in what order, see [Customize the Room Header Toolbox](/docs/customize-the-room-header-toolbox).
