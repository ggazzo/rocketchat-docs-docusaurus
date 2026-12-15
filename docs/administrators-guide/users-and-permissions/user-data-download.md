---
title: "User Data Download"
description: "Learn how to download user data in Rocket Chat. Ensure secure access, compliance, and governance of communications."
slug: /docs/user-data-download
sidebar_position: 7
custom_edit_url: null
---

# User Data Download
The **User Data Download** feature allows users to export their Rocket.Chat data, including personal information and data from the rooms they belong to.

Users can request their data from **My Account → Preferences → My Data**.

## Configure user data downloads {#configure-user-data-downloads}

To configure this feature:

1.  Go to **Manage → Workspace → Settings → User Data Download**.

2.  Configure the following settings:

    - **Enable User Data Download**: Allows users to request and download their data from the workspace.

    - **System Path (Exported Files)**: Specifies where uncompressed exported files are stored.

    - **System Path (Compressed File)**: Specifies where compressed ZIP files are stored. The default path is `/tmp/zipFiles`.

    - **Processing Frequency (Minutes)**: Defines how often Rocket.Chat processes queued data-download requests. A longer interval reduces how frequently the server processes the queue.

    - **Message Limit per Request**: Limits the number of messages included from each room the user belongs to.

:::warning

Ensure that the configured directories exist and that the Rocket.Chat process has permission to write to them. A missing or inaccessible directory can cause an `ENOENT: no such file or directory` error during export processing.

:::

## How data-download requests are processed {#how-datadownload-requests-are-processed}

When [a user requests their data](/docs/manage-your-account-settings#my-data), Rocket.Chat adds the request to a processing queue. The **Processing Frequency (Minutes)** setting determines how often requests in this queue are processed.

Because Rocket.Chat must collect the user’s personal information and data from every room they belong to, processing the request can require significant server resources.

After processing the request, Rocket.Chat creates a ZIP file and sends the user an email containing a link to download it.

## Next steps {#next-steps}

To view and manage all the rooms in your workspace, see [Manage Rooms](/docs/manage-rooms).
