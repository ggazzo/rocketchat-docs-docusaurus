---
title: "Manage Guest Users"
description: "Configure guest users in Rocket Chat. Enable secure external collaboration while maintaining governance and control."
slug: /docs/guest-users
sidebar_position: 5
custom_edit_url: null
---

# Manage Guest Users
{{snippet.Premium}}

Guest users are external users with limited access to your workspace, for example, partners, contractors, or customers.

Guest users can:

- Start [discussions](/docs/discussions).

- Access and participate in the invited [rooms](/docs/rooms).

- Reply to [direct messages](/docs/direct-messages).

:::note

Guest users can join a maximum of one [room](/docs/rooms) apart from [DMs](/docs/direct-messages).

:::

## Add a guest user {#add-a-guest-user}

To add a guest user, create a new user and assign the `guest` role to the new user.

1.  Go to **Manage → Workspace → Users** and click **New user**.

2.  Enter the guest user's information as follows:

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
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
<td><p><strong>Email</strong>*</p></td>
<td><p>Enter the email address associated with the user. This is a required field. This email will be used for notifications and communications within the workspace.</p></td>
</tr>
<tr class="even">
<td><p><strong>Mark email as verified</strong></p></td>
<td><p>Enable this option to automatically verify the user upon creation, eliminating the need for them to manually verify their email. This is important if your workspace requires <a href="/rocketchat-docs-docusaurus/docs/accounts#configure-user-registration-settings">email verification for user logins</a>.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Name</strong>*</p></td>
<td><p>The full name of the user as it should appear within the workspace.</p></td>
</tr>
<tr class="even">
<td><p><strong>Username</strong>*</p></td>
<td><p>A unique identifier for the user within the workspace, used for login and mentions. Usernames can include alphanumeric characters, hyphens, underscores, and periods, but no spaces or other characters. They must be at least one character long.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Set password randomly and send by email</strong></p></td>
<td><p>Automatically generate a random password and send it to the user via email. This requires an <a href="/rocketchat-docs-docusaurus/docs/configure-email">SMTP configuration</a>.</p>
<p>The user receives a temporary password in an email. Once they use the password on the workspace, they are prompted to change their password.</p></td>
</tr>
<tr class="even">
<td><p><strong>Set password manually</strong></p></td>
<td><p>Manually enter and confirm a password for the user, setting a specific login password. If <a href="/rocketchat-docs-docusaurus/docs/set-password-policy-and-history">password policies</a> are enabled, there’ll be real-time verification to show how well the password adheres to the rules.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Require password change</strong></p></td>
<td><p>If the <strong>Set password manually</strong> option is selected, you can enable this option if you want to force users to change their password upon login.</p></td>
</tr>
<tr class="even">
<td><p><strong>Roles</strong>*</p></td>
<td><p>Select the <code>guest</code> role option from the drop-down menu.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Join default channels</strong></p></td>
<td><p>Enable this setting to automatically add the user to the default channels (rooms) upon their first login.</p>
<p>For example, <code>#general</code> is a default channel to which new users are added automatically.</p></td>
</tr>
<tr class="even">
<td><p><strong>Send welcome email</strong></p></td>
<td><p>Send a welcome email inviting the user to join the workspace. This feature requires an <a href="/rocketchat-docs-docusaurus/docs/configure-email">SMTP configuration</a>.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Status message</strong></p></td>
<td><p>A custom status message to be displayed alongside the user’s name in the workspace.</p></td>
</tr>
<tr class="even">
<td><p><strong>Bio</strong></p></td>
<td><p>A short biography or description that other users can view on the user's profile.</p></td>
</tr>
<tr class="odd">
<td><p><strong>Nickname</strong></p></td>
<td><p>An alternate name or alias that the user can choose to display instead of their full name.</p></td>
</tr>
<tr class="even">
<td><p><strong>Show/hide additional fields</strong></p></td>
<td><p>Display/hide additional fields if <a href="/rocketchat-docs-docusaurus/docs/custom-fields">custom fields</a> are defined for users in the workspace.</p></td>
</tr>
</tbody>
</table>

1.  Click **Save**.

Once the guest user is added, you can edit, activate, and deactivate the guest user.

## Edit guest users {#edit-guest-users}

To edit a guest user:

1.  Go to **Manage → Workspace → Users**.

2.  Click the guest user in the list to open the **User Info** panel.

3.  Click **Edit** to edit the user.

For other actions, such as activating, deactivating, and deleting the user, click the kebab menu (⋮).

## View guest user permissions {#view-guest-user-permissions}

To view the guest user permissions granted in a workspace:

1.  Go to **Manage → Workspace → Permissions** and locate the guest role.

2.  You can view the enabled permissions for the guest role. By default, the following permissions are enabled for guest users:

    - View Private Room

    - View Joined Room

    - Start Discussion

    - View Direct Messages

:::warning

- Guest role permissions cannot be modified for Rocket.Chat workspaces on version 6.0 and above.

- You must be an administrator to manage guest users in your workspace.

- If you need different permissions for temporary users, you can [create custom roles](/docs/custom-roles) and assign them to users.

:::

## Enable file upload on the mobile app for guest users {#enable-file-upload-on-the-mobile-app-for-guest-users}

By default, guest users on the Rocket.Chat mobile app have restricted file upload capabilities (for example, sending images, documents, and audio messages). However, administrators can grant or revoke the `Allow file upload on mobile devices` [permission](/docs/permissions) for guests through the REST API.

To enable file upload for guests on the mobile app, use the [Add Permission to a Role](https://docs.rocket.chat/v1-api/apidocs/add-permission-to-a-role) endpoint:

```
curl --location 'http://localhost:3000/api/v1/permissions.addRole' \
--header 'x-auth-token: xxxx' \
--header 'x-user-id: xxxx' \
--header 'Content-Type: application/json' \
--data '{
  "permissionId": "mobile-upload-file",
  "role": "guest"
}'
```

To disable file upload for guests on the mobile app, use the [Remove Role from Permission](https://docs.rocket.chat/v1-api/apidocs/remove-role-from-permission) endpoint:

```
curl --location 'http://localhost:3000/api/v1/permissions.removeRole' \
--header 'x-auth-token: xxxx' \
--header 'x-user-id: xxxx' \
--header 'Content-Type: application/json' \
--data '{
  "permissionId": "mobile-upload-file",
  "role": "guest"
}'
```

## Next steps {#next-steps}

To learn how presence and status work, and how to manage them for your workspace, see [User Presence and Status](/docs/user-presence-and-status).
