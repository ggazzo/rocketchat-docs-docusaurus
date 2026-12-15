---
title: "Custom OAuth Setup"
slug: /docs/custom-oauth-setup
sidebar_position: 6
custom_edit_url: null
---

# Custom OAuth Setup
![](/img/d360/Premium%2813%29.svg)

:::warning

From Rocket.Chat 9.0.0, Custom OAuth is available on Starter workspaces and on all premium plans (Commercial, Government, and Defense). It is not available on Community workspaces. See [Our Plans](/docs/our-plans) for details.

Custom OAuth works only if your workspace license includes the Custom OAuth module (`oauth-enterprise`). If your workspace is on a legacy plan, such as Pro, contact Rocket.Chat Support to confirm that your license includes it.

:::

You can allow users to sign in to your Rocket.Chat workspace using their [Auth0](https://auth0.com/) accounts. Auth0 is an identity platform that provides authentication, single sign-on, and user management for web and mobile applications.

This guide shows how to set up a custom OAuth integration between Auth0 and Rocket.Chat.

## Prerequisites {#prerequisites}

Before setting up Auth0 custom OAuth, you need:

- An [Auth0 account](https://auth0.com/signup)

- Admin access to your [Rocket.Chat](http://Rocket.Chat) workspace

- The **Add OAuth service** permission, which the Admin role holds

## Set up Auth0 {#set-up-auth0}

To use Auth0 as a sign-in method, you first need to create an Auth0 application and gather its credentials.

### Create an Auth0 application {#create-an-auth0-application}

1.  Log in to your [Auth0 dashboard](https://manage.auth0.com/).

2.  Go to **Applications → Applications → Create Application**.

3.  Enter the app details:

    - **Name**: A name for your application, for example, `RocketChat`

    - **Application type**: Select **Regular Web Applications**

4.  Click **Create**.

5.  After Auth0 creates the app, open its **Settings** tab and copy the **Domain**, **Client ID**, and **Client Secret**. You will need these values to configure the integration in Rocket.Chat.

![](/img/d360/image%28326%29.png)

### Configure Application URIs {#configure-application-uris}

In your Auth0 application **Settings**, scroll to **Application URIs** and fill in the following fields. Replace `<your-rocketchat-domain>` with your Rocket.Chat workspace URL and `<oauth-name>` with the unique name you will give your custom OAuth integration in Rocket.Chat.

|                           |                                                        |
|---------------------------|--------------------------------------------------------|
| Field                     | Value                                                  |
| **Application Login URI** | `https://<your-rocketchat-domain>/login`               |
| **Allowed Callback URLs** | `https://<your-rocketchat-domain>/_oauth/<oauth-name>` |
| **Allowed Logout URLs**   | `https://<your-rocketchat-domain>/`                    |
| **Allowed Web Origins**   | `https://<your-rocketchat-domain>/`                    |

For example, if your workspace URL is `https://test.rocket.chat` and your OAuth name is `testcustom`, the callback URL is `https://test.rocket.chat/_oauth/testcustom`.

Click **Save Changes** at the bottom of the page.

:::warning

- **Copy the Callback URL from Rocket.Chat after you create the custom OAuth integration, then paste it into your Auth0 app settings as the Allowed Callback URL.**

- **If the callback URLs do not match exactly, sign-in will fail.**

:::

------------------------------------------------------------------------

## Create custom OAuth {#create-custom-oauth}

To create a custom authentication method in your [Rocket.Chat](http://Rocket.Chat) workspace:

1.  Go to **Manage** → **Workspace** → **Settings** → **OAuth**.

2.  Click **Add custom OAuth**.

3.  In the **Add custom OAuth** dialog, enter a unique name in the **Custom OAuth name** field, for example, `testcustom`. This name is used to build the Callback URL.

4.  Click **Add**. The message **Custom OAuth has been added** appears.

5.  Reload your browser tab. The new section appears in the OAuth settings only after the reload, titled **Custom OAuth: \<name\>** with **Enable** turned off. Rocket.Chat removes hyphens from the name and capitalizes its first letter. For example, `test-custom` appears as **Custom OAuth: Testcustom**.

6.  After creating the new integration, Rocket.Chat displays the **Callback URL** at the top of the configuration panel. For example, `https://<your-rocketchat-domain>/_oauth/testcustom`. Copy this value and paste it into your Auth0 app as the **Allowed Callback URL**.

### Configure custom OAuth {#configure-custom-oauth}

In your workspace, enable the custom OAuth and set the following fields:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="589"><p>Field</p></th>
<th data-colwidth="589"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="589"><p><strong>Enable</strong></p></td>
<td data-colwidth="589"><p>Toggle on to activate this OAuth integration.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>URL</strong></p></td>
<td data-colwidth="589"><p>Enter your Auth0 domain as a full URL, in the format <code class="sourceCode mandoc">https://&lt;your-auth0-domain&gt;</code>. For example, in the case of <code class="sourceCode mandoc">https://mycompany.us.auth0.com</code>, do not include a trailing slash or any path. Rocket.Chat appends the <strong>Token path</strong>, <strong>Identity path</strong>, and <strong>Authorize path</strong> to this base URL.</p>
<p>From Rocket.Chat 9.1.0, you can also enter a full URL instead of a path in the <strong>Token path</strong> and <strong>Authorize path</strong> fields.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Token path</strong></p></td>
<td data-colwidth="589"><p>Enter <code class="sourceCode mandoc">/oauth/token</code>. This is Auth0's token endpoint.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Token sent via</strong></p></td>
<td data-colwidth="589"><p>Defines how the client credentials are sent to the token endpoint. The options are:</p>
<ul>
<li><p><strong>Payload</strong>: Sends credentials in the request body.</p></li>
</ul>
<ul>
<li><p><strong>Header</strong>: Sends credentials in the HTTP Authorization header.</p></li>
</ul>
<p>For Auth0, leave the default value <strong>Payload</strong>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Identity token sent via</strong></p></td>
<td data-colwidth="589"><p>Defines how the access token is sent when Rocket.Chat requests the user identity. The options are:</p>
<ul>
<li><p><strong>Same as "token sent via"</strong>: Uses the same method selected in the <strong>Token sent via</strong> field.</p></li>
<li><p><strong>Header</strong>: Sends the token in the HTTP Authorization header.</p></li>
<li><p><strong>Payload</strong>: Sends the token in the request body.</p></li>
</ul>
<br />
&#10;<p>For Auth0, leave the default value <strong>Same as "token sent via"</strong>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Identity path</strong></p></td>
<td data-colwidth="589"><p>The user info endpoint path. The default value <code class="sourceCode mandoc">/me</code> works with Auth0. Leave the default. If the default does not return user profile data in your tenant, change it to <code class="sourceCode mandoc">/userinfo</code>, the standard Auth0 OIDC endpoint.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Authorize path</strong></p></td>
<td data-colwidth="589"><p>The authorization endpoint path. The default value <code class="sourceCode mandoc">/oauth/authorize</code> is correct for Auth0. Leave the default.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Scope</strong></p></td>
<td data-colwidth="589"><p>The OAuth scopes requested from Auth0. The default value <code class="sourceCode mandoc">openid</code> is the minimum required. To request additional user profile claims and group information, change it to <code class="sourceCode mandoc">openid email profile</code>. To sync roles and groups, you may also need to add custom scopes configured in your Auth0 tenant.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Param name for access token</strong></p></td>
<td data-colwidth="589"><p>The parameter name used to send the access token. The default value <code class="sourceCode mandoc">access_token</code> is correct for Auth0. Leave the default.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Id</strong></p></td>
<td data-colwidth="589"><p>Enter the <strong>Client ID</strong> value from your Auth0 application settings.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Secret</strong></p></td>
<td data-colwidth="589"><p>Enter the <strong>Client Secret</strong> value from your Auth0 application settings.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Login style</strong></p></td>
<td data-colwidth="589"><p>Defines how the Auth0 login screen is displayed. The options are:</p>
<ul>
<li><p><strong>Redirect</strong>: Redirects the user to Auth0 and back.</p></li>
<li><p><strong>Popup</strong>: Opens the Auth0 login in a popup window.</p></li>
<li><p><strong>Default</strong>: Uses the Rocket.Chat default behavior.</p></li>
</ul>
<br />
&#10;<p>For Auth0, leave the default value <strong>Popup</strong>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Button text</strong></p></td>
<td data-colwidth="589"><p>The text displayed on the login button. The default value is <code class="sourceCode mandoc">Custom OAuth</code>. Change it to something more descriptive, for example, <code class="sourceCode mandoc">Login with Auth0</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Button text color</strong></p></td>
<td data-colwidth="589"><p>The color of the login button text in hex format. The default value is <code class="sourceCode mandoc">#FFFFFF</code>. Change it if you want the text to match your branding.</p>
<p>@@ADM_OPEN warning@@</p>
<p>Changing the colors may result in non-compliance with <a href="https://www.w3.org/TR/WCAG21/">WCAG (Web Content Accessibility Guidelines)</a> requirements. Ensure that the new colors meet the recommended contrast and readability standards to maintain accessibility for all users.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Button color</strong></p></td>
<td data-colwidth="589"><p>The background color of the login button in hex format. The default value is <code class="sourceCode mandoc">#1d74f5</code>. Change it if you want the button to match your branding.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Key field</strong></p></td>
<td data-colwidth="589"><p>Select the field that uniquely identifies users between Auth0 and Rocket.Chat. The options are:</p>
<ul>
<li><p><strong>Username</strong>: Matches users by their preferred username.</p></li>
<li><p><strong>Email</strong>: Matches users by their email address.</p></li>
</ul>
<br />
&#10;<p>For Auth0, leave the default value <strong>Username</strong>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Username field</strong></p></td>
<td data-colwidth="589"><p>The claim key from the Auth0 user info response that contains the username. The default value <code class="sourceCode mandoc">preferred_username</code> is correct for Auth0. Leave the default.</p>
<p>From Rocket.Chat 9.1.0, when a user signs in with this provider for the first time, the username from this claim must match the <strong>UTF8 usernames validation</strong> setting in <strong>Manage → Workspace → Settings → General → UTF8</strong>. If it doesn't match, the sign-in fails and Rocket.Chat doesn't create the account.</p>
<p>The default value, <code class="sourceCode mandoc">[0-9a-zA-Z-_.]+</code>, doesn't accept the <code class="sourceCode mandoc">@</code> character. To accept email addresses as usernames, widen the regular expression, for example to <code class="sourceCode mandoc">[0-9a-zA-Z-_.@]+</code>. See <a href="/rocketchat-docs-docusaurus/docs/general#utf8-settings2">General Settings</a> for details.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Email field</strong></p></td>
<td data-colwidth="589"><p>The claim key that contains the user email. The default value <code class="sourceCode mandoc">email</code> is correct for Auth0. Leave the default.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Name field</strong></p></td>
<td data-colwidth="589"><p>The claim key that contains the user's display name. The default value <code class="sourceCode mandoc">name</code> is correct for Auth0. Leave the default.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Avatar field</strong></p></td>
<td data-colwidth="589"><p>Enter the claim key that contains the user's avatar URL. Auth0 typically returns a <code class="sourceCode mandoc">picture</code> claim. Leave blank if not used.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Roles/groups field name</strong></p></td>
<td data-colwidth="589"><p>The claim key in the user info response that contains the user's roles. The default value <code class="sourceCode mandoc">roles</code> works if your Auth0 tenant is configured to return a <code class="sourceCode mandoc">roles</code> claim. The exact claim name depends on how your Auth0 tenant is configured. See <a href="https://auth0.com/docs/secure/tokens/json-web-tokens/create-custom-claims">Auth0 documentation on custom claims</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Roles/groups field for channel mapping</strong></p></td>
<td data-colwidth="589"><p>Enter the claim key in the user info response that contains the groups used for channel mapping. For example, <code class="sourceCode mandoc">groups</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>User data group map</strong></p></td>
<td data-colwidth="589"><p>Enter the default group name to assign to users if no group claim is returned. For example, <code class="sourceCode mandoc">rocket.cat</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Map roles/groups to channels</strong></p></td>
<td data-colwidth="589"><p>Toggle on to automatically add users to Rocket.Chat channels based on the <strong>OAuth group channel map</strong>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Merge roles from SSO</strong></p></td>
<td data-colwidth="589"><p>Toggle on to merge roles from Auth0 with the user's existing Rocket.Chat roles. When off, Auth0 roles replace existing roles on each login.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Roles to sync</strong></p></td>
<td data-colwidth="589"><p>Available only when <strong>Merge roles from SSO</strong> is on. Enter a comma-separated list of OAuth roles to sync on user login and creation. Leave blank to sync all roles.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Merge users</strong></p></td>
<td data-colwidth="589"><p>Toggle on to merge OAuth users with existing Rocket.Chat users when the <strong>Key field</strong> matches.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Merge users from distinct services</strong></p></td>
<td data-colwidth="589"><p>Available only when <strong>Merge users</strong> is on. Toggle on to allow merging users from this OAuth service with existing users from other OAuth services, when the <strong>Key field</strong> matches.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Show button on login page</strong></p></td>
<td data-colwidth="589"><p>Toggle on to display the Auth0 login button on the Rocket.Chat login page.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>OAuth group channel map</strong></p></td>
<td data-colwidth="589"><p>Enter a JSON object that maps Auth0 group names to <a href="http://Rocket.Chat">Rocket.Chat</a> channel names. For example:</p>
<pre data-language="bash"><code>{
    &quot;rocket-admin&quot;: &quot;admin&quot;,
    &quot;tech-support&quot;: &quot;support&quot;
}</code></pre>
<p>Users in the <code class="sourceCode mandoc">rocket-admin</code> group are added to the <code class="sourceCode mandoc">admin</code> channel, and users in the <code class="sourceCode mandoc">tech-support</code> group are added to the <code class="sourceCode mandoc">support</code> channel.</p></td>
</tr>
</tbody>
</table>

Click **Save changes**.

After you save, click **Refresh OAuth services**. The login button with the text you configured under **Button text**, for example, `Login with Auth0`, appears on the workspace sign-in screen. Users can then sign in with their Auth0 accounts.

![](/img/d360/image%28328%29.png)

If you turn off **Enable** for this integration and click **Save changes**, Rocket.Chat removes its button from the sign-in screen without a server restart.
