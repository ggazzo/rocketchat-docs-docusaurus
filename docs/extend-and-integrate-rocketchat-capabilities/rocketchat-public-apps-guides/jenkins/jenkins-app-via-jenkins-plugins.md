---
title: "Jenkins App via Jenkins Plugins"
slug: /docs/jenkins-app-via-jenkins-plugins
sidebar_position: 2
custom_edit_url: null
---

# Jenkins App via Jenkins Plugins
Follow these steps to integrate Jenkins with Rocket.Chat using the [Rocket.Chat Notifier](https://plugins.jenkins.io/rocketchatnotifier/) plugin:

> Before setting up notifications, ensure you have already created a [Jenkins job](https://www.youtube.com/watch?v=u2TpnY1Mmts).

## 1. Install the Rocket.Chat Notifier plugin

1.  Log in to your Jenkins dashboard

2.  Navigate to **Dashboard** \> **Manage Jenkins** \> **Plugins**

3.  In the **Available plugins** tab, search for Rocket.Chat Notifier and install it

## 2. Configure global Rocket.Chat Notifier settings

1.  Navigate to **Dashboard** \> **Manage Jenkins** \> **System**

2.  Scroll down to find the **Global Rocket.Chat Notifier Settings** and fill in the required fields:

    1.  **Rocket.Chat Server URL**: Enter your Rocket.Chat server URL

    2.  **Login Username** and **Password**: Provide the login credentials of the user who will post the notifications

    3.  **Channel**: Specify the channel(s) in Rocket.Chat where notifications should be sent

3.  Save the configuration

## 3. Configure notifications for the Jenkins job

1.  Open the Jenkins job you created earlier

2.  Navigate to the **Post-Build Actions** section

3.  Click **Add Post-Build Action** and select **Rocket.Chat Notifications**

4.  Choose the types of notifications you want to receive, such as build success, failure, or other events

## 4. Receive notifications in Rocket.Chat

Once the integration is complete, changes to the connected GitHub repository of the Jenkins job will trigger notifications which will be sent to the specified Rocket.Chat channel(s) based on the events you selected.
