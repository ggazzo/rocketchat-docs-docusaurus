---
title: "Security and compliance permissions"
slug: /docs/security-and-compliance-permissions
sidebar_position: 5
custom_edit_url: null
---

# Security and compliance permissions
This article lists the permissions that control security and compliance features, such as attribute-based access control (ABAC), audit logs, end-to-end encryption, and device management.

To manage these permissions, go to **Manage** → **Workspace** → **Permissions**. To learn how permissions and roles work, see [Permissions in Rocket.Chat](/docs/permissions).

## List of permissions {#list-of-permissions}

|                                |                               |                                                                                                                        |
|--------------------------------|-------------------------------|------------------------------------------------------------------------------------------------------------------------|
| Name                           | Codebase Name                 | Purpose                                                                                                                |
| Block IP Device Management     | `block-ip-device-management`  | Permission to block IP addresses through the device management panel.                                                  |
| Can Audit                      | `can-audit`                   | Permission to access the Message Auditing Panel.                                                                       |
| Can Audit Log                  | `can-audit-log`               | Permission to check who used the Message Auditing Panel and their search results.                                      |
| Create ABAC-managed rooms      | `create-abac-managed-room`    | Permission to set ABAC attributes when creating a private room or team.                                                |
| Edit Other User E2E Encryption | `edit-other-user-e2ee`        | Permission to edit other users' E2E keys.                                                                              |
| Edit room ABAC attributes      | `edit-room-abac-attributes`   | Permission to change the ABAC attributes of a private room or team, and to preview which members would lose access.    |
| Logout Device Management       | `logout-device-management`    | Permission to log out devices.                                                                                         |
| Manage ABAC configuration      | `abac-management`             | Permission to manage [Attribute-Based Access Control (ABAC)](/docs/attribute-based-access-control-abac) configuration. |
| Manage ABAC room attributes    | `manage-abac-room-attributes` | Permission to manage ABAC attributes on rooms.                                                                         |
| Manage ABAC rooms              | `manage-abac-rooms`           | Permission to manage ABAC-protected rooms.                                                                             |
| Manage ABAC settings           | `manage-abac-settings`        | Permission to manage ABAC settings.                                                                                    |
| Toggle Room E2E Encryption     | `toggle-room-e2e-encryption`  | Permission to toggle E2E encryption in a room.                                                                         |
| View ABAC audit log            | `view-abac-audit-log`         | Permission to view the ABAC audit log.                                                                                 |
| View Device Management         | `view-device-management`      | Permission to view the device management dashboard.                                                                    |
