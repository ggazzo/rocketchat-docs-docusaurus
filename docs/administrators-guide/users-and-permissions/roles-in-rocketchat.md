---
title: "Roles in Rocket.Chat"
description: "Explore user roles in Rocket Chat. Ensure secure communications and proper governance with defined permissions."
slug: /docs/roles-in-rocketchat
sidebar_position: 2
custom_edit_url: null
---

# Roles in Rocket.Chat
Roles and permissions control what users can do in your workspace. Rocket.Chat uses a role-based system where each role represents a defined set of [permissions](/docs/permissions), and administrators assign roles to users to grant the appropriate level of access.

- **Role**: A named set of permissions assigned to a user or group of users. Roles determine which features and controls a user can access. By default, roles appear as tags next to usernames on messages. To turn this on or off workspace-wide, go to **Manage** → **Workspace** → **Settings** → **Accounts** → **Default User Preferences** → **Hide Roles**. Individual users can override this for their own account from [Accessibility & appearance](/docs/accessibility-and-appearance) settings.

- **Permission**: A specific feature or setting that can be granted to a role. Different roles have different default permissions, which you can review and modify on the **Permissions** screen.

To view roles and permissions in your workspace, go to **Manage** → **Workspace** → **Permissions**. The screen shows a table where:

- Each **row** is a permission (the **Name** column lists permission names).

- Each **column** is a role.

- Each **checkbox** indicates whether the role in that column has the permission in that row.

Select or clear checkboxes to grant or revoke permissions for a role.

------------------------------------------------------------------------

## Scope of Rocket.Chat roles {#scope-of-rocketchat-roles}

Roles in Rocket.Chat have either a **Global** or **Room** scope.

### Global scope {#global-scope}

Global roles apply across the entire workspace, for example, `admin`. They can hold permissions that operate at the server level rather than within a specific room. For example, **Create a Team** is a global permission that lets a user create teams from anywhere in the workspace.

### Room scope {#room-scope}

Room-scoped roles control access to room-specific permissions. For example, you can grant the **Edit Room** permission to the **Moderator** role and any user set as a moderator in a specific room can edit that room's information. For details on the available room roles, see [Room Roles](/docs/room-roles).

You can assign these roles to a user in an individual room or globally across the workspace.

- **In a room:** Assign the role from the room's members list. Its permissions apply only to that room. For details, see [Room Roles](/docs/room-roles).

- **On the user account:** Add the role to the **Roles** field when creating or editing a user in **Manage** → **Workspace** → **Users**. Its permissions apply across all rooms, including those where the user has no room-specific role. For details, see [Add Users to Your Workspace](/docs/add-users-to-your-workspace).

------------------------------------------------------------------------

## Categories of Rocket.Chat roles {#categories-of-rocketchat-roles}

Rocket.Chat provides three built-in categories of roles:

- Administrator role

- Workspace user roles

- Omnichannel roles

### Administrator role {#administrator-role}

A Rocket.Chat administrator has the `admin` role with **Global** scope, granting full access to the entire workspace. Admins can manage both [workspace administration](/docs/administrators-guide) and [omnichannel](https://docs.rocket.chat/docs/omnichannel) settings. The first user who registers and logs into a new workspace is automatically assigned the `admin` role.

### Workspace user roles {#workspace-user-roles}

Users can have one or more of the following roles, which together determine what actions they can perform.

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<tbody>
<tr class="header">
<th><p>Role</p></th>
<th><p>Scope</p></th>
<th><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td><p><code>user</code></p></td>
<td><p><strong>Global</strong></p></td>
<td><ul>
<li><p>This is the most common role in Rocket.Chat. It serves as a standard role for all workspace members.</p></li>
<li><p>Users can join rooms, send messages, upload files, and participate in all forms of communication.</p></li>
<li><p>By default, this role is assigned to new users who join the workspace.</p></li>
</ul></td>
</tr>
<tr class="even">
<td><p><code>bot</code></p></td>
<td><p><strong>Global</strong></p></td>
<td><ul>
<li><p>Automated users that can be programmed to perform specific tasks, such as sending messages, answering questions, and triggering notifications.</p></li>
<li><p>This role has some permissions related to bot functionality.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td><p><code>guest</code></p>
<p><img src="/rocketchat-docs-docusaurus/img/d360/Premium%281%29.svg" alt="Premium" /></p></td>
<td><p><strong>Global</strong></p></td>
<td><ul>
<li><p><a href="/rocketchat-docs-docusaurus/docs/guest-users">Guest users</a> have limited access to your Rocket.Chat workspace.</p></li>
<li><p>They can only participate in rooms they are a member of.</p></li>
<li><p>The permissions for this role are not editable.</p></li>
</ul></td>
</tr>
<tr class="even">
<td><p><code>app</code></p></td>
<td><p><strong>Global</strong></p></td>
<td><ul>
<li><p>Automated users that are used by Rocket.Chat apps from the <a href="/rocketchat-docs-docusaurus/docs/rocketchat-marketplace">Rocket.Chat Marketplace</a>.</p></li>
<li><p>Depending on the app you install, the app bot can send you instructions on how to configure the app.</p></li>
<li><p>The app user can also be automatically available on the <a href="/rocketchat-docs-docusaurus/docs/manage-workspace-users">Users</a> screen.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td><p><code>Moderator</code></p></td>
<td><p><strong>Room</strong></p></td>
<td><p>Moderators can manage messages, delete messages, and ban users from a specific channel. For details, see <a href="/rocketchat-docs-docusaurus/docs/moderation">Moderation</a>.</p></td>
</tr>
<tr class="even">
<td><p><code>Leader</code></p></td>
<td><p><strong>Room</strong></p></td>
<td><p>You can assign your preferred set of <a href="/rocketchat-docs-docusaurus/docs/permissions">permissions</a> to the room leader for managing the room.</p></td>
</tr>
<tr class="odd">
<td><p><code>Owner</code></p></td>
<td><p><strong>Room</strong></p></td>
<td><ul>
<li><p>Users who create a room become its owners.</p></li>
<li><p>The room owner can manage the channel, including controlling access to joining the channel, editing channel settings, and managing messages within the channel.</p></li>
<li><p>Room owners can set other room members as owners, leaders, and moderators.</p></li>
</ul></td>
</tr>
<tr class="even">
<td><p><code>auditor</code></p>
<p><img src="/rocketchat-docs-docusaurus/img/d360/Premium%281%29.svg" alt="Premium" /></p></td>
<td><p><strong>Global</strong></p></td>
<td><p>It allows a user to view and <a href="/rocketchat-docs-docusaurus/docs/audit-logs">audit all messages</a> within the workspace. Users with only the <code>auditor</code> role cannot send messages.</p></td>
</tr>
<tr class="odd">
<td><p><code>auditor-log</code></p>
<p><img src="/rocketchat-docs-docusaurus/img/d360/Premium%281%29.svg" alt="Premium" /></p></td>
<td><p><strong>Global</strong></p></td>
<td><p>The <code>auditor-log</code> role allows a user to see <a href="/rocketchat-docs-docusaurus/docs/audit-logs">logs about all audited messages</a> with timestamps and by whom. Users with only the <code>auditor-log</code> role cannot send messages.</p></td>
</tr>
<tr class="even">
<td><p><code>External Federated User</code></p></td>
<td><p><strong>Global</strong></p></td>
<td><ul>
<li><p>A dedicated role assigned to remote users connecting to your workspace through <a href="/rocketchat-docs-docusaurus/docs/decentralized-communication-with-federation-in-rocketchat">Federation</a>.</p></li>
<li><p>Previously, remote federated users were granted the <code>user</code> role, which coupled different user personas under the same set of permissions.</p></li>
<li><p>The dedicated role separates federated users from local users so permissions can be tuned independently for each persona.</p></li>
</ul></td>
</tr>
</tbody>
</table>

:::warning

The `anonymous` role is removed in Rocket.Chat 9.0.0. Users who still have the `anonymous` role when you update are deactivated and logged out. When **Allow anonymous read** is enabled in the [Accounts](/docs/accounts) settings, people can still read messages in public channels without signing in.

:::

### Omnichannel roles {#rocketchat-omnichannel-roles}

[Omnichannel](https://docs.rocket.chat/docs/omnichannel-users) roles let users interact with or manage Omnichannel features.

|                    |            |                                                                                                         |
|--------------------|------------|---------------------------------------------------------------------------------------------------------|
| Role               | Scope      | Description                                                                                             |
| `Livechat Agent`   | **Global** | Handles inquiries and support requests through [Omnichannel](https://docs.rocket.chat/docs/livechat-widget-installation).       |
| `Livechat Manager` | **Global** | Manages agents and all other Omnichannel features.                                                      |
| `livechat-monitor` | **Global** | Views and [monitors](https://docs.rocket.chat/docs/omnichannel-users#omnichannel-monitors) Livechat interactions and analytics. |

:::note

The administrator role, user roles, and Omnichannel roles are available by default in every Rocket.Chat workspace. To create roles tailored to your needs, see [Create Custom Roles](/docs/custom-roles).

:::

------------------------------------------------------------------------

## Edit roles {#edit-roles}

{{snippet.Premium}}

To edit a role:

1.  Go to **Manage → Workspace → Permissions**.

2.  Click the pencil icon next to the role name in the column header. The **Role Editing** panel opens.

3.  Update the available fields, then click **Save**.

The following fields are shown in the **Role Editing** panel:

|                                              |                            |                           |                                                                                                                                                                                                                         |
|----------------------------------------------|----------------------------|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Field                                        | Editable for default roles | Editable for custom roles | Description                                                                                                                                                                                                             |
| **Role**                                     | No                         | No                        | The role's internal identifier (for example, `admin`). To change a role's name, use the [update role endpoint](https://docs.rocket.chat/v1-api/apidocs/update-role).                                                    |
| **Description**                              | Yes                        | Yes                       | The label shown to users (for example, `Admin`). Leave this field blank if you do not want the role to be displayed.                                                                                                    |
| **Scope**                                    | No                         | Yes                       | Determines whether the role applies workspace-wide (**Global**) or only inside specific rooms (**Rooms**). Editable only for custom roles.                                                                              |
| **Users must use Two Factor Authentication** | Yes                        | Yes                       | When enabled, users with this role must use 2FA for certain workspace actions, such as logging in or changing settings. Make sure [2FA](/docs/two-factor-authentication-configuration) is configured in your workspace. |

:::warning

Custom roles can also be deleted from this panel. Default roles cannot be deleted.

:::

------------------------------------------------------------------------

## View and assign users to roles {#view-and-assign-users-to-roles}

To see which users are assigned to a role, click **Users in role** at the bottom of the **Role Editing** panel. From this view you can also add users to the role or remove them.

The following screenshot shows an example of the `user` role:

![Users in role view for the user role](/img/d360/role-1.png)

For room-scope roles, you must first select a room. The list then shows users who hold that role in the selected room. Users who hold the role on their account, rather than in that room, are not listed. The user must already be a member of the room before you can assign them a room-scope role.

The following screenshot shows the `Moderator` role in a room called **random**:

![Users in role view for the Moderator role in the random room](/img/d360/role-2.png)

In this example, search for the user and click **Add** to give other users the **Moderator** role in the **random** room. The user must belong to the selected room before you can assign a role to them.

:::note

- For information on creating custom roles, see [Create Custom Roles](/docs/custom-roles).

- For information on permissions and settings, see [Permissions in Rocket.Chat](/docs/permissions).

- Roles and permissions can also be managed via the REST API. For details, see [Roles API](https://docs.rocket.chat/v1-api/apidocs/roles-api) and [Permissions API](https://docs.rocket.chat/v1-api/apidocs/permissions-api).

:::

## Next steps {#next-steps}

To create a role with your own set of permissions, see [Create Custom Roles](/docs/custom-roles).
