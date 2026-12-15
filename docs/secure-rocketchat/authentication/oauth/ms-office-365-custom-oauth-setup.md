---
title: "MS Office 365 Custom OAuth Setup"
description: "Configure custom OAuth with Office 365 in Rocket Chat. Enable secure login and compliance for enterprise communications."
slug: /docs/ms-office-365-custom-oauth-setup
sidebar_position: 5
custom_edit_url: null
---

# MS Office 365 Custom OAuth Setup
![](/img/d360/Premium%2814%29.svg)

:::warning

From Rocket.Chat 9.0.0, Custom OAuth is available on Starter workspaces and on all premium plans (Commercial, Government, and Defense). It is not available on Community workspaces. See [Our Plans](/docs/our-plans) for details.

:::

In addition to the OAuth methods that Rocket.Chat provides for user authentication, you can also choose to set up a custom OAuth method.

This guide shows how to set up a custom OAuth integration between Microsoft accounts and Rocket.Chat. This is achieved with [Microsoft Entra ID](https://www.microsoft.com/en-us/security/business/identity-access/microsoft-entra-id) (formerly called Azure Active Directory), which is an identity service by Microsoft that provides single sign-on and other authentication methods. You can also define conditional access policies and role-based permissions.

## Prerequisites {#prerequisites}

- An account on the [Azure portal](https://portal.azure.com/).

- An Azure Active Directory web application (Microsoft identity platform).

- An application ID and client secret.

  - If you don't have an app, log in to the Azure Portal and go to the **Microsoft Entra ID** section.

  - Create a new [App Registration](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app).

  - Fill in the details. You will get the redirect URI from your Rocket.Chat workspace when you [Create Custom O365 OAuth](/docs/ms-office-365-custom-oauth-setup#create-custom-o365-oauth).

  - After registering your new app, note the **Application (client) ID** and the **Directory (tenant) ID**. You will need these values to configure the integration in Rocket.Chat.

  - On your new app's page, go to the **Certificates and Secret** tab to create a **New client secret**. Make sure you note the secret value.

## Create custom OAuth {#create-custom-oauth}

To create a custom authentication method in your Rocket.Chat workspace, follow these steps:

1.  Go to **Manage → Workspace** → **Settings** → **OAuth**.

2.  Click on **Custom OAuth** and enter a name for the new OAuth integration.

3.  After creating the new integration, you are given the **Callback URL**. For example, `https://<your-domain>/_oauth/ms365`. Enter this as the redirect URI when you are creating your Azure app.

4.  You will also need to fill in other configuration fields.

## Configure custom OAuth {#configure-custom-oauth}

In your workspace, enable the custom OAuth and set the following fields as per your requirements:

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="365"><p>Field</p></th>
<th data-colwidth="365"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="365"><p><strong>URL</strong></p></td>
<td data-colwidth="365"><p>Enter the URL in the format <code>https://login.microsoftonline.com/{tenant ID}</code>. You can get the tenant ID from your Azure application overview. For details, refer to Microsoft’s <a href="https://learn.microsoft.com/en-us/entra/identity-platform/access-tokens">access tokens guide</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Token Path</strong></p></td>
<td data-colwidth="365"><p>Enter the token endpoint path <code>/oauth2/token</code>. If you are using <code>v2</code>, the path looks like this: <code>/oauth2/v2.0/token</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Token Sent Via</strong></p></td>
<td data-colwidth="365"><p>For this example, select the <strong>Payload</strong> option.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Identity Token Sent Via</strong></p></td>
<td data-colwidth="365"><p>For this example, select the <strong>Header</strong> option.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Identity Path</strong></p></td>
<td data-colwidth="365"><p>Enter the <code>userinfo</code> endpoint path <code>/openid/userinfo</code>. If you are using <code>v2</code>, the path looks like this: <code>https://graph.microsoft.com/oidc/userinfo</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Authorize Path</strong></p></td>
<td data-colwidth="365"><p>Enter the authorization endpoint path <code>/oauth2/authorize</code>. If you are using <code>v2</code>, the path looks like this: <code>/oauth2/v2.0/authorize</code>. For details, see the <a href="https://learn.microsoft.com/en-us/entra/identity-platform/id-tokens">Microsoft ID tokens</a> guide.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Scope</strong></p></td>
<td data-colwidth="365"><p>For this example, enter the scope value as <code>openid profile email</code>. For details, see the <a href="https://learn.microsoft.com/en-us/entra/identity-platform/userinfo">userinfo endpoint</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Param Name for access token</strong></p></td>
<td data-colwidth="365"><p>For this example, enter the value <code>access_token</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Id</strong></p></td>
<td data-colwidth="365"><p>Enter the Azure application’s <strong>Application (client) ID</strong> value. For example, <code>9ddab834-xxxx-xxxx-xxxx-818915f043db</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Secret</strong></p></td>
<td data-colwidth="365"><p>Enter the Azure application’s client secret value. For example, <code>7Cz8Q~EphyoaSjmxxxxxxxxxxxxxxxdTqu3KEaaB</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Login Style</strong></p></td>
<td data-colwidth="365"><p>Select the type of the login screen. The options are:</p>
<ul>
<li><p><strong>Redirect</strong></p></li>
<li><p><strong>Popup</strong></p></li>
<li><p><strong>Default</strong></p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Button Text</strong></p></td>
<td data-colwidth="365"><p>Enter the text that will be displayed on the login button. For example, <code>Login with Microsoft</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Button Text Color</strong></p></td>
<td data-colwidth="365"><p>Enter the color of the login text. For example, <code>#FFFFFF</code>.</p>
<p>@@ADM_OPEN warning@@</p>
<p><strong>Changing the colors may result in non-compliance with WCAG (Web Content Accessibility Guidelines) requirements. Ensure that the new colors meet the recommended contrast and readability standards to maintain accessibility for all users.</strong></p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Button Color</strong></p></td>
<td data-colwidth="365"><p>Enter the color of the login button. For example, <code>#1d74f5</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Key Field</strong></p></td>
<td data-colwidth="365"><p>Select the field with which users can log in and which will maintain unique user IDs. The options are:</p>
<ul>
<li><p><strong>Username</strong></p></li>
<li><p><strong>Email</strong></p></li>
</ul>
<p>In this example, select the <strong>Email</strong> option.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Username field</strong></p></td>
<td data-colwidth="365"><p>Enter the supported username claim key. Note that the supported claims may differ for <code>v1</code> and <code>v2</code>. Refer to the <a href="https://learn.microsoft.com/en-us/entra/identity-platform/userinfo">userinfo endpoint</a> for details.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Email field</strong></p></td>
<td data-colwidth="365"><p>Enter the supported email claim key. For example, <code>email</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Name field</strong></p></td>
<td data-colwidth="365"><p>Enter the supported name claim key. For example, <code>given_name</code>, <code>family_name</code>, or <code>name</code>.</p></td>
</tr>
</tbody>
</table>

After saving, you will find the O365 OAuth button on the login and signup page. Simply sign in to your Microsoft account to authenticate!

:::note

**Rocket.Chat uses the identity path (userinfo) endpoint to get the information on roles. Since the MS Office 365 identity path endpoint does not return this information, the roles cannot be synced with Rocket.Chat currently.**

:::
