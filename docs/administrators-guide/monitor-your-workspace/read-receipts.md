---
title: "Read Receipts"
description: "Learn how to use read receipts in Rocket Chat. Improve collaboration transparency while maintaining secure messaging."
slug: /docs/read-receipts
sidebar_position: 12
custom_edit_url: null
---

# Read Receipts
{{snippet.Premium}}

Read receipts allow users to confirm that their message was viewed. To enable this feature in your workspace, go to **Manage** → **Workspace** → **Settings** → **Message**. On the **Message** settings page, go to the **Read receipts** tab and update the following settings:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="370"><p>Field</p></th>
<th data-colwidth="370"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="370"><p><strong>Show read receipts</strong></p></td>
<td data-colwidth="370"><p>Enable this setting to display read receipt indicators on messages. A grey single checkmark indicates that a message was delivered. When all participants have read the message, the indicator changes to a blue double checkmark.</p></td>
</tr>
<tr class="even">
<td data-colwidth="370"><p><strong>Detailed read receipts</strong></p></td>
<td data-colwidth="370"><p>Enable this setting to record and display the users who have read each message. To view the reader list, open the message actions menu and select <strong>Read receipts</strong>. The dialog displays each reader together with the corresponding date and time.</p>
<p>@@ADM_OPEN warning@@</p>
<p>Enabling this setting can significantly affect system performance. It is not recommended for production environments and should be used only for testing or troubleshooting.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="odd">
<td data-colwidth="370"><p><strong>Enable read receipts archive</strong></p></td>
<td data-colwidth="370"><p>Enable this setting to move read receipts older than the configured retention period from hot storage to cold storage. This reduces the amount of read receipt data stored in the primary collection.</p>
<p>@@ADM_OPEN warning@@</p>
<p>Enabling this setting on a workspace with a large volume of read receipts may cause the initial migration to run for an extended period and affect production performance. Clean up or manually migrate existing read receipt data before enabling the setting.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="even">
<td data-colwidth="370"><p><strong>Archive retention days</strong></p></td>
<td data-colwidth="370"><p>Enter the number of days to keep read receipts in hot storage before moving them to cold storage. For example, enter <code>30</code> to retain read receipts in hot storage for 30 days.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="370"><p><strong>Archive cron schedule</strong></p></td>
<td data-colwidth="370"><p>Enter a cron expression that defines when the archiving process runs. The default expression, <code>0 2 * * *</code>, runs the process daily at 2:00 AM.</p></td>
</tr>
<tr class="even">
<td data-colwidth="370"><p><strong>Archive batch size</strong></p></td>
<td data-colwidth="370"><p>Enter the maximum number of read receipts to process in each batch. For example, enter <code>10000</code> to process up to 10,000 receipts per batch. Smaller batches reduce server load but take longer to complete.</p></td>
</tr>
</tbody>
</table>

Once these settings are saved, the read receipts are immediately available in rooms.

------------------------------------------------------------------------

## Read receipts on thread replies {#read-receipts-on-thread-replies}

Thread replies use the same read receipt indicators as messages in the room. A grey single checkmark indicates that the reply was delivered. A blue double checkmark indicates that all participants have read it.

Adding a reaction to a message in a thread marks the message as read for the reacting user. When all participants have read the message, its read receipt changes to the blue double checkmark immediately. No additional text reply is required.

:::note

This behavior applies only when **Show read receipts** is enabled.

:::

To see who has read a reply, open the message actions menu and select **Read receipts**. The reader list is available only when **Detailed read receipts** is enabled. When this setting is disabled, the read receipt indicator remains available, but the reader list does not.

------------------------------------------------------------------------

## Prepare existing read receipts for archival {#prepare-existing-read-receipts-for-archival}

When you enable read receipt archiving, Rocket.Chat begins moving existing read receipt data to cold storage. On workspaces with large datasets, the initial migration can take a long time and affect system performance.

Before enabling the setting, choose one of the following options based on whether you need to preserve your existing read receipt history.

#### Option 1

#### Delete existing read receipt data {#delete-existing-read-receipt-data}

Use this option if you do not need to preserve historical read receipts and want to start with an empty read-receipts collection.

:::warning

The following command permanently deletes all documents from the `rocketchat_read_receipts` collection. Confirm that you are connected to the correct database and create a backup before continuing.

:::

```
db.rocketchat_read_receipts.deleteMany({})
```

After the command completes successfully, enable **Enable read receipts archive** in the workspace settings.

#### Option 2

#### Manually migrate existing read receipt data {#manually-migrate-existing-read-receipt-data}

Use this option if you want to preserve historical read receipts by copying them to the archive collection before enabling automatic archiving.

Complete the following steps in order.

1.  Copy the existing read receipts to the archive collection:

    ```
    db.rocketchat_read_receipts.aggregate([ { $merge: { into: "rocketchat_read_receipts_archive", whenMatched: "keepExisting" } } ])
    ```

2.  Mark the messages so that Rocket.Chat retrieves their read receipt data from the archive:

    ```
    db.rocketchat_message.updateMany( {}, { $set: { receiptsArchived: true } } )
    ```

3.  Verify that the read receipts were copied successfully. Then remove them from the hot-storage collection:

    ```
    db.rocketchat_read_receipts.deleteMany({})
    ```

After completing the migration, enable **Enable read receipts archive** in the workspace settings.

:::warning

Test this procedure in a non-production environment first and create a recent database backup. For large datasets, run the commands during a scheduled maintenance window.

:::
