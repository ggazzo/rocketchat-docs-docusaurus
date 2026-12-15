---
title: "Complete the Setup Wizard"
description: "Learn how to set up your Rocket Chat workspace. Enable secure messaging, scalable collaboration, and open source flexibility with step-by-step guidance."
slug: /docs/complete-the-setup-wizard
sidebar_position: 3
custom_edit_url: null
---

# Complete the Setup Wizard
The setup wizard creates your admin account, saves your organization details, and registers your workspace with Rocket.Chat Cloud. It opens automatically the first time you open a new self-managed workspace, and it stays open until an admin completes it.

The wizard runs only once. To change your organization details afterward, see [Update Organization Details](/docs/setup-wizard).

:::note

If your workspace is already registered, the wizard has only two steps, **Admin Info** and **Organization Info**, and the registration steps are skipped.

:::

## Before you begin {#before-you-begin}

You need:

- Your workspace open in a web browser or the desktop app. The mobile app doesn't include the setup wizard. For instructions on opening your workspace, see [Access Your Workspace as Admin](/docs/access-your-workspace-as-admin).

- An email address you can access. Rocket.Chat Cloud sends a confirmation email to it during registration.

:::warning

The first person to complete the **Admin Info** step becomes the workspace admin. Complete the wizard right after deployment, before you share the workspace URL.

:::

## Step 1: Enter admin information {#step-1-enter-admin-information}

On the **Admin Info** screen, create the admin account:

- **Full name**: Your first and last name.

- **Username**: Use letters, numbers, hyphens, underscores, and periods. You can't use `admin`, `all`, or `here`.

- **Email**: Your email address. It's also saved as the organization email.

- **Password**: The requirements are shown below the field and must all be met.

Click **Next**. Rocket.Chat creates the account and signs you in as the admin.

## Step 2: Enter organization information {#step-2-enter-organization-information}

On the **Organization Info** screen, enter:

- **Organization name**

- **Organization industry**

- **Organization size**

- **Country**

Click **Next**. If your workspace is already registered, this button says **Register** instead, and clicking it completes the wizard.

## Step 3: Register your workspace {#step-3-register-your-workspace}

Registration connects your workspace to Rocket.Chat Cloud. It's required for mobile push notifications, marketplace apps, and license updates.

The wizard offers one of two registration methods. If the server can't reach the internet, **Register workspace** is unavailable and **Register offline** appears instead.

### Register online {#register-online}

1.  In **Admin email**, enter the email address of your Rocket.Chat Cloud account. If you don't have a Cloud account yet, you're prompted to create one.

2.  Accept the **Terms of Service** and **Privacy Policy**.

3.  Click **Register workspace**.

Continue to Step 4.

### Register offline {#register-offline}

Use this method for workspaces without internet access, such as air-gapped deployments.

1.  Click **Register offline**.

2.  Copy the token shown in the wizard.

3.  In a browser with internet access, sign in to Rocket.Chat Cloud, go to **Workspaces**, and click **Register self-managed**.

4.  Click **Continue offline**, and paste the token into the **Register offline workspace** dialog.

5.  Copy the text that Rocket.Chat Cloud generates.

6.  Back in the wizard, click **Next** and paste the text into the **Registration token** field.

7.  Click **Complete registration**.

The wizard closes and your workspace is ready. You can skip Step 4. For more details about offline workspaces, see [Air-gapped Workspace Registration](/docs/air-gapped-workspace-registration).

## Step 4: Confirm your registration {#step-4-confirm-your-registration}

The **Awaiting confirmation** screen shows the email address you entered and a security code.

1.  Open the email from Rocket.Chat Cloud.

2.  Check that the security code in the email matches the one on screen.

3.  Click **Verify Registration** in the email.

The wizard detects the confirmation, closes, and shows the message "Your workspace is ready to use".

If the email doesn't arrive, click **Resend** on the **Awaiting confirmation** screen, or click **Change email** to use a different address.

## Change these details later {#change-these-details-later}

To update your organization details after setup, go to **Manage** → **Workspace** → **Settings** → **Setup Wizard**. For a description of each setting, see [Update Organization Details](/docs/setup-wizard).

## Next steps {#next-steps}

- If you bought a premium plan, apply your license. For instructions, see [Manage Subscription and License](/docs/subscription).

- To re-register your workspace or register it with a token, see [Manage Workspace Registration](/docs/manage-workspace-registration).
