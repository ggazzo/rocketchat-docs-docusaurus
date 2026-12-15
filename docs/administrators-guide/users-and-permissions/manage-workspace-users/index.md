---
title: "Manage Workspace Users"
slug: /docs/manage-workspace-users
custom_edit_url: null
---

# Manage Workspace Users
This guide describes the admin options available for managing users in your Rocket.Chat workspace. To access user settings, go to **Manage** → **Workspace** → **Users**.

## The Users page {#the-users-page}

The **Users** page lists all the users in your workspace and provides the controls to view, edit, and manage their accounts.

### Seats indicator {#seats-indicator}

The seats indicator at the top right of the page shows how many seats are currently in use against your subscription limit (for example, `38/50`) and how many remain available. Use this to monitor your workspace capacity before inviting new users.

### Add users {#add-users}

Use the buttons at the top right of the page to add new users:

- **Invite**: Send an email invitation to one or more users.

- **New user**: Add a user manually by entering their details.

For complete steps, see [Add Users to Your Workspace](/docs/add-users-to-your-workspace).

### Tabs {#tabs}

The Users page is divided into four tabs:

- **All**: Lists every user in the workspace, including bots. Each row displays the user's name, username, email, roles, and registration status. Select a user to open their **User Info** panel. A user's registration status can be `Pending`, `Active`, or `Deactivated`.

- **Pending**: Lists users whose accounts are not yet activated and who have not logged in for the first time. When an admin creates a user, the account remains pending until the user logs in from their welcome email or the login page.

- **Active**: Lists users whose accounts are activated and who have logged in at least once.

- **Deactivated**: Lists users whose accounts were once active but have been deactivated. From this tab, admins can reactivate or delete accounts using the kebab menu (⋮) next to each user.

### Find users {#find-users}

Use the following controls above the user list to locate a specific user:

- **Search Users**: Search by name, username, or email.

- **All roles**: Filter the list to show only users assigned a specific role.

You can also sort the list by clicking the arrows next to any column header (Name, Username, Email, or Registration status).

------------------------------------------------------------------------

## User info panel {#user-info-panel}

### View user information {#view-user-information}

To view a user's details, click their row in the user list. The **User Info** panel opens on the right and displays:

- User avatar and status indicator

- Username

- Roles

- Local Time

- Last login

- Created at

- Phone numbers, if the user has any. Each label appears above its number.

The panel also provides three actions: [**Direct message**](/docs/direct-messages) to start a DM with the user, **Edit** to update their details, and a kebab menu (⋮) for additional actions such as resetting passwords, deactivating, deleting, or promoting the user to admin.

### Edit user information {#edit-user-information}

To edit an existing user's information:

1.  On the **Users** page, click the user you want to edit.

2.  In the **User Info** panel, click **Edit**.

3.  Update any of the following fields in the **Edit User** panel, then click **Save user**.

|                                |                                                                                                                                                                                                                                                                                                                                                                                                   |
|--------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Field                          | Description                                                                                                                                                                                                                                                                                                                                                                                       |
| **Profile Picture**            | Upload an image, revert to the user's default initial avatar, or use the **Use URL for avatar** field to set a picture by link.                                                                                                                                                                                                                                                                   |
| **Email**                      | The user's email address.                                                                                                                                                                                                                                                                                                                                                                         |
| **Mark email as verified**     | When enabled, the user's email is treated as verified. Email verification is not required to log in unless you enable it under **Manage → Workspace → Settings → Accounts → Registration**.                                                                                                                                                                                                       |
| **Name**                       | The user's display name.                                                                                                                                                                                                                                                                                                                                                                          |
| **Username**                   | The unique handle used to mention and identify the user.                                                                                                                                                                                                                                                                                                                                          |
| **Password**                   | Set the user's password. For the available options, see [Reset user password](/docs/manage-workspace-users#reset-user-password).                                                                                                                                                                                                                                                                  |
| **Roles**                      | Assign or remove [roles](/docs/roles-in-rocketchat) for the user.                                                                                                                                                                                                                                                                                                                                 |
| **Send welcome email**         | When enabled, sends a welcome email to the user after the account is saved. Requires [email settings](/docs/configure-email) to be configured.                                                                                                                                                                                                                                                    |
| **Bio**                        | A longer description shown on the user's profile.                                                                                                                                                                                                                                                                                                                                                 |
| **Nickname**                   | An alternative display name for the user.                                                                                                                                                                                                                                                                                                                                                         |
| **Phone number** and **Label** | The user's phone numbers, in the **Phone Numbers** section. A user can have up to 10 numbers, each with an optional label of up to 50 characters, for example Home. Click **Add number** to add another number, or the **Remove** icon next to a number to delete it. If a number is invalid or a label is too long, an error appears under that field and nothing is saved until you correct it. |
| **User Status**                |                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Show status**                | Turn off to make the user always appear Offline to everyone. The user can't change their status while it's off.                                                                                                                                                                                                                                                                                   |
| **Status message**             | A short message shown alongside the user's status (for example, "In a meeting").                                                                                                                                                                                                                                                                                                                  |
| **Hide status from**           | Select the users to hide this user's status from. You can select users only, not roles.                                                                                                                                                                                                                                                                                                           |

:::note

If you use VoIP in your workspace, you can also assign extensions to users. For details, see [Assign extensions to users](/docs/configure-voice-via-sip-integration#step-4-assign-extensions-to-users).

:::

### Reset user password {#reset-user-password}

To reset a user's password, open the **Edit User** panel and choose one of the following **Password** options:

|                                    |                                                                                                                                                                                                                                                                                                                                                            |
|------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Option                             | Description                                                                                                                                                                                                                                                                                                                                                |
| **Set randomly and send by email** | Generates a random temporary password and emails it to the user. Make sure your workspace [email settings](/docs/configure-email) are configured, or the email will not be delivered. The user is prompted to change the password the first time they log in.                                                                                              |
| **Set manually**                   | Lets you enter and confirm a specific password for the user. If [password policies](/docs/set-password-policy-and-history) are enabled, the panel shows real-time feedback on whether the password meets the rules. You must share this password with the user yourself. To force the user to change it on next login, enable **Require password change**. |

------------------------------------------------------------------------

## Actions menu {#actions-menu}

Each row in the user list includes a kebab menu (⋮) under the **Actions** column that provides quick administrative actions for that user. The same menu is also available below the user avatar in the **User Info** panel. The available options depend on the user's status and your workspace configuration.

### Make Admin {#make-admin}

Promotes the user to a workspace admin. Admins have full access to workspace settings and management options.

To promote a user, open the kebab menu (⋮) next to the user and select **Make Admin**.

To revoke admin access later, edit the user and remove the `admin` role from the **Roles** field, or use the **Remove Admin** option from the kebab menu.

:::note

For a full list of roles and their permissions, see [Roles in Rocket.Chat](/docs/roles-in-rocketchat).

:::

### Reset E2EE password {#reset-e2ee-password}

:::warning

Ensure the [**End-to-End Encryption feature**](/docs/end-to-end-encryption-user-guide) is enabled in your workspace before using this action.

:::

Resets the user's End-to-End Encryption key. Use this when the user has lost their key, cannot decrypt messages, or requires re-verification as a security measure.

Resetting a user's E2EE key **logs the user out** of the workspace. When they log back in, a new encryption key is generated automatically. Access to encrypted rooms is restored as soon as **at least one other room member is online**. If all members are offline, access is restored once someone comes online.

To reset the E2EE key:

1.  Open the kebab menu (⋮) next to the user and select **Reset E2EE password**.

2.  In the confirmation modal, click **Reset**.

### Reset TOTP {#reset-totp}

:::warning

Ensure [Two-Factor Authentication](/docs/two-factor-authentication-configuration) is enabled in your workspace and that the user has [enabled a 2FA method](/docs/two-factor-authentication-user-guide) for their account. The **Reset TOTP** option is only shown when these conditions are met.

:::

Resets the user's TOTP (Time-based One-Time Password). Use this when the user cannot access their authenticator app or as a security measure.

Resetting the TOTP **logs the user out**. The user can set up 2FA again after they log back in by going to their profile settings and [enabling 2FA](/docs/two-factor-authentication-user-guide).

To reset the TOTP, open the kebab menu (⋮) next to the user and select **Reset TOTP**.

### Deactivate {#deactivate}

Revokes the user's access. Deactivated users cannot log in, but their account information, settings, DM rooms, and messages remain stored. Use this option when you need to temporarily revoke access or retain the user's information. To deactivate a user, open the kebab menu (⋮) next to the user and select **Deactivate**. Deactivated users appear in both the **All** and **Deactivated** tabs.

#### Deactivating a room's last owner {#deactivating-a-rooms-last-owner}

If the user is the last owner of any room, Rocket.Chat asks you to confirm before deactivating. What happens next depends on whether the room has other members:

- **The room has other members:** the member who joined earliest is promoted to owner. The room is kept.

- **The user is the room's only member:** the room is deleted. Every discussion created inside that room is deleted with it, including discussions that other users are members of.

The confirmation prompt lists only the rooms that will be deleted. It does not list the discussions inside them. Before deactivating a user, check whether they are the sole owner and member of any private room and transfer ownership or add another member first.

:::warning

When a user is deactivated, Rocket.Chat immediately revokes their active sessions. The user's login tokens are cleared and their OAuth access tokens, refresh tokens, and authorization codes are revoked, so they can no longer call the REST API with previously issued credentials. Reactivating the user restores their ability to log in, but they will need to sign in again to start a new session.

:::

### Activate {#activate}

Restores access for a deactivated user. Available only for users with the `Deactivated` status.

To reactivate a user, open the kebab menu (⋮) next to the user and select **Activate**. The user regains access to their account immediately.

### Delete {#delete1}

Removes the user's account from the workspace. You can control how a deleted user's messages are handled using the **Message Erasure Type** field in the [Message](/docs/message) settings.

To delete a user, open the kebab menu (⋮) next to the user and select **Delete**.

Deleting a user can't be undone, and Rocket.Chat doesn't record who deleted the user. User deletions don't appear in Audit Logs or Security Logs. Rocket.Chat keeps a copy of the deleted user's record in the database for 30 days. The copy includes when the user was deleted, but not who deleted them. On self-managed workspaces, you can compare this time with your own server or identity provider logs during those 30 days. To remove a user's access but keep their account, [deactivate](/docs/manage-workspace-users#deactivate) them instead.

:::note

Rocket.Chat also provides REST API endpoints for managing users. For details, see [Users API](https://docs.rocket.chat/v1-api/apidocs/users-api).

:::

## Next steps {#next-steps}

To learn about the default roles and what each one can do, see [Roles in Rocket.Chat](/docs/roles-in-rocketchat).
