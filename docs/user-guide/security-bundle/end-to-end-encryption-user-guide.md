---
title: "End-to-End Encryption User Guide"
description: "Set up end-to-end encryption in Rocket Chat. Protect secure communications and ensure resilience."
slug: /docs/end-to-end-encryption-user-guide
sidebar_position: 2
custom_edit_url: null
---

# End-to-End Encryption User Guide
**End-to-end encryption (E2EE)** provides secure communication by ensuring that only the message sender and intended recipients can read the content of messages and files, using encryption keys. Rocket.Chat supports E2EE for private [rooms](/docs/manage-rooms) and [direct messages](/docs/direct-messages), offering enhanced privacy and security.

## Enabling E2EE {#enabling-e2ee}

To activate E2EE, the workspace administrator must enable it in the workspace settings: **Manage → Workspace → Settings → End-to-end encryption**

For additional details about configuration and behavior, see the [Configure E2E Encryption](https://docs.rocket.chat/docs/e2e-encryption) guide.

:::warning

**Important considerations before enabling E2EE**

- **Encrypted messages will not appear in search results.**

- **Encrypted content cannot be audited or monitored.**

- **Bots may be unable to access encrypted messages unless they explicitly support E2EE.**

Found a bug? [Report it to Rocket.Chat](/docs/contribute-through-bug-reporting).

:::

## Save your E2EE password {#save-your-e2ee-password}

Once E2EE is enabled, a “**Save your new E2EE password”** banner appears at the top of your workspace. Follow these steps to save your password:

1.  Click the **Save your new E2EE password** banner. A modal opens displaying your new E2EE password.

2.  Click **Copy** to securely save your password.

3.  Click **I saved my password** to confirm and finish the process.

:::warning

This password is shown **only once** and is **not stored on Rocket.Chat servers**. Store it securely, you will need it to decrypt encrypted messages on any device.

:::

Once your E2EE password is saved, you can start creating encrypted rooms and sending encrypted direct messages.

## Enter your E2EE password {#enter-your-e2ee-password}

Whenever you log in, an “**Enter your E2E password”** banner appears at the top of your workspace.

To unlock your encrypted rooms and messages:

1.  Click the **Enter your E2E password** banner. A modal opens, prompting you to enter your encryption password.

2.  Enter the E2EE password you previously saved.

3.  Click **Enable encryption** to confirm.

If the password is incorrect, an error appears:

- **“Wasn't possible to decode your encryption key to be imported.”**  
  *Your encryption password seems wrong. Click here to try again.*

To retry, click the link in the banner and re-enter your password.

## Change your E2EE password {#change-your-e2ee-password}

You can update your E2EE password from your account settings. To access this setting, click your **Profile icon**, then go to **Account → Security**. You’ll see the **Security** page with options to change or reset your E2EE password.

To set a new E2EE password:

1.  Under **Change E2EE password**, enter your new password in the **New E2EE password** field.

2.  Make sure your password meets all of the following requirements. Note that these requirements are fixed. Workspace administrators can't change them:

    - At least **30 characters** long

    - Contains at least **one uppercase letter**

    - Contains at least **one lowercase letter**

    - Contains at least **one number**

    - Contains at least **one symbol**

3.  Once all requirements are met, click **Save changes**. After that, you’ll see a confirmation message saying **“Your encryption key was saved successfully.”**

:::warning

Changing your E2EE password updates the key used to encrypt and decrypt your messages.

:::

## Reset your E2EE password {#reset-your-e2ee-password}

You can reset your E2EE password in two ways:

1.  **From the Security settings:** Go to **Profile icon → Account → Security**, then click **Reset E2EE password**.

2.  **From the “Forgot E2EE Password?” option:** To reset your password from the login prompt, click **Forgot E2EE password?** on the **Enter E2EE password** window. This will open a confirmation modal where you can proceed to reset your encryption password.

### What happens when you reset your password {#what-happens-when-you-reset-your-password}

- You will be logged out immediately.

- After logging back in, Rocket.Chat generates a new E2EE password.

- You must **re-enable encryption on all your devices**.

After you log in again, a banner will appear prompting you to Save your new E2EE password.

## Create an encrypted room {#create-an-encrypted-room}

End-to-end encryption (E2EE) is supported for the following room types:

- Direct Messages (DMs)

- Discussions

- Private channels

- Private teams

To enable E2E:

- **Direct Messages**: Enable **E2EE** from the options menu (⋮) in the DM window.

- **Discussions**: While creating a discussion (from either a public or private channel), toggle the **Encrypted** option directly in the **Create Discussion** modal.

- **Channels and Teams**: While creating a private channel or team, open the **Advanced Settings** section in the **Create Channel or Create Team** modal and enable the **Encrypted** toggle.

:::warning

**Note**

- Depending on your workspace settings, new private channels may have encryption enabled automatically. You can still turn encryption off when creating the channel.

- Encryption is **not available for public channels**. If you switch a room from **Private → Public**, encryption will automatically turn off and cannot be re-enabled.

- Enabling or disabling **Broadcast** does **not** affect encryption.

:::

### Export encrypted room conversation {#export-encrypted-room-conversation}

Rocket.Chat allows end users to export messages from encrypted rooms directly from the client (web or desktop). To protect message privacy, only users with decryption rights can perform exports.

:::warning

Make sure you've entered your E2EE password before exporting, or the messages cannot be decrypted.

:::

To export messages from an encrypted room:

1.  In the encrypted room, click the **kebab menu (⋮)** and select **Export messages**.

2.  Select the messages you want to export by clicking the checkboxes next to each message.

3.  Click **Select X messages** in the footer to proceed.

4.  In the right-hand **Export messages** panel, configure the export:

    1.  **Method**: `Download file`

    2.  **Output format**: `JSON` or `PDF`

5.  Click **Download**.

6.  Check your device's default download location for the exported file.

Exported messages are decrypted and saved locally. Store and share them responsibly.

## Enable and disable E2EE in an existing room {#enable-and-disable-e2ee-in-an-existing-room}

You can enable or disable E2EE in an existing **private room**, provided that E2EE is supported for that room type.

To do that:

1.  Ensure you have [entered your E2EE password.](/docs/end-to-end-encryption-user-guide#enter-your-e2e-encryption-password)

2.  Click the kebab menu from the room header.

3.  Select **Enable E2E** or **Disable E2E.**

## Additional E2EE guides {#additional-e2ee-guides}

For more details on workspace configuration and the technical implementation of E2EE, see:

- [**Configure E2E Encryption:**](https://docs.rocket.chat/docs/e2e-encryption) A guide for administrators on enabling and managing end-to-end encryption across the workspace, including default encryption settings and feature controls.

- [**Manage Your Account Settings:**](/docs/manage-your-account-settings#endtoend-encryption) Includes options for changing, resetting, and managing your personal E2EE password

- [**Manage Your Workspace Users:**](/docs/manage-workspace-users#reset-user-e2ee-key) Provides guidance on administering user accounts and security-related tasks. This includes how to reset a user’s E2EE key if they lose their previous one or require a security reset.

- [**End-to-End Encryption Specifications:**](/docs/end-to-end-encryption-specifications) A deeper technical overview of Rocket.Chat’s E2EE implementation, including key generation, encryption workflows, and how encrypted data is managed.

- [**End-to-End Encryption FAQ**](/docs/end-to-end-encryption-faq): Addresses common questions about end-to-end encryption in Rocket.Chat.
