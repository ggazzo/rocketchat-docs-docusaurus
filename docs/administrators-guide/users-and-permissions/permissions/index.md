---
title: "Permissions in Rocket.Chat"
slug: /docs/permissions
custom_edit_url: null
---

# Permissions in Rocket.Chat
Permissions are essential for maintaining the security and integrity of your workspace, ensuring that users have appropriate access to specific functionalities and resources. Rocket.Chat offers a robust permission-based framework to manage access across various workspace features.

Permissions are assigned to roles, and users with those roles gain the corresponding access. Workspace administrators and users with the necessary permissions can modify both roles and their associated permissions as needed. To learn about managing roles, see [Roles in Rocket.Chat](/docs/roles-in-rocketchat).

## Access Permissions menu {#access-permissions-menu}

To access the workspace **Permissions**, go to **Manage** → **Workspace** → **Permissions**. By default, administrators have all permissions, and other roles have specific permissions selected. You can select and deselect permissions under a role, allowing you to manage the actions that users with a specific role can perform.

If you want custom control over the assigned permissions, create [custom roles](/docs/custom-roles) and select the required permissions for the custom roles. You can then assign the roles to users, and they will gain access to the respective features.

For granular control over workspace settings, see [Permissions for Settings](/docs/settings-permission).

:::note

Permission updates take effect instantly without requiring users to log out, sign in again, or refresh the system.

:::

## List of permissions {#list-of-permissions}

Permissions are grouped by area. Each of the following articles lists the permissions for one area, with each permission's name, codebase name, and purpose:

|                                                                                    |                                                                                                                                                                                               |
|------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Article                                                                            | What it covers                                                                                                                                                                                |
| [Workspace administration permissions](/docs/workspace-administration-permissions) | Room administration, apps and integrations, cloud registration, imports, logs, statistics, email, custom emoji and sounds, moderation, federation, feature previews, and privileged settings. |
| [Room, message, and call permissions](/docs/room-message-and-call-permissions)     | Public and private channels, direct messages, discussions, messages, room membership, and voice and video calls.                                                                              |
| [User and role management permissions](/docs/user-and-role-management-permissions) | Creating and editing users, assigning roles, user status, and access tokens.                                                                                                                  |
| [Team permissions](/docs/team-permissions)                                         | Creating, editing, and deleting teams, team members, and team channels.                                                                                                                       |
| [Security and compliance permissions](/docs/security-and-compliance-permissions)   | Attribute-based access control (ABAC), message auditing, end-to-end encryption, and device management.                                                                                        |
| [Omnichannel permissions](/docs/omnichannel-permissions)                           | Agents, managers, departments, Omnichannel rooms and contacts, canned responses, transcripts, outbound messages, and Omnichannel settings.                                                    |
| [Permissions for Settings](/docs/settings-permission)                              | Granular control over which workspace settings a role can view or change.                                                                                                                     |

:::warning

You can also use REST API endpoints to view and update permissions. For details, see [Permissions API](https://docs.rocket.chat/v1-api/apidocs/permissions-api).

:::
