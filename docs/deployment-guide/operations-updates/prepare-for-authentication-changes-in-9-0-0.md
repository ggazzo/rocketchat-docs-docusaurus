---
title: "Prepare for Authentication Changes in 9.0.0"
slug: /docs/prepare-for-authentication-changes-in-9-0-0
sidebar_position: 2
custom_edit_url: null
---

# Prepare for Authentication Changes in 9.0.0
:::warning

In Rocket.Chat 9.0.0 and later:

- LDAP, SAML, and Custom OAuth require [a premium plan](/docs/our-plans). Community workspaces that use them must [upgrade their plan](/docs/our-plans) or move users to an authentication method available in [Community](/docs/our-plans#community-workspaces) before updating.

- Atlassian Crowd and the Drupal, Facebook, GitHub Enterprise, LinkedIn, Meteor, X (formerly Twitter), WordPress, and Dolphin logins are removed on all plans. Workspaces on any plan must move users who sign in with them to another login method before updating.

Otherwise, these users are unable to log in after the update.

:::

In this guide, workspace administrators will learn how to:

- [Prepare your Community workspace before updating to 9.0.0](/docs/prepare-for-authentication-changes-in-9-0-0#prepare-a-community-workspace-for-900)

- [Move Atlassian Crowd users to another login method](/docs/prepare-for-authentication-changes-in-9-0-0#move-atlassian-crowd-users-to-another-login-method)

- [Recover access after updating to 9.0.0](/docs/prepare-for-authentication-changes-in-9-0-0#recover-access-after-upgrading-to-900)

- [Troubleshoot common login issues](/docs/prepare-for-authentication-changes-in-9-0-0#troubleshooting)

## Authentication methods in Rocket.Chat 9.0.0 {#authentication-methods-in-rocketchat-900}

The following table shows which authentication methods are available on each plan from Rocket.Chat 9.0.0:

|                                                    |               |                                              |
|----------------------------------------------------|---------------|----------------------------------------------|
| Authentication method                              | Community     | Starter, Commercial, Government, and Defense |
| Local authentication (username/email and password) | Available     | Available                                    |
| Google, GitHub, GitLab, Apple, and Nextcloud       | Available     | Available                                    |
| LDAP                                               | Not available | Available                                    |
| SAML                                               | Not available | Available                                    |
| Custom OAuth                                       | Not available | Available                                    |

Depending on whether you want to keep your current authentication provider, choose one of the following:

1.  **Keep LDAP, SAML, or Custom OAuth**: Before you update to 9.0.0, [upgrade from Community to Starter](https://docs.rocket.chat/docs/change-your-workspace-plan#upgrade-from-community-to-starter) or [contact Sales to purchase a premium plan](/docs/our-plans).

    @@ADM_OPEN note@@

    Starter is available free of charge for eligible organizations with up to 50 users and one workspace per organization.

    @@ADM_CLOSE@@

2.  **Stay on the Community plan**: [Prepare your Community workspace](/docs/prepare-for-authentication-changes-in-9-0-0#prepare-a-community-workspace-for-900) so that administrators and users can log in with a supported method after the update.

## Prepare your Community workspace before updating to 9.0.0 {#prepare-a-community-workspace-for-900}

If you plan to remain on the Community plan, complete the following steps before you update to 9.0.0.

:::warning

Before upgrading, make sure at least one workspace administrator can log in with a local Rocket.Chat username and password.

:::

### Step 1: Show the default login form {#step-1-show-the-default-login-form}

Workspaces that use an external authentication provider sometimes hide the default username and password fields. To show them on the login page:

1.  Go to **Manage → Workspace → Settings → Layout → Login**.

2.  Enable **Show Default Login Form**.

3.  Click **Save Changes**.

The login page now displays the username or email and password fields. For more details, see [Customize Workspace Layout](/docs/customize-workspace-layout).

### Step 2: Set a local password for an administrator {#step-2-set-a-local-password-for-an-administrator}

Give at least one administrator a local Rocket.Chat password that doesn't depend on an external identity provider.

:::note

If the administrator currently signs in with LDAP, SAML, or OAuth, set the local password on their existing account. You don't need to create a new account.

:::

1.  Go to **Manage** **→ Workspace → Users**.

2.  Select a user with the `admin` role and click **Edit**.

3.  Under **Password**, select **Set manually**.

4.  Enter and confirm a secure password.

5.  Click **Save user**.

If your workspace [email](/docs/configure-email) is configured, you can select **Set randomly and send by email** instead. For additional protection, create a dedicated emergency administrator account that uses local authentication.

### Step 3: Review account and email settings {#step-3-review-account-and-email-settings}

1.  Go to **Manage → Workspace → Settings → Accounts** and review the following settings:

|                                           |                                                                             |
|-------------------------------------------|-----------------------------------------------------------------------------|
| Setting                                   | Recommendation                                                              |
| **Allow Password Change**                 | Enable to let users update their local passwords.                           |
| **Allow Password Change for OAuth Users** | Enable if OAuth users need to set local passwords.                          |
| **Password Reset**                        | Under **Registration**, enable to allow users to reset forgotten passwords. |
| **Require email verification to login**   | If enabled, make sure affected users have verified email addresses.         |

1.  Go to **Manage → Workspace → Settings → Email → SMTP**. Click **Send a test mail to my user** to confirm that emails work if users attempt to reset their passwords by email. A test email arrives in your inbox if SMTP is configured correctly.

For more details, see [Accounts Settings](/docs/accounts) and [Configure Email](/docs/configure-email).

### Step 4: Test local login {#step-4-test-local-login}

1.  Open your workspace in a private or incognito browser window.

2.  In the username or email and password fields, enter the administrator credentials you set in [Step 2](/docs/prepare-for-authentication-changes-in-9-0-0#step-2-set-a-local-password-for-an-administrator).

3.  Log in and confirm that you can access **Manage → Workspace**.

If you can't log in, resolve the issue before you update your workspace.

### Step 5: Move other users to a supported login method {#step-5-move-other-users-to-a-supported-login-method}

Users who currently sign in with LDAP, SAML, or Custom OAuth need a login method available on Community. You can do any of the following:

- Set local passwords for existing users in **Manage → Workspace → Users**.

- Ask users to [set their own passwords](/docs/manage-your-account-settings#password) if the **Allow Password Change** setting is enabled.

- Migrate users to a supported OAuth provider, verifying that they retain access to their existing accounts.

Test the new authentication method before disabling the previous one.

After you complete these steps, review the [Guidelines for Updating Rocket.Chat](/docs/guidelines-for-updating-rocketchat) and update your workspace to 9.0.0.

## Move Atlassian Crowd users to another login method {#move-atlassian-crowd-users-to-another-login-method}

:::danger

Atlassian Crowd sign-in is removed in Rocket.Chat 9.0.0 and isn't available on any plan.

:::

Rocket.Chat 9.0.0 removes the Atlassian Crowd integration, including the Crowd login and the scheduled Crowd user sync. When you update, the Crowd settings and the sync job are deleted, and the **Atlassian Crowd** group no longer appears in **Manage → Workspace → Settings**. Users created through Crowd keep their accounts, profile data, roles, and room memberships, but they need another way to log in.

Before you update, choose one or more of the following for your Crowd users:

- **Use LDAP**: Crowd provides an LDAP interface, so you can [configure an LDAP connection](/docs/ldap-connection) to Crowd or to the directory behind it. LDAP is available on Starter, Commercial, Government, and Defense. For LDAP to log users in to the accounts that Crowd created, enable **Merge existing users** in **Manage → Workspace → Settings → LDAP → Data sync**, and make sure each LDAP username matches the user's Rocket.Chat username. Otherwise, LDAP rejects the login because an account with that username already exists. For details, see [LDAP Data Sync Settings](/docs/ldap-data-sync-settings). Test with one Crowd user before you move everyone.

- **Use local passwords**: Set local passwords for existing users, or ask users to set their own, as described in [Step 5](/docs/prepare-for-authentication-changes-in-9-0-0#step-5-move-other-users-to-a-supported-login-method). After the update, users can also click **Forgot your password?** on the login page if **Password reset** is enabled in **Manage → Workspace → Settings → Accounts → Registration** and workspace email delivery works.

If your administrators sign in with Crowd, complete [Step 2](/docs/prepare-for-authentication-changes-in-9-0-0#step-2-set-a-local-password-for-an-administrator) and [Step 4](/docs/prepare-for-authentication-changes-in-9-0-0#step-4-test-local-login) first so that at least one administrator can log in after the update. These steps apply on every plan.

## Recover access after updating to 9.0.0 {#recover-access-after-upgrading-to-900}

If you have already updated your workspace to 9.0.0 and can't log in, use any of the following recovery options:

### Option 1: Log in with local credentials {#option-1-log-in-with-local-credentials}

If you already have a local password:

1.  Go to your Rocket.Chat workspace.

2.  Log in with your local username/email and password.

If you don't have a local password, you can:

- Click **Forgot your password?** on the login page. This works only if password reset is enabled and workspace email delivery works.

- Ask another administrator who can still log in to set a password for your existing account in **Manage → Workspace → Users**.

### Option 2: Restore the default login form {#restore-the-default-login-form}

If the login page shows only external login options, enable the default login form with an environment variable or by updating MongoDB.

:::warning

These methods only restore the login form. You still need an account with a valid local password to log in.

:::

#### Method A: Use an environment variable {#use-an-environment-variable}

1.  Add the following [environment variable](/docs/deployment-environment-variables) to your Rocket.Chat deployment configuration:

    ```
    OVERWRITE_SETTING_Accounts_ShowFormLogin=true
    ```

2.  Apply the configuration and restart your Rocket.Chat server.

For deployment-specific instructions, see [Manage Settings Using Environmental Variables](/docs/manage-settings-using-environmental-variables).

#### Method B: Update the setting in MongoDB {#update-the-setting-in-mongodb}

1.  Connect to your MongoDB instance. For Docker deployments, open the MongoDB shell with:

    ```
    docker exec -it <mongodb-container-name> mongosh
    ```

2.  Select your Rocket.Chat database. This example uses `rocketchat`:

    ```
    use rocketchat
    ```

3.  Enable the default login form:

    ```
    db.rocketchat_settings.updateOne({ _id: "Accounts_ShowFormLogin" }, { $set: { value: true } })
    ```

4.  Refresh the workspace login page.

The username or email and password fields appear on the login page. Log in with your local username or email and password.

### Option 3: Reset an administrator password in MongoDB {#reset-an-administrator-password-in-mongodb}

If no administrator can log in and none has a local password, set a new password on an existing administrator account directly in MongoDB. You need access to the workspace database.

:::warning

Only authorized administrators should modify the database directly. Back up the database before you start, and never store plain-text passwords in MongoDB.

:::

1.  Open the MongoDB shell and select your Rocket.Chat database:

    ```
    use rocketchat
    ```

2.  Generate and copy a bcrypt hash of a temporary password. This example uses Python with the `bcrypt` package installed:

    ```
    import bcrypt

    password = b"YourSecureTemporaryPassword"
    print(bcrypt.hashpw(password, bcrypt.gensalt(rounds=10)).decode())
    ```

3.  Update the administrator's password. Replace `<admin-username>` with the existing administrator username and `<bcrypt-hash>` with the hash from the previous step:

    ```
    db.users.updateOne(
      { username: "<admin-username>" },
      {
        $set: {
          "services.password.bcrypt": "<bcrypt-hash>"
        }
      }
    )
    ```

    The command result shows one matched and one modified document.

4.  Open your workspace and log in with the administrator username and the temporary password.

5.  Change the temporary password to a new secure password.

6.  Confirm that you can access workspace administration.

For more details, see [Restoring an Admin User](/docs/restoring-an-admin-user).

### Option 4: Change your workspace plan {#option-4-change-your-workspace-plan}

If you want to continue using LDAP, SAML, or Custom OAuth, contact the Rocket.Chat Sales team to upgrade to a [premium plan](/docs/our-plans) that supports these authentication methods. Eligible Community workspaces can upgrade to the free Starter plan through the Rocket.Chat Cloud Portal. See [Change Your Workspace Plan](https://docs.rocket.chat/docs/change-your-workspace-plan#upgrade-from-community-to-starter) for more details.

After the license for the new plan has been synchronized with your workspace, try logging in with your previous authentication method. If the license does not synchronize automatically and you cannot access the workspace administration interface, contact your deployment administrator or Rocket.Chat Support for assistance.

## Troubleshooting {#troubleshooting}

|                                                                       |                                                                                                                                                                                                                                                    |
|-----------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Issue                                                                 | Resolution                                                                                                                                                                                                                                         |
| **LDAP, SAML, or Custom OAuth login no longer works.**                | Move users to a login method available on Community, or [change your workspace plan](https://docs.rocket.chat/docs/change-your-workspace-plan).                                                                                                    |
| **Users who signed in with Atlassian Crowd can't log in.**            | The Atlassian Crowd integration is removed. Move users to LDAP or local passwords. See [Move Atlassian Crowd users to another login method](/docs/prepare-for-authentication-changes-in-9-0-0#move-atlassian-crowd-users-to-another-login-method). |
| **The username and password fields are missing from the login page.** | Enable **Show Default Login Form** with an environment variable or MongoDB. See [Restore the default login form](/docs/prepare-for-authentication-changes-in-9-0-0#restore-the-default-login-form).                                                |
| **An administrator doesn't have a local password.**                   | Ask another administrator to set one, or [reset the password in MongoDB](/docs/prepare-for-authentication-changes-in-9-0-0#reset-an-administrator-password-in-mongodb).                                                                            |
| **Password reset emails don't arrive.**                               | Check that **Password Reset** is enabled and that SMTP is configured correctly. See [Review account and email settings](/docs/prepare-for-authentication-changes-in-9-0-0#step-3-review-account-and-email-settings).                               |
| **A user can't log in after moving to a supported OAuth provider.**   | Check that the provider is linked to the user's existing Rocket.Chat account.                                                                                                                                                                      |
| **No administrator can access the workspace.**                        | Follow the [Restoring an Admin User](/docs/restoring-an-admin-user) procedure.                                                                                                                                                                     |
| **The Starter license doesn't appear in the workspace.**              | Check license synchronization. If it still doesn't appear, contact your deployment administrator or Rocket.Chat Support.                                                                                                                           |

## Next steps {#next-steps}

After you restore access, confirm that all administrators and users can log in with a method available on your current plan. Refer to [Deprecated and Phasing Out Features](/docs/deprecated-and-phasing-out-features) for changes that affect your workspace.

## Related topics {#related-topics}

- [Authentication & SSO](/docs/authentication)

- [Accounts Settings](/docs/accounts)

- [Manage Workspace Users](/docs/manage-workspace-users)

- [Customize Workspace Layout](/docs/customize-workspace-layout)

- [Restoring an Admin User](/docs/restoring-an-admin-user)

- [Change Your Workspace Plan](https://docs.rocket.chat/docs/change-your-workspace-plan)
