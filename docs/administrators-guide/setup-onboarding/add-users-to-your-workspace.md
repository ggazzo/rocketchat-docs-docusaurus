---
title: "Add Users to Your Workspace"
description: "Learn how to invite and add users in Rocket Chat. Enable secure collaboration and team growth."
slug: /docs/add-users-to-your-workspace
sidebar_position: 11
custom_edit_url: null
---

# Add Users to Your Workspace
Once your workspace is set up and secured, you can bring in your users. This guide shows you the ways to add users and how to choose the right one for your organization.

To view and manage users, go to **Manage** → **Workspace** → **Users**. The **Users** screen lists all workspace users, including app and bot accounts.

## Before you begin {#before-you-begin}

- **Email**: Email invitations and random passwords sent by email only work if email is configured. For instructions, see [Configure Email](/docs/configure-email).

- **Sign-up settings**: Decide who can create an account before you invite anyone. For instructions, see [Secure Sign-up and Sign-in](/docs/secure-sign-up-and-sign-in).

- **Seats**: Each user occupies a seat on your plan. For details, see [Seats FAQ](https://docs.rocket.chat/docs/seats-faq).

## Choose a method {#choose-a-method}

|                                                     |                                                                             |
|-----------------------------------------------------|-----------------------------------------------------------------------------|
| Method                                              | Best for                                                                    |
| [Invite users by email](#invite-users-by-email)     | A small group of people who create their own accounts                       |
| [Add a new user manually](#add-a-new-user-manually) | Creating accounts yourself, with roles and passwords set in advance         |
| [Share an invite link](#share-an-invite-link)       | Inviting people to a specific room with one link                            |
| [Import users in bulk](#import-users-in-bulk)       | Moving many users at once, for example from Slack or a CSV file             |
| [Connect LDAP or SSO](#connect-ldap-or-sso)         | Organizations that already manage users in a directory or identity provider |

## Invite users by email {#invite-users-by-email}

:::warning

If your SMTP server is not configured, a warning appears asking you to set it up. To complete the setup, follow the steps in [Configure Email](/docs/configure-email#configure-smtp-settings).

The invitation email links to your workspace, and invitees create their own account there. Make sure they can: either set the registration form to **Public**, or let them sign in with SSO. For details, see [Secure Sign-up and Sign-in](/docs/secure-sign-up-and-sign-in).

:::

To invite users:

1.  Go to **Manage** → **Workspace** → **Users**.

2.  Click **Invite** in the top-right corner. The **Invite members** panel appears.

3.  In the **Send invitation email** field, enter one or more email addresses. You can paste multiple emails separated by commas or line breaks.

4.  Click **Send**. A confirmation message indicates that the invitations are being sent.

5.  Each invited user receives an email with the subject "You have been invited to \[workspace name\]" and a **Join chat** button.

The email invitation includes:

- the workspace name

- a link to join using the **Join chat** button

- a brief message inviting the user to access the workspace

After a user accepts the invitation and logs in, their account appears on the **Users** screen.

## Add a new user manually {#add-a-new-user-manually}

To manually create a user account:

1.  Go to **Manage** → **Workspace** → **Users**.

2.  Click **New user** in the upper-right corner. The form to add a user appears.

3.  Complete the user information form with the required details:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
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
<td data-colwidth="365"><p><strong>Email</strong>*</p></td>
<td data-colwidth="365"><p>Enter the email address for the user. This email is used for login notifications and workspace communication. If email is required for login in your workspace, this field is mandatory.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Mark email as verified</strong></p></td>
<td data-colwidth="365"><p>Marks the email address as already verified. This prevents the user from needing to verify it themselves. Use this if <a href="/rocketchat-docs-docusaurus/docs/accounts#configure-user-registration-settings">email verification</a> is required in your workspace settings.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Name</strong>*</p></td>
<td data-colwidth="365"><p>The full name of the user as it will appear in the workspace.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Username</strong>*</p></td>
<td data-colwidth="365"><p>A unique identifier used for mentions and login.</p>
<ul>
<li><p>Usernames can include letters, numbers, hyphens, underscores, and periods.</p></li>
<li><p>Spaces and other special characters are not allowed.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Voice call extension</strong></p></td>
<td data-colwidth="365"><p>Enter the voice call extension for the user, if required for <a href="/rocketchat-docs-docusaurus/docs/configure-voice-via-sip-integration#step-4-assign-extensions-to-users">Rocket.Chat Voice</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Password</strong></p></td>
<td data-colwidth="365"><ol>
<li><p><strong>Set randomly and send by email:</strong> Generates a random password automatically and emails it to the user.</p></li>
</ol>
<ul>
<li><p>This option requires <a href="/rocketchat-docs-docusaurus/docs/configure-email#configure-smtp-settings">SMTP email</a> to be configured.</p></li>
<li><p>The user receives a temporary password and will be prompted to change it after the first login.</p></li>
</ul>
<ol>
<li><p><strong>Set manually:</strong> Manually enter and confirm a password for the user. If <a href="/rocketchat-docs-docusaurus/docs/set-password-policy-and-history">password policies</a> are enabled, password strength validation appears during entry.</p></li>
</ol></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Require password change</strong></p></td>
<td data-colwidth="365"><p>Forces the user to change their password the first time they log in. This option applies only when a manual password is set.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Roles</strong>*</p></td>
<td data-colwidth="365"><p>Assign one or more <a href="/rocketchat-docs-docusaurus/docs/roles-in-rocketchat">roles</a> to the user. Roles define permissions and the level of access the user has in the workspace.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Join default channels</strong></p></td>
<td data-colwidth="365"><p>Automatically adds the user to the workspace’s default channels on first login.</p>
<p>For example, <code>#general</code> is commonly configured as a default channel.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Send welcome email</strong></p></td>
<td data-colwidth="365"><p>Sends an email inviting the user to join the workspace. This feature requires <a href="/rocketchat-docs-docusaurus/docs/configure-email#configure-smtp-settings">SMTP email configuration.</a></p></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Bio</strong></p></td>
<td data-colwidth="365"><p>A short description or introduction that appears in the user’s profile.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Nickname</strong></p></td>
<td data-colwidth="365"><p>An alternate display name the user can use instead of their full name.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Phone number</strong> and <strong>Label</strong></p></td>
<td data-colwidth="365"><p>Optional phone numbers for the user, in the <strong>Phone Numbers</strong> section. The form starts with one empty row. If you leave it empty, the user is created without a phone number.</p>
<ul>
<li><p>In <strong>Phone number</strong>, enter the number, for example <code>+15550100101</code>.</p></li>
<li><p>In <strong>Label</strong>, you can name the number, for example Home. A label can have up to 50 characters. In the user's details, each label appears above its number.</p></li>
<li><p>To add another number, click <strong>Add number</strong>. A user can have up to 10 phone numbers.</p></li>
<li><p>To remove a number, click the <strong>Remove</strong> icon next to it.</p></li>
<li><p>If a number is invalid or a label is longer than 50 characters, an error appears under that field when you save, and nothing is saved until you correct it.</p></li>
</ul></td>
</tr>
<tr class="even">
<td colspan="2" data-colwidth="365,365"><p><strong>User Status</strong></p></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Show status</strong></p></td>
<td data-colwidth="365"><p>Turn off to make the user always appear Offline to everyone. The user can't change their status while it's off.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Status message</strong></p></td>
<td data-colwidth="365"><p>A short message shown alongside the user's status (for example, "In a meeting").</p></td>
</tr>
</tbody>
</table>

1.  Click **Add user**.

The account is created immediately. Manually created users are shown as **Pending** until they log in for the first time, after which they appear as **Active**.

:::note

To modify any user details, select the user and edit the information in the **User Info** panel. You can also update the user’s profile picture from the same panel. For details, see [Manage Workspace Users](/docs/manage-workspace-users).

:::

## Share an invite link {#share-an-invite-link}

An invite link adds people to a specific room. If they don't have an account yet, the link prompts them to sign up first.

To create a link, open a room, go to the **Members** panel, and click **Invite link**. You can set how long the link stays valid and how many times it can be used. For instructions, see [Manage Room Members](/docs/manage-room-members).

To see and revoke all invite links in the workspace, go to **Manage** → **Workspace** → **Invites**.

## Import users in bulk {#import-users-in-bulk}

To add many users at once, import them from another platform or a file.

1.  Go to **Manage** → **Workspace** → **Import**.

2.  Click **Import new file**, and choose the import type that matches your data, such as **Slack**, **Slack's Users CSV**, or **CSV**.

For the full steps and file formats, see [Data Migration](/docs/data-migration).

## Connect LDAP or SSO {#connect-ldap-or-sso}

If your organization manages users in a directory or an identity provider, connect it to Rocket.Chat. Users then sign in with their existing accounts, and you don't have to create accounts one by one. For instructions, see [LDAP](/docs/ldap) and [Authentication & SSO](/docs/authentication).

If third-party [authentication services](/docs/oauth) (such as GitHub or Google) are enabled, users can also register using those services.

## About the `rocket.cat` bot {#about-the-rocketcat-bot}

The `rocket.cat` bot is included by default in Rocket.Chat workspaces. It provides administrators with updates, alerts, and notifications about version changes and other important events. Like any other workspace user, the bot account can be customized, deactivated, or deleted if required.

:::note

Rocket.Chat supports REST API endpoints that enable you to manage users. In the REST API, a user's phone numbers are a `phones` list. Each entry has a `number` and an optional `label`. A `users.update` request that sends the single `phone` field fails with a `400` error. Send `phones` instead. For details, see [Users API](https://docs.rocket.chat/v1-api/apidocs/users-api).

:::

## Next steps {#next-steps}

Help your users sign in and install the apps. For instructions, see [Help Your Users Connect](/docs/help-your-users-connect).
