---
title: "ClamAV App"
description: "Learn to configure the ClamAV app in Rocket Chat. Protect secure collaboration with malware scanning and enhance safe communication."
slug: /docs/clamav-app
sidebar_position: 4
custom_edit_url: null
---

# ClamAV App
The ClamAV app enables forwarding uploaded files to an open-source antivirus (ClamAV) application that prevents the upload from completing in Rocket.Chat if a virus is detected. You have to install and run the ClamAV server, and then the ClamAV app connects to it.

It works across web browsers, desktop apps, and mobile apps. It is used to prevent users from spreading viruses and malware via Rocket.Chat. It is an open-source (GPL) antivirus engine used in various situations, including email scanning, web scanning, and endpoint security. It provides several utilities, including a flexible and scalable multi-threaded daemon, a command-line scanner, and an advanced tool for automatic database updates.

> To install your ClamAV server, see the [official documentation](https://docs.clamav.net/).

## Installing the ClamAV integration

To install the ClamAV integration app,

- Go to **Marketplace** ![](/img/d360/Screenshot%202025-12-23%20130453.png) \> **Explore**.

- Search for the **ClamAV Integration** app.

- Click **Install** and accept the needed permissions.

## Configure ClamAV integration

To configure the **ClamAV** integration app,

- On the **ClamAV Integration App Info** screen, navigate to **Settings.**

- Update the required details:

  - **ClamAV Server Host**: The ClamAV Server Host, where your ClamAV server is hosted.

  - **ClamAV Server Port**: The port for your ClamAV server.

> When a user attempts to send malicious content to a room in the workspace, the content won't be uploaded. The user is notified that a virus has been detected in the file.
