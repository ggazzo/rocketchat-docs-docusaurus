---
title: "Access Your Workspace"
description: "Learn how to access your Rocket Chat workspace. Ensure secure messaging, collaboration, and resilience across devices."
slug: /docs/access-your-workspace
sidebar_position: 1
custom_edit_url: null
---

# Access Your Workspace
To access your Rocket.Chat workspace, you need the URL. If you don’t have a link yet, ask your IT or workspace administrator for your organization’s Rocket.Chat URL. You can use this link to access the workspace via a browser, desktop, or mobile app.

#### Web browser

1.  Open one of the supported [web browsers](/docs/minimum-requirements-for-client-apps).

2.  Enter the workspace URL in the browser's address bar, such as `https://open.rocket.chat`.

3.  After entering a valid Rocket.Chat workspace address, the login page is displayed. Enter your credentials to log in or click **Create an account** to register as a workspace member.

#### Desktop app

After you [download and install](/docs/desktop-mobile-apps) the Rocket.Chat desktop app for your operating system, connect it to your Rocket.Chat workspace.

## Connect your workspace {#connect-your-workspace}

1.  Open the Rocket.Chat desktop app.

2.  Enter your workspace server URL when prompted.

3.  Click **Connect**.

4.  On the login page, sign in with your existing credentials. If you don't have an account, click **Create an account** to register as a workspace member.

By default, connected workspaces appear as tabs at the top of the application, allowing you to switch between them. You can change this layout to a sidebar list or a title bar list in the [Desktop App Configuration settings](/docs/configure-desktop-app-settings).

## Connect additional workspaces {#connect-additional-workspaces}

When using a Rocket.Chat desktop application, you can connect to multiple Rocket.Chat workspaces.

To add another workspace:

1.  Click the ![Plus icon](/img/d360/image-1774998976682.png) **plus icon** next to the current workspace tab.

2.  Enter the server URL for the workspace you want to connect to.

3.  Click **Connect.**

4.  Follow the prompts to sign in or create a new account.

You can switch between connected workspaces using the tabs, sidebar, or title bar, depending on your selected layout.

## Manage connected workspaces {#manage-connected-workspaces}

Each connected workspace has a context menu with workspace-specific options.

To view these options, right-click the workspace from the sidebar, title bar, or tab. Alternatively, use *Shift+F10*. The following options are available:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="867">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="344"><p>Option</p></th>
<th data-colwidth="523"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="344"><p>Reload</p></td>
<td data-colwidth="523"><p>Refreshes the selected workspace without affecting other connected workspaces.</p></td>
</tr>
<tr class="even">
<td data-colwidth="344"><p>Force Reload</p></td>
<td data-colwidth="523"><p>Clears the workspace cache and reloads the entire workspace.</p>
<p>You’ll be prompted to choose to either keep or delete your current login session.</p>
<p>If you delete the session, you’ll be signed out and must sign in again with your credentials to access your workspace.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="344"><p>Copy URL</p></td>
<td data-colwidth="523"><p>Copies the URL of the current page in the workspace.</p></td>
</tr>
<tr class="even">
<td data-colwidth="344"><p>Mute workspace</p></td>
<td data-colwidth="523"><p>Mutes or unmutes audio playing from the selected workspace.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="344"><p>Open DevTools</p></td>
<td data-colwidth="523"><p>Opens the browser developer tools for the selected workspace.</p></td>
</tr>
<tr class="even">
<td data-colwidth="344"><p>Server Info</p></td>
<td data-colwidth="523"><p>Displays information about the connected server, including its version, URL, and supported versions. This option is available only when Help &gt; Developer mode is enabled from the menu bar.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="344"><p>Remove</p></td>
<td data-colwidth="523"><p>Disconnects and removes the workspace from the desktop app. To access it again, you must add the workspace and sign in again.</p></td>
</tr>
<tr class="even">
<td data-colwidth="344"><p>Add workspace</p></td>
<td data-colwidth="523"><p>Connect an additional Rocket.Chat workspace.</p></td>
</tr>
</tbody>
</table>

#### Mobile app

1.  [Download](https://www.rocket.chat/download-apps) and install the Rocket.Chat app compatible with your mobile operating system.

2.  Open the app. If this is your first time using the mobile app, the workspace connect screen will be displayed.

3.  Click **Join a workspace**.

4.  Enter a valid workspace address and click **Connect**.

5.  After entering a valid Rocket.Chat workspace address, click **Login**.

6.  Enter your credentials to log in or click **Create an account** to become a workspace member.

To add another workspace that you are already part of, follow these steps:

1.  Click the title of your current workspace.

2.  Click **Add workspace**.

3.  Enter the workspace URL. Select Apply your certificate if you have an SSL certificate on your device. For details, see [Supporting SSL for development on Rocket.Chat](/docs/supporting-ssl-for-development-on-rocketchat).

4.  Click **Connect** to log in to the workspace using your credentials.

:::note

If you don’t have a Rocket.Chat workspace yet, refer to the [Deployment documentation](https://docs.rocket.chat/docs/deploy-rocketchat) to learn about your options.

:::

## Login options {#login-options}

According to your workspace configuration, you can log in in one of the following ways:

- Using email address or username with password.

- Using SSO to log in with third-party credentials, such as Google or Microsoft.

- Additionally, you may need to enter 2FA codes while logging in using apps like Google Authenticator or Microsoft Authenticator.

## Register an account {#register-an-account}

If you don’t have an account set up, you can register as a user in one of the following ways:

- **Manual registration**: Provide your name, email, username, and password, and confirm the password. Some workspaces may require email verification. The registration credentials may vary based on the workspace configurations. Contact your workspace administrator if you're unsure of how to register your account.

- **OAuth registration**: If your workspace has enabled OAuth services (such as GitHub or Google), you can use your account from those supported services to register and access the workspace. Once you have completed a successful registration, proceed to select a unique username.

:::note

Your username serves as a unique identifier for others to direct message or mention you within the workspace. It differs from your display name and must be unique within the workspace, while display names can be duplicated.

:::

## Reset your password {#reset-your-password}

If you have forgotten your password, click **Forgot your password?** and enter the email address associated with your account. You will receive further instructions in your email inbox. Alternatively, contact your workspace administrator for assistance.

If you want to change your current password, follow these steps:

1.  Log in to your workspace using your credentials.

2.  Click your user icon and select **Profile** from the drop-down menu.

3.  Enter the new password in the **New password** and **Confirm password** fields.

4.  Click **Save changes**. Now you can log in with your new password.

Note that your administrator may have disabled the option to change passwords. In that case, you must contact your administrator.

------------------------------------------------------------------------

## FAQs {#faqs}

<details>
<summary>I'm having trouble logging in to my Rocket.Chat workspace. What should I do?</summary>

If you're unable to log in:

1.  Check that your **workspace URL, email or username, and password** are entered correctly.

2.  If you forgot your password, see [Reset your password](/docs/access-your-workspace#reset-your-password).

3.  If you still can’t log in, contact your **workspace administrator** for help.

</details>

<details>
<summary>Can I access Rocket.Chat offline?</summary>

Rocket.Chat requires an internet connection for real-time messaging. However, previously loaded messages may still be available offline due to local caching, depending on your browser or app settings.

</details>
