---
title: "Server Environment Setup"
slug: /docs/server-environment-setup
sidebar_position: 3
custom_edit_url: null
---

# Server Environment Setup
This guide walks you through configuring your local development environment required to build, test, and modify the Rocket.Chat core server from source code.

:::warning

⚠️ This is not a deployment guide. If you want to deploy a workspace for your team or organization, refer to [Deploy Rocket.Chat](/docs/deploy-rocket-chat). The recommended deployment methods are [Docker](/docs/deploy-with-docker-docker-compose) and [Kubernetes](/docs/deploy-with-kubernetes).

:::

:::note

Deno is no longer required for Rocket.Chat 8.9.0 and later.

:::

Choose the tab corresponding to your operating system:

#### Linux

## Prerequisites {#prerequisites}

- 12 GB RAM (16+ GB highly recommended)

- Use a standard user account (not root) for setup. Avoid using sudo to prevent potential file permission issues.

- Fork the [Rocket.Chat repository](https://github.com/RocketChat/Rocket.Chat) on GitHub.

:::note

The following steps use Ubuntu as the reference distribution, but apply to most Debian-based distributions.

:::

## Step 1: Clone the Rocket.Chat Repo {#step-1-clone-the-rocketchat-repo}

1.  Update system packages and install core build utilities:

    ```
    sudo apt update && sudo apt dist-upgrade -y
    sudo apt install git curl unzip make build-essential python3 g++
    ```

2.  Clone the forked repository:

    ```
    git clone https://github.com/<your-username>/Rocket.Chat.git
    ```

3.  Navigate to the Rocket.Chat root directory:

    ```
    cd Rocket.Chat
    ```

    @@ADM_OPEN note@@

    Unless otherwise specified, run all subsequent commands in this guide from this Rocket.Chat root directory.

    @@ADM_CLOSE@@

## Step 2: Setting up Node.js and Yarn {#step-1-setting-up-nodejs-and-yarn}

1.  Install [Node Version Manager (nvm)](https://github.com/nvm-sh/nvm) to manage Node.js versions required for Rocket.Chat:

    ```
    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.6/install.sh | bash
    source ~/.bashrc
    nvm --version
    ```

2.  Inspect package.json to identify the required [Node.js](https://nodejs.org/en) version:

    ```
    cat package.json | grep -A4 engines | grep node
    ```

3.  Install that Node.js version with [nvm](https://github.com/nvm-sh/nvm), replacing `x.x.x` with the version from the previous step:

    ```
    nvm install x.x.x
    ```

4.  Verify the installed Node.js version:

    ```
    node -v
    ```

5.  Install Yarn globally and verify:

    ```
    npm install -g yarn
    yarn --version
    ```

## Step 3: Installing Meteor {#step-3-installing-meteor}

Rocket.Chat pins its Meteor version in the [.meteor/release](https://github.com/RocketChat/Rocket.Chat/blob/develop/apps/meteor/.meteor/release) file.

1.  From the Rocket.Chat directory, confirm the [Meteor](https://www.meteor.com/) version required by your Rocket.Chat project:

    ```
    cat apps/meteor/.meteor/release
    ```

2.  Install Meteor, replacing `x.x.x` with the version from the previous step:

    ```
    curl https://install.meteor.com/\?release\=x.x.x | sh
    ```

3.  After installation, verify the version:

    ```
    meteor --version
    ```

## Step 4: Run the Rocket.Chat project {#step-4-run-the-rocketchat-project}

The commands in this step must be run from the Rocket.Chat root folder. Otherwise, MongoDB will not start.

1.  Install all the dependencies:

    ```
    yarn
    ```

2.  When completed, build and run the server by executing this command:

    ```
    yarn dsv
    ```

    @@ADM_OPEN note@@

    - The first build can take ten or more minutes. Subsequent dev builds will take lesser time.

    - During the build, you may notice warnings about peer or transitive dependencies. These are typically safe to ignore unless you are developing the specific features or modules that require them

    @@ADM_CLOSE@@

3.  After the build completes, open:

    ```
    http://localhost:3000
    ```

    You should see your Rocket.Chat workspace running locally.

## Step 5: Edit Rocket.Chat files {#step-6-edit-rocketchat-files3}

You can use any code editor, but [Visual Studio Code](https://code.visualstudio.com/download) is recommended for the best development experience.

- Launch your IDE and open the cloned repository folder in your IDE.

- When you make changes to Rocket.Chat the server will automatically rebuild.

- If the server stops after a change, restart it with:

  ```
  yarn dsv
  ```

#### MacOS

This guide is suitable for macOS systems running on **Apple silicon** or **Intel processors.**

## Prerequisites {#prerequisites2}

Install the following dependencies before you begin:

- [**Homebrew**](https://brew.sh/)**:** Package manager for macOS used to install required system dependencies.

- [**Yarn**](https://classic.yarnpkg.com/lang/en/docs/install/#mac-stable)**:** Package manager used to install project dependencies.

Verify that each dependency is installed:

```
brew --version
yarn --version
```

## Step 1: Clone the Rocket.Chat repository {#step-1-clone-the-rocketchat-repository}

1.  Fork the official [Rocket.Chat repository](https://github.com/RocketChat/Rocket.Chat) .

2.  Clone your fork and navigate to the repository:

    ```
    git clone https://github.com/<your-username>/Rocket.Chat.git
    cd Rocket.Chat
    ```

    @@ADM_OPEN note@@

    Unless otherwise specified, run all subsequent commands in this guide from this Rocket.Chat root directory.

    @@ADM_CLOSE@@

3.  Add the official Rocket.Chat repository as an upstream remote if you want to keep your fork synchronized:

    ```
    git remote add upstream https://github.com/RocketChat/Rocket.Chat
    ```

## Step 2: Install Node.js {#step-2-install-nodejs}

1.  Install [Node Version Manager (nvm)](https://github.com/nvm-sh/nvm) to manage Node.js versions required for Rocket.Chat:

    ```
    brew install nvm
    ```

2.  Confirm nvm is version 0.39.2 or higher:

    ```
    nvm --version
    ```

3.  Check the Node.js version the project requires:

    ```
    cat package.json | grep -A4 engines | grep node
    ```

4.  Install the required Node.js version (replace `x.x.x` with the version shown above):

    ```
    nvm install x.x.x
    ```

5.  Check the node version installed by running:

    ```
    node -v
    ```

    Ensure the output matches the required version.

## Step 3: Install Meteor {#step-4-install-meteor}

Rocket.Chat pins its Meteor version in the [.meteor/release](https://github.com/RocketChat/Rocket.Chat/blob/develop/apps/meteor/.meteor/release) file.

1.  From the Rocket.Chat root directory, confirm the [Meteor](https://www.meteor.com/) version required by your project:

    ```
    cat apps/meteor/.meteor/release
    ```

2.  Install Meteor, replacing `x.x.x` with the version from the previous step:

    ```
    curl https://install.meteor.com/\?release\=x.x.x | sh
    ```

3.  After installation, verify the version:

    ```
    meteor --version
    ```

## Step 4: Run the Rocket.Chat project {#step-5-run-the-rocketchat-project}

The commands in this step must be run from the Rocket.Chat root folder. Otherwise, MongoDB will not start.

1.  Install all the dependencies:

    ```
    yarn
    ```

2.  Start your development server:

    ```
    yarn dsv
    ```

    @@ADM_OPEN note@@

    - The first build can take ten or more minutes. Subsequent builds will take lesser time.

    - During the build, you may notice warnings about peer or transitive dependencies. These are typically safe to ignore unless you are developing the specific features or modules that require them

    @@ADM_CLOSE@@

3.  After the build completes, open:

    ```
    http://localhost:3000
    ```

    You should see your Rocket.Chat workspace running locally.

## Step 5: Edit Rocket.Chat files {#step-6-edit-rocketchat-files1}

You can use any code editor, but [Visual Studio Code](https://code.visualstudio.com/download) is recommended for the best development experience.

- Launch your IDE and open the cloned repository folder in your IDE.

- When you make changes to Rocket.Chat the server will automatically rebuild.

- If the server stops after a change, restart it with:

  ```
  yarn dsv
  ```

#### Windows

## Prerequisites {#prerequisites4}

- [WSL 2](https://learn.microsoft.com/en-us/windows/wsl/install) (Ubuntu distribution)

- 12 GB RAM (16+ GB highly recommended)

- Four or more cores on CPU (at least 3 GHz boosted, 4.2 GHz or higher recommended)

- 80 GB of available fast SSD storage (PCIe 4.0 NVMe SSD recommended)

- Fork the [Rocket.Chat repository](https://github.com/RocketChat/Rocket.Chat) on GitHub.

:::note

All the setup steps below for the Windows development environment must be performed within the Ubuntu WSL 2 shell.

:::

## Step 1: Clone the Rocket.Chat Repo {#step-1-clone-the-rocketchat-repo1}

1.  Update system packages and install core build utilities:

    ```
    sudo apt update && sudo apt dist-upgrade -y
    sudo apt install git curl unzip make build-essential python3 g++
    ```

2.  Clone the forked repository:

    ```
    git clone https://github.com/<your-username>/Rocket.Chat.git
    ```

3.  Navigate to the Rocket.Chat root directory:

    ```
    cd Rocket.Chat
    ```

    @@ADM_OPEN note@@

    Unless otherwise specified, run all subsequent commands in this guide from this Rocket.Chat root directory.

    @@ADM_CLOSE@@

## Step 2: Setting up Node.js and Yarn {#step-2-setting-up-nodejs-and-yarn}

1.  Install [Node Version Manager (nvm)](https://github.com/nvm-sh/nvm) to manage Node.js versions required for Rocket.Chat:

    ```
    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.6/install.sh | bash
    source ~/.bashrc
    nvm --version
    ```

2.  Inspect package.json to identify the required [Node.js](https://nodejs.org/en) version:

    ```
    cat package.json | grep -A4 engines | grep node
    ```

3.  Install that Node.js version with [nvm](https://github.com/nvm-sh/nvm), replacing `x.x.x` with the version from the previous step:

    ```
    nvm install x.x.x
    ```

4.  Verify the installed Node.js version:

    ```
    node -v
    ```

5.  Install Yarn globally and verify:

    ```
    npm install -g yarn
    yarn --version
    ```

## Step 3: Installing Meteor {#step-4-installing-meteor}

Rocket.Chat pins its Meteor version in the [.meteor/release](https://github.com/RocketChat/Rocket.Chat/blob/develop/apps/meteor/.meteor/release) file.

1.  From the Rocket.Chat directory, confirm the [Meteor](https://www.meteor.com/) version required by your Rocket.Chat project:

    ```
    cat apps/meteor/.meteor/release
    ```

2.  Install Meteor, replacing `x.x.x` with the version from the previous step:

    ```
    curl https://install.meteor.com/\?release\=x.x.x | sh
    ```

3.  After installation, verify the version:

    ```
    meteor --version
    ```

## Step 4: Run the Rocket.Chat project {#step-5-run-the-rocketchat-project1}

The commands in this step must be run from the Rocket.Chat root folder. Otherwise, MongoDB will not start.

1.  Install all the dependencies:

    ```
    yarn
    ```

2.  When completed, build and run the server by executing this command:

    ```
    yarn dsv
    ```

    @@ADM_OPEN note@@

    - The first build can take ten or more minutes. Subsequent dev builds will take lesser time.

    - During the build, you may notice warnings about peer or transitive dependencies. These are typically safe to ignore unless you are developing the specific features or modules that require them

    @@ADM_CLOSE@@

3.  After the build completes, open:

    ```
    http://localhost:3000
    ```

    You should see your Rocket.Chat workspace running locally.

## Step 5: Edit Rocket.Chat files {#step-6-edit-rocketchat-files}

You can use any code editor, but [Visual Studio Code](https://code.visualstudio.com/download) is recommended for the best development experience.

- Launch your IDE and open the cloned repository folder in your IDE.

- When you make changes to Rocket.Chat the server will automatically rebuild.

- If the server stops after a change, restart it with:

  ```
  yarn dsv
  ```

## **References** {#references1}

If you encounter any issues during the setup, refer to the [development environment troubleshooting](/docs/troubleshooting-development-environment-setup) guide for assistance.

Now that your development server is running, you can contribute to the Rocket.Chat server! See [participate in Rocket.Chat development](/docs/participate-in-rocketchat-development) to learn more about Rocket.Chat contributions.
