---
title: "iOS App White-Labeling"
description: "White-label Rocket Chat iOS apps. Customise branding and deliver secure communication for iOS users."
slug: /docs/ios-app-white-labeling
sidebar_position: 1
custom_edit_url: null
---

# iOS App White-Labeling
## General setup {#general-setup}

1.  Open [RocketChatRN.xcworkspace](%20https://github.com/RocketChat/Rocket.Chat.ReactNative/tree/single-server/ios/RocketChat.xcworkspace) on Xcode 26.x.

2.  On the General tab, select “RocketChat” and change **Display Name**, **Bundle Identifier**, **Version,** and **Build**.

![](/img/d360/General%20Tab.png)

1.  Select **ShareRocketChatRN** and **NotificationService** and change the same properties.

    1.  `Display Name` and `Bundle Identifier` are different from the previous target

    2.  `Version` and `Build` must be the same on all targets

    ![](/img/d360/Version%20and%20Build.png)

2.  On Signing and Capabilities for **RocketChat**, check **Automatically manage signing**, select your app group, and add a keychain group:  

    ![](/img/d360/Signing.png)

    Similarly, on the **ShareRocketChatRN** and **NotificationService** targets, check **Automatically manage signing**, select your app group, and add the same keychain group.

3.  Set the same app group on `RocketChatRN/Info.plist`, `ShareRocketChatRN/Info.plist` and `NotificationService/Info.plist`

![](/img/d360/Information%20Property%20List.png)

![](/img/d360/RNInfolist.png)![](/img/d360/Share%20Info%20List.png)

1.  Set the same keychain group on `RocketChatRN/Info.plist`, `ShareRocketChatRN/Info.plist` and `NotificationService/Info.plist`

![](/img/d360/keychain-RN.png)

![](/img/d360/keychain-NS.png)

![](/img/d360/keychain-SRN.png)

1.  It needs to be the same on all entitlements.

![](/img/d360/RNentitlement.png)

![](/img/d360/SRNentitlement.png)

![](/img/d360/NSentitlement.png)

1.  Change the app icon on `RocketChatRN/Assets/App Icon`:

![](/img/d360/AppIcon.png)

1.  Change the app splash screen on `RocketChatRN/Assets/Launch Screen Icon` :  

    ![](/img/d360/LaunchScreen%281%29.png)

2.  Change the splash background colors on `RocketChatRN/Assets/splashBackgroundColor` :  

    ![](/img/d360/splashbackground%281%29.png)

3.  Set your Bugsnag API key on `RocketChatRN/Info.plist`

![](/img/d360/bugsnag%281%29.png)

## Generate iOS app on Firebase {#generate-ios-app-on-firebase}

1.  Visit the project overview on your [Firebase console](https://console.firebase.google.com).

2.  Go to **Settings → Project settings**.

    ![](/img/d360/image%28387%29.png)

3.  On the “**General**” tab, click on “**iOS**” button under “**Your apps**” section:

    ![](/img/d360/image%28388%29.png)

4.  Enter your **bundle ID** and then “**Register app**”:  

    ![](/img/d360/image%28389%29.png)

5.  Download the config file and move it as instructed:  

    ![](/img/d360/image%28390%29.png)

6.  Add it to all targets:  

    ![](/img/d360/image%28391%29.png)

## Run the app {#run-the-app}

Execute the following in the project terminal:

```
pnpm install
pnpm pod-install
pnpm ios
```

## Configure the Apple developer portal {#configure-the-apple-developer-portal}

### Login to Apple developer portal {#login-to-apple-developer-portal}

1.  Visit your [Apple developer account](https://developer.apple.com/account).

2.  Enter your credentials.

3.  Click **Certificates, Identifiers & Profiles**.

![](/img/d360/image%28392%29.png)

### Create an app identifier {#create-an-app-identifier}

1.  Visit the [Apple identifier list](https://developer.apple.com/account/resources/identifiers/list).

2.  Click to add **identifier**.

3.  Select **App IDs** and click **Continue**.

    ![](/img/d360/image%28393%29.png)

4.  Add a **Description** and **Bundle ID**:  

    ![](/img/d360/image%28394%29.png)

5.  On **Capabilities**, select **App Groups** and **Push notifications**.

6.  Click **Continue** and then **Register**.

### Create an app identifier for the share extension version {#create-an-app-identifier-for-the-share-extension-version}

1.  Share extension is a version of the app that opens when you share data from another app to Rocket.Chat. For example, share a photo from the gallery.

2.  Visit the [resources identifier list](https://developer.apple.com/account/resources/identifiers/list).

3.  Click to add **Identifier**.

4.  Select **App IDs** and **Continue**.

    ![](/img/d360/image%28395%29.png)

5.  Add a **description** and **Bundle ID**.

    ![](/img/d360/image%28396%29.png)

6.  This time, select only **App Groups** under **Capabilities**.

7.  Click **Continue** and then **Register**.

### Create an app identifier for our notification service {#create-an-app-identifier-for-our-notification-service}

![](/img/d360/image%28397%29.png)

### Create an app group {#create-an-app-group}

1.  Visit the [resources identifier list](https://developer.apple.com/account/resources/identifiers/list).

2.  Click to add **Identifier**.

3.  Select **App Groups** and **Continue**.

    ![](/img/d360/image%28398%29.png)

4.  Enter a **Description** and an **Identifier**:

    ![](/img/d360/image%28399%29.png)

5.  Click **Continue** and then **Register**.

### Apply app group {#apply-app-group}

1.  Visit the [resources identifier list](https://developer.apple.com/account/resources/identifiers/list).

2.  Click on the first identifier you created.

3.  On **App Groups**, click **Configure**.

4.  Select the **App Group** you created and click **Continue**.

5.  Click **Save**.

6.  Repeat these steps for the second identifier you created for the Share Extension and notification service.

### Create push notifications certificates {#create-push-notifications-certificates}

- Visit the [resources identifier list](https://developer.apple.com/account/resources/identifiers/list).

- Click on the first identifier you created.

- On **Push Notifications**, click **Configure**.

  ![](/img/d360/image%28400%29.png)

#### Development SSL Certificate {#development-ssl-certificate}

1.  On **Development SSL Certificate**, click **Create Certificate**.

2.  Follow the [official tutorial](https://help.apple.com/developer-account/#/devbfa00fef7) to generate a **Certificate Signing Request**.

3.  Select the certificate you created and click **Continue**.  

    ![](/img/d360/image%28401%29.png)

4.  Download the certificate and install it on your machine per the on-screen instructions.  

    ![](/img/d360/image%28402%29.png)

5.  After installing it, **Keychain Access** should have opened automatically on your Mac.

6.  Export the certificate to generate a `.p12` file.  

    ![](/img/d360/image%28403%29.png)

7.  For simplicity, save it in the same folder of your CSR and `.cer`. You’ll need it later for SSL/TLS authentication and encryption.

#### Production SSL Certificate {#production-ssl-certificate}

1.  On **Production SSL Certificate**, click **Create Certificate**.

2.  Follow the [official tutorial](https://help.apple.com/developer-account/#/devbfa00fef7) to generate a **Certificate Signing Request**.

3.  Select the certificate you created and click **Continue**.  

    ![](/img/d360/image%28404%29.png)

4.  Download the certificate and install it on your machine per the on-screen instructions.  

    ![](/img/d360/image%28405%29.png)

5.  After installing it, **Keychain Access** should have opened automatically on your Mac.

6.  Export the certificate to generate a `.p12` file  
    ![](/img/d360/image%28406%29.png)

7.  For simplicity, save it in the same folder as your CSR and `.cer`. You’ll need it later for SSL/TLS authentication and encryption.

8.  Refer to the [Configuring Push Notifications](/docs/configuring-push-notifications) document for further details on setting up push notifications.
