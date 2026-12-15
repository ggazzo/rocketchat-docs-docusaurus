---
title: "App Storage Location"
description: "Learn about Rocket Chat app storage locations. Understand where data is kept to ensure secure deployment, compliance, and communication reliability."
slug: /docs/app-storage-location
sidebar_position: 3
custom_edit_url: null
---

# App Storage Location
When you install an app from the marketplace or privately, the server downloads the app's `.zip` file and stores it so the app can restart automatically after a server reboot.

By default, app packages are stored in the database using GridFS. Workspace administrators can configure this behaviour to store app package files directly in the filesystem instead.

To configure the app storage location, follow these steps:

1.  Go to **Manage** ![Screenshot 2025-12-23 130522.png](/img/d360/Screenshot%202025-12-23%20130522.png) \> **Workspace** \> **Settings** \> **General** \> **Apps**.

2.  Update the following settings:

    <table data-borderstyle="solid" width="696">
    <colgroup>
    <col style="width: 50%" />
    <col style="width: 50%" />
    </colgroup>
    <tbody>
    <tr class="header">
    <th data-colwidth="348"><p>Field</p></th>
    <th data-colwidth="348"><p>Description</p></th>
    </tr>
    &#10;<tr class="odd">
    <td data-colwidth="348"><p>Apps' Source Package Storage type</p></td>
    <td data-colwidth="348"><p>Determines where app packages are stored. There are two available storage methods:</p>
    <ol>
    <li><p><strong>GridFS (Default)</strong>: This method stores app packages as files within the database. It is the recommended option as it requires no additional configuration.</p></li>
    <li><p><strong>Filesystem</strong>: This option stores packages directly on the host's server. While it offers full control over the storage location and access, it requires manual configuration.</p></li>
    </ol></td>
    </tr>
    <tr class="even">
    <td data-colwidth="348"><p>Directory for storing apps source package</p></td>
    <td data-colwidth="348"><p>If you select Filesystem as the storage type, you must provide the absolute path for the directory where the packages will be stored. The specified directory must already exist, and the Rocket.Chat server must have both read and write permissions to manage the stored packages.</p></td>
    </tr>
    </tbody>
    </table>

3.  Click **Save Changes**.

:::danger

- It's not recommended to change the storage type (GridFS to Filesystem or vice versa) when apps are already installed. Changing the storage configuration with installed apps will cause them to stop working correctly.

- Rocket.Chat currently does not provide a migration mechanism to move packages between different storage methods.

:::
