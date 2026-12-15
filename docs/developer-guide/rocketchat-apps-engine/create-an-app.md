---
title: "Create an App"
description: "Step-by-step guide to creating an app with Rocket Chat Apps-Engine. Build secure extensions and collaboration tools."
slug: /docs/create-an-app
sidebar_position: 2
custom_edit_url: null
---

# Create an App
In this guide, you'll use the Apps-Engine CLI to create a simple Hello World app, deploy it to your workspace, and check that it works.

:::warning

Before continuing, make sure you’ve completed the CLI installation and environment setup. You can follow the full instructions here: [**Getting Started with Apps-Engine**](/docs/getting-started-with-apps-engine#installing-appsengine-cli)

:::

## Step 1: Create the app {#step-1-run-the-create-command}

1.  Open a terminal and go to the folder where you want to create your app.

2.  Run:

    ```
    rc-apps create
    ```

3.  Enter your app details when prompted. You can use these example values:

    1.  **App Name:** `Hello World`

    2.  **App Description:** `A basic app that prints Hello World!`

    3.  **Author’s Name:** `John`

    4.  **Author’s Home Page:** `rocketchat.com`

    5.  **Author’s Support Page:** `support.rocketchat.com`

When the app is created, you'll see:

```
Creating a Rocket.Chat App in .../hello-world... done!
```

The CLI creates a new folder named after your app (for example, `hello-world`) and installs the app's dependencies.

:::note

You can skip the prompts by passing the details as flags:

```
rc-apps create -n "Hello World" -d "A basic app that prints Hello World!" -a "Jane Doe" -H "https://example.com" -s "https://example.com/support"
```

:::

## Step 2: Open the app folder in your code editor {#step-2-open-the-app-folder-in-visual-studio}

1.  Open Visual Studio Code (or Cursor).

2.  Go to **File → Open Folder** and select the app folder you just created (for example, `hello-world`).

3.  Open a terminal inside the editor with **Terminal → New Terminal**. Run the remaining commands from the app folder.

## Step 3: Understand the app structure {#step-3-understand-the-app-structure}

The app folder contains these files:

|                                                 |                                                                         |
|-------------------------------------------------|-------------------------------------------------------------------------|
| File                                            | Description                                                             |
| `HelloWorldApp.ts`                              | The main app class, where you add your app's functionality              |
| `app.json`                                      | The app manifest, with your app's ID, name, version, and other metadata |
| `package.json`                                  | The app's dependencies, including the Apps-Engine definitions           |
| `icon.png`                                      | The app icon shown in the workspace                                     |
| `.rcappsconfig`                                 | Deployment settings for the CLI, such as your workspace URL.            |
| `tsconfig.json`, `tslint.json`, `.editorconfig` | TypeScript, linting, and editor configuration                           |
| `.gitignore`, `.vscode`                         | Git ignore rules and recommended VS Code extensions                     |

:::note

The main class and file names are generated from your app name. For example, an app named `Hello World` gets `HelloWorldApp.ts`. Spaces and special characters are removed from the name.

:::

### The app manifest {#the-app-manifest}

`app.json` contains the details you entered in Step 1, plus a generated app ID:

```
{
    "id": "82654fd9-d2eb-4ce3-a43a-5036357c2495",
    "version": "0.0.1",
    "requiredApiVersion": "^1.44.0",
    "iconFile": "icon.png",
    "author": {
        "name": "Your Name",
        "homepage": "https://example.com",
        "support": "https://example.com/support"
    },
    "name": "Hello World",
    "nameSlug": "hello-world",
    "classFile": "HelloWorldApp.ts",
    "description": "A basic app that prints Hello World!"
}
```

Your `id` and `requiredApiVersion` values may be different. The `classFile` property tells Apps-Engine which file contains your main app class.

### The main app class {#the-main-app-class}

A Rocket.Chat app is a TypeScript project with a main class that extends the `App` class from Apps-Engine. Open `HelloWorldApp.ts` to see it:

```
import {
    IAppAccessors,
    ILogger,
} from '@rocket.chat/apps-engine/definition/accessors';
import { App } from '@rocket.chat/apps-engine/definition/App';
import { IAppInfo } from '@rocket.chat/apps-engine/definition/metadata';

export class HelloWorldApp extends App {
    constructor(info: IAppInfo, logger: ILogger, accessors: IAppAccessors) {
        super(info, logger, accessors);
    }
}
```

The `classFile` value in `app.json` must point to this file. We recommend keeping the class name and file name the same, as the CLI generates them, so your project is easy to follow.

The constructor receives three arguments from Apps-Engine:

- `IAppInfo`**:** The app's metadata, such as its name, version, and description.

- `ILogger`**:** Writes messages to the app's logs. Access it in your class with `this.getLogger()`.

- `IAppAccessors`**:** Gives access to the accessor interfaces available to your app. Access it with `this.getAccessors()`.

For all available modules, interfaces, and types, see the [Rocket.Chat Apps TypeScript definitions](https://rocketchat.github.io/Rocket.Chat.Apps-engine/index.html).

## Step 4: Add a Hello World log {#step-4-add-a-hello-world-log}

Update the constructor in HelloWorldApp.ts to write a message to the app's logs:

```
export class HelloWorldApp extends App {
    constructor(info: IAppInfo, logger: ILogger, accessors: IAppAccessors) {
        super(info, logger, accessors);
        this.getLogger().debug('Hello, World!');
    }
}
```

When the app loads in your workspace, it logs `Hello, World!`. You'll check for this message in Step 6. For more on logging, see [App Logs](/docs/app-logs).

## Step 5: Deploy the app to your workspace {#step-5-deploy-the-app-to-your-workspace}

The CLI needs to sign in to your workspace with an admin account. We recommend using a personal access token, because it works with two-factor authentication (2FA) and with accounts that sign in through SSO.

### Option 1: Deploy with a personal access token {#option-1-deploy-with-a-personal-access-token-recommended}

1.  In your workspace, click your avatar and select **Profile**. In the **Account** menu, select **Personal Access Tokens**.

2.  Enter a name for the token, for example `rc-apps-cli`. In the dropdown next to it, select **Ignore Two Factor Authentication**.

3.  Click **Add**, then copy the **token** and your **user ID**. They're shown only once.

4.  From your app folder, run:

    ```
        rc-apps deploy --url <workspace_url> -i <user_id> -t <token>
    ```

    Replace `<workspace_url>` with your workspace URL without a trailing slash, for example `https://yourworkspace.rocket.chat`.

:::warning

If **Personal Access Tokens** isn't available in your profile, an admin needs to give your role the `create-personal-access-tokens` permission under **Manage \> Permissions**.

:::

### Option 2: Deploy with your username and password {#option-2-deploy-with-your-username-and-password}

Use the username shown in your **Profile** (not your email address) and put your password in single quotes:

```
rc-apps deploy --url <workspace_url> -u <username> -p '<password>'
```

If 2FA is enabled on your workspace, add `--i2fa`. The CLI then asks for a `2FA code`. Depending on your setup, the code is sent to your email or shown in your authenticator app.

:::note

To avoid entering your details every time, add your workspace `url`, `username`, and `password` to the `.rcappsconfig` file in your app folder. Then you can deploy by running `rc-apps deploy` (or `rc-apps deploy --update`) without any other options. The generated `.gitignore` doesn't exclude this file, so add `.rcappsconfig` to `.gitignore` or remove your password before committing your project.

:::

### Successful deployment {#successful-deployment}

When the deployment succeeds, each step is marked with a check mark:

```
Starting App Deployment to Server

Getting Server Info... ✓
Packaging the app... ✓
Uploading App... ✓
```

When you redeploy an app that's already installed using `--update`, the output also includes `App already exists - updating it.`

You may also see warnings such as `App has external module(s) as dependency` or `DeprecationWarning` messages. These don't affect your app.

### Other deploy options {#other-deploy-options}

|                |                                                                                          |
|----------------|------------------------------------------------------------------------------------------|
| Option         | Description                                                                              |
| `--update`     | Updates an app that's already installed. Use this when you redeploy after making changes |
| `--i2fa`       | Prompts for a 2FA code                                                                   |
| `-c`, `--code` | Provides the 2FA code directly                                                           |

:::note

While developing, run `rc-apps watch` with the same options as `deploy`, or with no options if your details are in `.rcappsconfig`. It redeploys your app automatically every time you save a change. If your editor has auto save turned on, each auto save also triggers a redeploy. Press **Ctrl+C** to stop watching.

:::

:::note

**Deploy manually instead:** Run `rc-apps package` to build a `.zip` file of your app. The output shows where the file was saved, for example `dist/hello-world_0.0.1.zip`. In your workspace, go to **Marketplace → Private Apps** and click **Upload private app**. Under **Install from file**, click **Browse Files**, select the `.zip` file, and click **Install**.

:::

## Step 6: Check that the app works {#step-6-check-that-the-app-works}

1.  In your workspace, open the **Marketplace** and select **Private Apps**.

2.  Select your app. It appears with the **Enabled** status.

3.  Open the **Logs** tab. The newest entries appear at the top.

4.  Optionally, set the **Event** filter to `construct` to show only the entries from when your app was loaded.

5.  Find the `construct` entry. One of its lines contains your `Hello, World!` message:

    ![](/img/d360/image%28380%29.png)

The other log entries, such as `onInstall`, `initialize`, `onEnable`, and `setStatus`, show your app moving through its lifecycle. They're expected. To learn more, see the [App Development Lifecycle](/docs/app-development-lifecycle) article.

:::note

When you change your code and redeploy with `--update`, the logs show a new `construct` entry, followed by `onUpdate`. If your message doesn't appear, make sure you saved the file before deploying.

:::

You've created and deployed your first Rocket.Chat app. Continue to [Extend App Capabilities](/docs/extend-app-capabilities) to add features such as slash commands and event handlers.

------------------------------------------------------------------------

## Apps-Engine CLI commands {#appsengine-cli-commands1}

To see all commands, run `rc-apps help`. To see the options for a specific command, add `--help` (for example, `rc-apps deploy --help`).

|                        |                                                                                     |
|------------------------|-------------------------------------------------------------------------------------|
| Command                | Description                                                                         |
| `rc-apps create`       | Creates a new app project with the required file structure                          |
| `rc-apps generate`     | Adds boilerplate code to your app for an API endpoint, a slash command, or settings |
| `rc-apps package`      | Builds your app and packages it as a `.zip` file in the `dist` folder               |
| `rc-apps deploy`       | Deploys your app to a workspace                                                     |
| `rc-apps watch`        | Watches your app files and redeploys automatically when they change                 |
| `rc-apps login`        | Logs in to Rocket.Chat Cloud                                                        |
| `rc-apps logout`       | Logs out of Rocket.Chat Cloud and removes your saved credentials                    |
| `rc-apps submit`       | Submits your app to the Rocket.Chat Marketplace for review                          |
| `rc-apps autocomplete` | Shows how to set up shell autocomplete (macOS and Linux only)                       |
| `rc-apps help`         | Shows help for the CLI                                                              |

## Troubleshooting {#troubleshooting1}

<details>
<summary>Error: Invalid username and password or missing 2FA code (if active)</summary>

The CLI reached your workspace but couldn't sign in. This error appears even when 2FA is turned off, so check your credentials first:

1.  Make sure you're using the username shown in your **Profile**. It may be different from your email address.

2.  Make sure your password is in single quotes, so special characters don't break the command.

3.  Log out of the workspace and log back in with the same username and password. If you normally sign in with Google or another SSO provider, your account may not have a password. Set one under **Profile → Security**, or [deploy with a personal access token.](/docs/create-an-app#option-1-deploy-with-a-personal-access-token-recommended)

4.  If 2FA is enabled on your workspace, add `--i2fa` to the command and enter the code when prompted.

</details>

<details>
<summary>Warnings during deployment or other CLI commands</summary>

- Messages such as `App has external module(s) as dependency` or `DeprecationWarning` (for example, about `punycode`, `util.isArray`, or `util.isDate`) are harmless and don't affect your app.

- `Option 'moduleResolution=node10' is deprecated` **error in VS Code**

  - Your editor checks the project with its own built-in TypeScript version, which is newer than the one your app uses. This error doesn't affect building or deploying your app. To remove it, open any `.ts` file, press **Cmd+Shift+P** (macOS) or **Ctrl+Shift+P** (Windows/Linux), run **TypeScript: Select TypeScript Version**, and choose **Use Workspace Version**.

- `TypeError: Cannot read properties of undefined (reading 'message')` **after** `rc-apps create`

  - This is a known issue in some CLI versions and doesn't affect app creation. Check that your app folder was created, then continue.

- `Failed to resolve module: @rocket.chat/ui-kit` **or** `@rocket.chat/icons` **when deploying**

  - New apps include these modules automatically. If your project was created with an older CLI version, install them from your app folder:

    ```
    npm install @rocket.chat/ui-kit @rocket.chat/icons
    ```

  Then run the deploy command again.

</details>
