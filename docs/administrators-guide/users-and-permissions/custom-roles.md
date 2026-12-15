---
title: "Create Custom Roles"
description: "Learn how to create custom roles in Rocket Chat. Enable secure collaboration with tailored permissions."
slug: /docs/custom-roles
sidebar_position: 3
custom_edit_url: null
---

# Create Custom Roles
{{snippet.Premium}}

In addition to the [default roles](/docs/roles-in-rocketchat) provided in Rocket.Chat, workspace administrators can create custom roles and assign specific permissions to them. Custom roles are useful when you need a permission set that doesn't fit any of the default roles, for example, a "Room Auditor" role with a narrower scope than the built-in `auditor`.

## Create a new role {#create-a-new-role}

1.  Go to **Manage** → **Workspace** → **Permissions**.

2.  Click **New role** at the top of the page. The **New role** panel opens.

3.  Fill in the following fields, then click **Save**.

|                                              |                                                                                                                                                                                                                                                                                                                        |
|----------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Field                                        | Description                                                                                                                                                                                                                                                                                                            |
| **Role**                                     | The internal identifier for the role (for example, `room-auditor`). This value cannot be changed from the workspace UI after the role is created. To rename a role later, use the [update role endpoint](https://docs.rocket.chat/v1-api/apidocs/update-role).                                                         |
| **Description**                              | The label shown to users (for example, `Room Auditor`). Leave this field blank if you do not want the role to be displayed.                                                                                                                                                                                            |
| **Scope**                                    | Determines where the role applies. Select **Global** for workspace-wide roles or **Rooms** for roles that apply within individual rooms. For details, see [Scope of Rocket.Chat roles](/docs/roles-in-rocketchat#scope-of-rocketchat-roles).                                                                           |
| **Users must use Two Factor Authentication** | When enabled, users assigned this role must provide a 2FA code for certain workspace actions. Make sure [2FA is configured](/docs/two-factor-authentication-configuration) in your workspace. For how users enable 2FA on their accounts, see [Two-Factor Authentication](/docs/two-factor-authentication-user-guide). |

Once saved, the new role appears as a column in the **Permissions** table alongside the default roles.

## Assign permissions to a custom role {#assign-permissions-to-a-custom-role}

To grant a permission to your new role, locate the permission row in the Permissions table and select the checkbox in the role's column. Clear the checkbox to revoke the permission.

## Assign the custom role to a user {#assign-the-custom-role-to-a-user}

1.  Go to **Manage** → **Workspace** → **Users**.

2.  Click the user you want to update. The **User Info** panel opens.

3.  Click **Edit**.

4.  In the **Roles** field, select the custom role from the dropdown.

5.  Click **Save user**.

For more details on the user editing workflow, see [Edit user information](/docs/manage-workspace-users#edit-user-information).

## Edit or delete a custom role {#edit-or-delete-a-custom-role}

You can edit the description, scope, and 2FA setting of a custom role, or delete it entirely, from the **Role Editing** panel. For instructions, see [Edit roles](/docs/roles-in-rocketchat#edit-roles).

:::note

- For an overview of all built-in roles, see [Roles in Rocket.Chat](/docs/roles-in-rocketchat).

- For the full list of permissions, see [Permissions in Rocket.Chat](/docs/permissions).

- Roles and permissions can also be managed via the REST API. For details, see [Roles API](https://docs.rocket.chat/v1-api/apidocs/roles-api) and [Permissions API](https://docs.rocket.chat/v1-api/apidocs/permissions-api).

:::

## Next steps {#next-steps}

To review the full list of permissions you can assign to a role, see [Permissions in Rocket.Chat](/docs/permissions).
