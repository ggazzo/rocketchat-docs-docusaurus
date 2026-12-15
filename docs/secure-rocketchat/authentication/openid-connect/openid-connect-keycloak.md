---
title: "Keycloak"
description: "Set up Keycloak OpenID Connect with Rocket Chat. Ensure secure login, identity federation, and compliance."
slug: /docs/openid-connect-keycloak
sidebar_position: 1
custom_edit_url: null
---

# Keycloak
![](/img/d360/Premium%2817%29.svg)

:::warning

From Rocket.Chat 9.0.0, Custom OAuth is available on Starter workspaces and on all premium plans (Commercial, Government, and Defense). It is not available on Community workspaces. See [Our Plans](/docs/our-plans) for details.

:::

[Keycloak](https://www.keycloak.org/) is an open-source identity and access management software. It supports user federation, OAuth, SAML, and OpenID Connect protocols. Along with role-based authorization, you can also connect to existing LDAP user directories. Rocket.Chat supports Keycloak configuration to securely manage your users and resources.

This guide walks you through a basic Keycloak OpenID Connect setup in Rocket.Chat to log in with Keycloak credentials.

## Prerequisites {#prerequisites}

- A Rocket.Chat workspace (e.g., `https://test-rocket.chat`).

- A Keycloak server (e.g., `https://keycloak.test.com`).

- A Keycloak [realm](https://www.keycloak.org/docs/latest/server_admin/#configuring-realms) set up for use (e.g., `master`). This guide references the realm using the placeholder `<realm>`.

## Configure OpenID Connect client on Keycloak {#configure-openid-connect-client-on-keycloak}

A Keycloak client manages authentication between users on your Keycloak server and the Rocket.Chat workspace. This client securely handles the exchange of user information, allowing users to log in to Rocket.Chat using their Keycloak credentials.

To configure the client in Keycloak:

1.  Navigate to the **Clients** section in your Keycloak server.

2.  Click **Create Client**.

3.  Set **OpenID Connect** as the client type.

4.  Enter a **Client ID** (e.g., `rocket-chat-client`).

5.  Click **Next** to proceed to **Compatibility Config** and enable **Client Authentication**, which sets the client to the confidential access type.

6.  Click **Next** to go to **Login Settings** and enter the **Valid Redirect URIs** (e.g., `https://<workspace-url>/*`).

7.  Click **Save** to create the new client. After saving, you can access the **Credentials** tab where you’ll find the client secret required for configuring Rocket.Chat.

## Configure Keycloak in Rocket.Chat {#configure-keycloak-in-rocketchat}

1.  Log in to Rocket.Chat as an administrator and navigate to **Manage → Settings → OAuth.**

2.  Click **Add Custom OAuth** and assign a unique name.

3.  Refresh the OAuth settings page and select the newly created custom OAuth.

4.  Enable the new custom OAuth and enter the following details:

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="429"><p>Field</p></th>
<th data-colwidth="429"><p>Description</p></th>
<th data-colwidth="429"><p>Example</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="429"><p><strong>URL</strong></p></td>
<td data-colwidth="429"><p>The OpenID Connect issuer URL for the Keycloak realm. Navigate to <strong>Realm Settings</strong> &gt; <strong>General</strong> &gt; <strong>Endpoints</strong> in your Keycloak server, and click <strong>OpenID Endpoint Configuration</strong>. The URL is required in the following format:</p>
<p><code>https://&lt;keycloak-server&gt;/realms/{realm-name}/protocol</code></p></td>
<td data-colwidth="429"><p><code>https://keycloak.test.com/realms/master/protocol</code></p></td>
</tr>
<tr class="even">
<td data-colwidth="429"><p><strong>Token Path</strong></p></td>
<td data-colwidth="429"><p>The token endpoint is used to obtain access tokens. Enter the path from the token endpoint.</p></td>
<td data-colwidth="429"><p><code>/openid-connect/token</code></p></td>
</tr>
<tr class="odd">
<td data-colwidth="429"><p><strong>Token sent via</strong></p></td>
<td data-colwidth="429"><p>Select whether the token is sent via <code>Header</code> or <code>Payload</code>.</p></td>
<td data-colwidth="429"><p><code>Header</code></p></td>
</tr>
<tr class="even">
<td data-colwidth="429"><p><strong>Identity Token Sent Via</strong></p></td>
<td data-colwidth="429"><p>Select whether the identity token is sent via <code>Header</code>, <code>Payload</code>, or the same method as the <code>Token sent via</code> field.</p></td>
<td data-colwidth="429"><p><code>Token sent via</code></p></td>
</tr>
<tr class="odd">
<td data-colwidth="429"><p><strong>Identity Path</strong></p></td>
<td data-colwidth="429"><p>The user information endpoint is used to retrieve user data. Enter the path from the user endpoint.</p></td>
<td data-colwidth="429"><p><code>/openid-connect/userinfo</code></p></td>
</tr>
<tr class="even">
<td data-colwidth="429"><p><strong>Authorize Path</strong></p></td>
<td data-colwidth="429"><p>Enter the path from the authorization endpoint.</p></td>
<td data-colwidth="429"><p><code>/openid-connect/auth</code></p></td>
</tr>
<tr class="odd">
<td data-colwidth="429"><p><strong>Scope</strong></p></td>
<td data-colwidth="429"><p>The scope defines the user access level and permissions that you have configured in Keycloak.</p></td>
<td data-colwidth="429"><p><code>openid</code></p></td>
</tr>
<tr class="even">
<td data-colwidth="429"><p><strong>Param Name for access token</strong></p></td>
<td data-colwidth="429"><p>The name of the access token.</p></td>
<td data-colwidth="429"><p><code>access_token</code></p></td>
</tr>
<tr class="odd">
<td data-colwidth="429"><p><strong>Id</strong></p></td>
<td data-colwidth="429"><p>The client ID that you created in Keycloak.</p></td>
<td data-colwidth="429"><p><code>rocket-chat-client</code></p></td>
</tr>
<tr class="even">
<td data-colwidth="429"><p><strong>Secret</strong></p></td>
<td data-colwidth="429"><p>Enter the client secret from your Keycloak client's <strong>Credentials</strong> tab.</p></td>
<td data-colwidth="429"><p><code>QTrbVadjfjhurUzsJHRbteQPHHm8Od6w</code></p></td>
</tr>
<tr class="odd">
<td data-colwidth="429"><p><strong>Button Text</strong></p></td>
<td data-colwidth="429"><p>Enter the text to be displayed on the login screen.</p></td>
<td data-colwidth="429"><p><code>Login with Keycloak</code></p></td>
</tr>
</tbody>
</table>

1.  Leave the remaining configurations as default, then click **Save Changes** and **Refresh OAuth Services**.

2.  In test environments without an SMTP server, disable two-factor authentication under **Manage** ![Screenshot 2025-12-23 130522.png](/img/d360/Screenshot%202025-12-23%20130522.png) \> **Settings** \> **General**.

Your workspace's login page now displays a **Login with Keycloak** button. Users can log in with their Keycloak credentials!

:::note

For more information on Keycloak server setup and roles, see [Server Administration Guide](https://www.keycloak.org/docs/latest/server_admin/#keycloak-features-and-concepts).

:::

## Authenticating Keycloak users to Rocket.Chat via OpenID connect {#authenticating-keycloak-users-to-rocketchat-via-openid-connect}

When users visit your workspace login page, they can now click the **Login with Keycloak** button. This action will redirect them to Keycloak’s authentication page, where they can log in with their Keycloak credentials. Upon successful login, users are redirected back to their account on the workspace. You can monitor active sessions of your Keycloak users on Rocket.Chat by checking the **Sessions** tab in Keycloak.

### Creating users in Keycloak {#creating-users-in-keycloak}

If you don’t have users set up in Keycloak yet, follow these basic steps to create a new user:

1.  Navigate to the **Users** section in Keycloak and click **Create User**.

2.  Fill in the required fields, then click **Create**.

3.  Go to the **user's Credentials** tab and set a password.

You can also configure the user interface, behavior, and mapping settings according to your requirements.

## Advanced configuration {#advanced-configuration}

In this section, you’ll learn about some advanced configuration options to map and sync your user data between Rocket.Chat and Keycloak.

:::warning

The configurations highlighted in this guide are examples. Channel and role synchronization will work with any list of values included in the Keycloak payload, as long as it is configured accordingly.

:::

### Map Keycloak groups to Rocket.Chat rooms {#map-keycloak-groups-to-rocketchat-rooms}

With Keycloak, users who belong to the same group can be automatically added to corresponding Rocket.Chat rooms upon login. This guide outlines the process of mapping users in Keycloak groups to Rocket.Chat rooms.

#### Step 1: Configure Groups in Keycloak {#step-1-configure-groups-in-keycloak}

If you do not already have a group set up in Keycloak, follow these steps to create one:

1.  Navigate to your Keycloak server and go to **Groups**.

2.  Click **Create Group** to create a new group. For example, you can name it **Managers**.

3.  After creating the group, go to the **Members** tab to add users, or alternatively, you can add users to the group during the user creation process.

4.  Next, navigate to **Client Scopes** on your Keycloak server and create a new client scope named **groups**.  
    ![](/img/d360/Keycloak.png)

5.  In the **groups** client scope, go to **Mappers** \> **Add Mapper** \> **By Configuration** \> **Group Membership**.

6.  Fill in the required details for the group membership, using the name **groups** as shown below, and then click **Save**.

    ![](/img/d360/Keycloak1.png)

7.  Return to **Clients** in Keycloak and select the client you are using for your Rocket.Chat workspace. Navigate to the **Client Scopes** tab for the client, then click **Add Client Scope**. Select the client scope for the group you just created (in this example, **groups**).

With these steps completed, the Keycloak group has been successfully configured for your client. The next step is to map this group to a Rocket.Chat room.

#### Step 2: Map Keycloak groups to Rocket.Chat rooms {#step-2-map-keycloak-groups-to-rocketchat-rooms}

1.  In your Rocket.Chat workspace, navigate to **Manage** ![Screenshot 2025-12-23 130522.png](/img/d360/Screenshot%202025-12-23%20130522.png) \> **Settings** \> **OAuth**, and select your **CustomOAuth**.

2.  Update the following fields:

    <table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
    <colgroup>
    <col style="width: 33%" />
    <col style="width: 33%" />
    <col style="width: 33%" />
    </colgroup>
    <tbody>
    <tr class="header">
    <th data-colwidth="418"><p>Field</p></th>
    <th data-colwidth="418"><p>Description</p></th>
    <th data-colwidth="418"><p>Example</p></th>
    </tr>
    &#10;<tr class="odd">
    <td data-colwidth="418"><p><strong>Roles/Groups field for channel mapping</strong></p></td>
    <td data-colwidth="418"><p>Enter the name of the Keycloak group(s) to be synced with Rocket.Chat rooms.</p></td>
    <td data-colwidth="418"><p><code>groups</code></p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="418"><p><strong>Map Roles/Groups to channels</strong></p></td>
    <td data-colwidth="418"><p>Enable this option to sync Keycloak groups with Rocket.Chat rooms.</p></td>
    <td data-colwidth="418"><p>Enabled</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="418"><p><strong>OAuth Group Channel Map</strong></p></td>
    <td data-colwidth="418"><p>Enter the mapping between groups and rooms in JSON format. Users in the specified Keycloak group will be added to the corresponding Rocket.Chat rooms.</p></td>
    <td data-colwidth="418"><pre data-language="json"><code>{
        &quot;Managers&quot;: &quot;managers-channel&quot;
    }</code></pre></td>
    </tr>
    </tbody>
    </table>

The following screenshot shows the example:

![](/img/d360/Keycloak2.png)

1.  Click **Save changes** to apply these updates.

Once the configuration is complete, users who belong to the **Managers** group in Keycloak will be automatically added to the **managers-channel** in Rocket.Chat upon login. If the designated rooms do not already exist, Rocket.Chat will create them as public rooms when a user from the Keycloak group logs in.

### Merge and sync roles from Keycloak to Rocket.Chat {#merge-and-sync-roles-from-keycloak-to-rocketchat}

By default, Keycloak doesn't include user roles in the user payload. To properly control access and sync user roles in Rocket.Chat, you'll need to configure Keycloak to include these roles in the user info payload. Then, you'll configure Rocket.Chat to recognize and use them.

#### Step 1: Configure Keycloak to include roles in user payload {#step-1-configure-keycloak-to-include-roles-in-user-payload}

If your Keycloak user info doesn’t include roles by default, you’ll need to expose them manually:

1.  Go to **Client Scopes** in Keycloak and create a new one.

2.  In the newly created client scope, navigate to **Mapper \> Configure a new Mapper \> User Realm Role**. Fill in the required details for the mapper and add a **Token Claim Name**. Enable the **Add to access token** and **Add to user info** option. Click **Save** to apply these changes.  
    ![Client scope mapper](/img/d360/Screenshot%202025-04-02%20at%2012.54.42.png)

3.  Go to **Realm Roles** and create a new role. Add the **Role name** and click Save.

4.  Navigate to a user and switch to the **Role mapping** tab. Click **Assign rol**e and proceed to **Filter by realm roles**. Select the new role you created and assign it to the user.

5.  Go back to **Clients** and select your Rocket.Chat client. Navigate to the **Client scopes** tab and add the new client scope as default.

6.  Go to the **Evaluate** tab. Select the user and click **Generate user info** to confirm that the user info payload includes the role you assigned under the Token claim name you set.  
    ![Generated user info](/img/d360/Screenshot%202025-04-02%20at%2012.56.16.png)

#### Step 2: Sync roles from Keycloak to Rocket.Chat {#step-2-sync-roles-from-keycloak-to-rocketchat}

Now that roles are included in the payload, next step is to configure the roles to be synced in Rocket.Chat.

1.  In your Rocket.Chat workspace, navigate to **Manage** ![Screenshot 2025-12-23 130522.png](/img/d360/Screenshot%202025-12-23%20130522.png) \> **Settings** \> **OAuth**, and select your **CustomOAuth**.

2.  Update the following fields:

|                             |                                                                                                                                                                                                                    |          |
|-----------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------|
| Field                       | Description                                                                                                                                                                                                        | Example  |
| **Roles/Groups field name** | Set this field to match the `Token Claim Name` of the client scope mapper .                                                                                                                                        | `rcrole` |
| **Merge Roles from SSO**    | Enable this option to sync Keycloak roles with Rocket.Chat. It merges and mirrors the Keycloak user roles in the Rocket.Chat workspace. If you add or remove roles in Keycloak, this is replicated in Rocket.Chat. |          |
| **Roles to Sync**           | List the Keycloak role names you want to sync on every new user login. Make sure matching roles exist in Rocket.Chat (same name, case-sensitive) for this to work successfully.                                    | `lead`   |

1.  Click **Save changes** to apply these updates.

The next time the user logs in to your workspace, their role will be synced from Keycloak and automatically assigned in Rocket.Chat.
