---
title: "Android App White-Labeling"
description: "White-label Rocket Chat Android apps. Create customised secure messaging apps for enterprise collaboration."
slug: /docs/android-app-white-labeling
sidebar_position: 2
custom_edit_url: null
---

# Android App White-Labeling
## Prerequisites {#prerequisites}

- Make sure that you have the requirements outlined in the [Mobile App White-Labeling](/docs/mobile-app-white-labelling) guide.

- Android Studio (latest stable version).

- Node.js and yarn.

## General setup {#general-setup}

Rocket.Chat has build flavors to generate the official app versions. To see these flavors, navigate to `android > app > src` folder. Here you will find the following folders:

- `official` folders contain app icons and splash screens.

- `main` folder contains core implementations.

- `debug` folder contains code to run the app in debug mode.

To build the app using `debug` and `main` folders:

- Set `APPLICATION_ID`, `VERSIONCODE` and `BugsnagAPIKey` in `./android/gradle.properties`.

- Remove `android:sharedUserId` from `./android/app/src/main/AndroidManifest.xml`, unless you have already released a version of your app with it. In that case, keep the attribute with the value you already used.

  @@ADM_OPEN warning@@

  The `android:sharedUserId` value cannot be changed for a published app. Updating it later forces all existing users to uninstall and reinstall.

  @@ADM_CLOSE@@

- Generate a [new image asset](https://developer.android.com/studio/write/image-asset-studio) for `ic_notification` .

- Generate a [new image asset](https://developer.android.com/studio/write/image-asset-studio) for `ic_launcher` .

- Splash screen uses the same asset as the `ic_launcher`, and you can change the background on `splashBackground`.

  ![](/img/d360/image%28381%29.png)

- Change the app name and share the extension name on `./android/app/src/main/res/values/strings.xml`

![](/img/d360/image%28382%29.png)

## Generate upload key {#generate-upload-key}

Follow these steps to generate the Keystore for verifying your app on Google Play:

1.  Run the following commands:

    ```
    cd android/app
    keytool -genkeypair -v -keystore my-upload-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
    ```

    > To learn more about generating an upload key in ReactNative, see the [official documentation](https://reactnative.dev/docs/signed-apk-android#generating-an-upload-key).

2.  The command prompts you for some credentials.

    ![](/img/d360/image%28383%29.png)

3.  Set `KEYSTORE_PASSWORD` and `KEY_PASSWORD` on `./android/gradle.properties` with the passwords you were prompted for.

## Generate Android app on Firebase {#generate-android-app-on-firebase}

1.  Go to the project overview on [Firebase](https://console.firebase.google.com).

2.  Navigate to **Settings \> Project settings**.

3.  On the **General** tab, click on **Add app** under **Your apps**.

4.  Enter your bundle ID as the Android package name and click **Register app**.

5.  Download the `google-services.json` config file and move it to the **src** folder in the **app** folder in your project, as demonstrated in the screenshots below:

![](/img/d360/image%28384%29.png)

![](/img/d360/image%28386%29.png)

## Run the app {#run-the-app}

To run the app, execute the following commands:

```
pnpm
pnpm android-whitelabel <YOURAPPID>
```

For example, the app created on this document would use:

```
pnpm android-whitelabel chat.rocket.whitelabel
```
