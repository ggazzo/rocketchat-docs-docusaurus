---
title: "Mobile App FAQs"
description: "Find answers to FAQs on Rocket Chat mobile apps. Learn about setup, testing, and secure communication best practices."
slug: /docs/mobile-app-faqs
sidebar_position: 6
custom_edit_url: null
---

# Mobile App FAQs
<details>
<summary>Why am I not receiving push notifications on mobile apps?</summary>

1.  Confirm that you understand our [push notifications workflow](https://whimsical.com/notification-workflow-PRwN4MWNsxSwqHjHXaPUuC) and that the app should receive a push notification.

2.  For community workspaces using Rocket.Chat push notification gateway, ensure you have a sufficient [Push Notification quota](/docs/push#configure-push-notifications).

3.  If you're self-hosted, ensure your gateway is configured correctly. OS configurations could also block notifications.

Explore other possible reasons for not receiving push notifications in our [workflow](https://whimsical.com/notification-workflow-PRwN4MWNsxSwqHjHXaPUuC).

</details>

<details>
<summary>Will Rocket.Chat push notification gateway work on my White-label app?</summary>

No, Rocket.Chat gateway works only for Rocket.Chat apps on the stores. You need to [configure push notification](/docs/configuring-push-notifications) on your server.

</details>

<details>
<summary>Do I need previous knowledge to build a white-label app?</summary>

Yes, you need intermediate iOS and Android experience to build and upload your apps to the stores.

</details>

<details>
<summary>Why is Bugsnag required to build my white-label app?</summary>

Every app should contain some level of error tracking so you can find issues happening and fix them. If you find any bugs in your app built from the source, you can contribute back to the community or open a new issue on our [GitHub repository](https://github.com/RocketChat/Rocket.Chat.ReactNative/), and we can fix them in an upcoming version of the app.

Awareness is essential during the white-label process, as a bug might be caused. If you know these risks and want to remove Bugsnag from your app, you can follow their [installation guide](https://docs.bugsnag.com/platforms/react-native/react-native/#installation-and-configuration) but undo everything. Additionally, if you think we should remove the Bugsnag dependency from our project, let us know by [filing an issue](https://github.com/RocketChat/Rocket.Chat.ReactNative/issues/new), and we'll be happy to discuss it with you further!

</details>

<details>
<summary>The "single-server" branch is outdated. When is it going to be updated?</summary>

We always keep the white-label updated with the Rocket.Chat apps on App Store and Google Play. Once a new version is released, we update it to match the new content.

</details>

<details>
<summary>How to resolve “Watchman Crawl Failed" Error on MacOS?</summary>

Watchman monitors filesystem changes and is commonly used in development environments like React Native. For a detailed solution to this issue, refer to this [StackOverflow thread](https://stackoverflow.com/questions/72451781/cant-use-watchman-operation-not-permitted).

</details>

<details>
<summary>How do I resolve the “SDK location not found” error?</summary>

Create a `local.properties` file in your “android” folder and add your SDK path. Learn more in this [document](/docs/mobile-app#for-android).

</details>
