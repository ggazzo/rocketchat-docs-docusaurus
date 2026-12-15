---
title: "Mobile App Setup"
description: "Explore Rocket Chat mobile app development. Build, customise, and test secure messaging apps for iOS and Android."
slug: /docs/mobile-app
custom_edit_url: null
---

# Mobile App Setup
The Rocket.Chat mobile app is built with **React Native**, allowing you to develop Android and iOS applications from a [single codebase](https://github.com/RocketChat/Rocket.Chat.ReactNative). Setting up the development environment requires you to download and install some dependencies.

## Prerequisites {#prerequisites}

Before setting up, confirm that these tools are installed and running correctly on your device:

- [Git](http://git-scm.com/book/en/v2/Getting-Started-Installing-Git)

- [Node.js](https://nodejs.org): Minimum Node version: 22.14.0

- [pnpm](https://pnpm.io/)

- macOS with `XCode Command Line Tools` to run the iOS version, or the Android Studio to run the Android version.

- A Rocket.Chat workspace URL. You can set up a [development server environment](/docs/server-environment-setup) or [deploy a workspace](/docs/deploy-rocket-chat) using any of the deployment methods.

- Follow the [React Native](https://reactnative.dev/docs/set-up-your-environment) documentation for your operating system to set up your React Native environment. This is necessary as Rocket.Chat does not support Expo-managed flow.

- Maintain an active internet connection throughout the installation process.

:::warning

npm and yarn is not supported in this project.

:::

## Set up the codebase {#set-up-the-codebase}

Clone the [GitHub repository](https://github.com/RocketChat/Rocket.Chat.ReactNative) and install the required dependencies by running these commands:

```
git clone https://github.com/RocketChat/Rocket.Chat.ReactNative.git
cd Rocket.Chat.ReactNative
pnpm install
```

### For iOS {#for-ios}

Run the app by executing these commands:

```
pnpm pod-install
pnpm ios
```

### For Android {#for-android}

Open the project in Android Studio and launch an emulator using the Android Studio Device Manager, or connect a physical device.

Navigate to the application's root folder, locate the “android” folder, and create a `local.properties`. In this file, add your Android SDK. Like so:

- For **Mac** users:

  ```
  sdk.dir=/Users/YOUR_USER_NAME/Library/Android/sdk
  ```

- For **Windows** users:

  ```
  sdk.dir=C:\\Users\\YOUR_USER_NAME\\AppData\\Local\\Android\\Sdk
  ```

  @@ADM_OPEN warning@@

  Mac and Windows handle file paths differently. While Mac uses the forward slash (/), Windows uses the backslash (\\.

  @@ADM_CLOSE@@

Now, run the following command to start the application:

```
pnpm android
```

The app is now running on the emulator or your device. Depending on your internet connection, your application may take longer to set up.

Refer to the [frequently asked questions](/docs/mobile-app-faqs) for solutions to any problems you may encounter.

:::note

Additional resources

The following resources will help you understand how users can install the mobile app and the requirements for the same:

- [Install Desktop & Mobile App](/docs/desktop-mobile-apps)

- [Minimum Requirements for Client Apps](/docs/minimum-requirements-for-client-apps)

:::
