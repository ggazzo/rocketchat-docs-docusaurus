---
title: "Manage Custom Sounds and Emojis"
description: "Configure custom sounds and emojis in Rocket Chat. Personalise secure communications and improve user experience."
slug: /docs/manage-custom-sounds-and-emojis
sidebar_position: 4
custom_edit_url: null
---

# Manage Custom Sounds and Emojis
Add your own notification sounds and emojis to your workspace. This guide covers where they're stored, how to add them, and how users can use them.

## Manage custom sounds {#manage-custom-sounds}

Rocket.Chat allows you to add sound files that can be used within your workspace. You can assign a chat activity to a particular sound. For example, select a sound to be played whenever you are added to a new room.

### Configure custom sound storage {#configure-custom-sound-storage}

Before you add sound files, you can choose where to store the custom sounds uploaded. By default, GridFS within MongoDB is used. You can specify a valid storage path on your Rocket.Chat server if you prefer local storage. To configure this setting, go to **Manage → Workspace → Settings → Custom Sound Filesystem**. Update the following fields:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th><p>Field</p></th>
<th><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td><p><strong>Storage Type</strong></p></td>
<td><p>Select how you want to store sounds, either <strong>GridFS</strong> or <strong>FileSystem</strong>.</p>
<ul>
<li><p><a href="/rocketchat-docs-docusaurus/docs/choose-a-storage-type#gridfs"><strong>GridFS</strong></a> is the default storage system for custom sounds in Rocket.Chat.</p></li>
<li><p><strong>FileSystem</strong> stores custom sounds directly on the local storage of the server running the Rocket.Chat instance.</p></li>
</ul></td>
</tr>
<tr class="even">
<td><p><strong>System Path</strong></p></td>
<td><p>If you select <strong>FileSystem</strong> as the storage type, specify a valid path on the server hosting Rocket.Chat where custom sounds will be stored. For example, using <code>/sounds</code> will store your custom sounds in a <code>sounds</code> directory at the root level of your server.</p>
<ul>
<li><p>For Docker deployments, access the Rocket.Chat server with <code>docker exec -it &lt;container-name&gt; sh</code> to verify the uploaded sounds.</p></li>
</ul></td>
</tr>
</tbody>
</table>

Click **Save changes** once you are done.

:::warning

If you change the storage type, the previously uploaded sounds will not be available unless the change is rolled back.

:::

### Add custom sounds {#add-custom-sounds}

Now that the storage is configured, you can upload custom sounds to your workspace. To add a new sound, follow these steps:

1.  Go to **Manage → Workspace → Sounds**.

2.  Click the **New** button at the top right.

3.  Enter a name for your sound.

4.  Upload a sound file in `mp3` format.

5.  Click **Save**. After it is saved successfully, it is added to the list of sounds.

### Use the custom sounds {#use-the-custom-sounds}

After adding a sound, workspace users can select a chat activity to be associated with that sound.

- To choose sounds for chat activities, see [Manage Your Account Settings](/docs/manage-your-account-settings#sound).

- You can also personalize the sound of notifications in a channel. For instructions, see [Room Options](/docs/room-options#manage-notification-preferences).

### Edit and delete sounds {#edit-and-delete-sounds}

Admins can modify existing custom sounds. On the **Manage → Workspace → Sounds** page, select the sound you want to edit or delete. Update the sound details and click **Save**. Click the **Delete** button to delete the sound.

If you have many custom sounds, the list is paginated. Use the pagination controls at the bottom of the page to navigate between pages.

------------------------------------------------------------------------

## Manage custom emojis {#manage-custom-emojis}

Rocket.Chat allows you to add emoji files that can be used within your workspace.

### Configure custom emoji storage {#configure-custom-emoji-storage}

Before you add emoji files, you can choose where to store the custom emojis uploaded. By default, GridFS within MongoDB is used. You can specify a valid storage path on your Rocket.Chat server if you prefer local storage. To configure this setting, go to **Manage → Workspace → Settings → Custom Emoji Filesystem**. Update the following fields:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th><p>Field</p></th>
<th><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td><p><strong>Storage Type</strong></p></td>
<td><p>Select how you want to store emojis, either <strong>GridFS</strong> or <strong>FileSystem</strong>.</p>
<ul>
<li><p><a href="/rocketchat-docs-docusaurus/docs/choose-a-storage-type#gridfs"><strong>GridFS</strong></a> is the default storage system for custom emojis in Rocket.Chat.</p></li>
<li><p><strong>FileSystem</strong> stores custom emojis directly on the local storage of the server running the Rocket.Chat instance.</p></li>
</ul></td>
</tr>
<tr class="even">
<td><p><strong>System Path</strong></p></td>
<td><p>If you select <strong>FileSystem</strong> as the storage type, specify a valid path on the server hosting Rocket.Chat where custom emojis will be stored. For example, using <code>/emojis</code> will store your custom emojis in an <code>emojis</code> directory at the root level of your server.</p>
<ul>
<li><p>For Docker deployments, access the Rocket.Chat server with <code>docker exec -it &lt;container-name&gt; sh</code> to verify the uploaded emojis.</p></li>
</ul></td>
</tr>
</tbody>
</table>

Click **Save changes** once you are done.

:::warning

If you change the storage type, the previously uploaded emojis will not be available unless the change is rolled back.

:::

### Add custom emojis {#add-custom-emojis}

Now that the storage is configured, you can upload custom emojis to your workspace. To add a new emoji, follow these steps:

1.  Go to **Manage → Workspace → Emoji**.

2.  Click the **New** button on the top right.

3.  Enter a name for your emoji.

4.  Enter an alias for your emoji. You can enter more than one alias as comma-separated values.

5.  Browse and choose an image file in the `PNG` or `JPEG` format.

6.  Click **Save**.

### Use the custom emojis {#use-the-custom-emojis}

To use an emoji that you've added, either click the emoji icon on the message input and search for your emoji by its name or enter `:emoji_name:` or `:emoji_alias:` in the message box to directly add the emoji.

### Edit and delete emojis {#edit-and-delete-emojis}

Admins can modify existing custom emojis. On the **Manage → Workspace → Emoji** page, select the emoji you want to edit or delete. Update the emoji details and click **Save**. Click the **Delete** button to delete the emoji.

If you have many custom emojis, the list is paginated. Use the pagination controls at the bottom of the table to navigate between pages.

:::note

- You can also manage custom sounds and emojis using the [Custom Sounds API](https://docs.rocket.chat/v1-api/apidocs/custom-sounds-api) and [Custom Emoji API](https://docs.rocket.chat/v1-api/apidocs/custom-emoji-api) endpoints.

- Admins can disable emojis in the entire workspace from the [Accounts Settings](/docs/accounts#set-default-user-preferences). Users can disable emojis on their own accounts from their [account settings](/docs/manage-your-account-settings#messages). This will only affect the user's account and not the entire workspace.

  - When graphical emojis are disabled, emoji keywords and shortcuts display as regular text.

  - Emoji reactions are available even when emojis are disabled.

:::

## Next steps {#next-steps}

To set the page title and meta tags used by search engines and link previews, see [Configure Meta Tags](/docs/configure-meta-tags).
