---
title: "Uploads - Event Interfaces"
description: "Learn about uploads event interfaces in Rocket Chat. Manage secure file transfers and streamline collaboration."
slug: /docs/uploads-event-interfaces
sidebar_position: 7
custom_edit_url: null
---

# Uploads - Event Interfaces
The table below contains the upload-related events, as well as the purpose of each event. If you want to execute actions based on upload events, you can use any of the events mentioned below as an event interface. Refer to the [TypeScript definition](https://rocketchat.github.io/Rocket.Chat.Apps-engine/interfaces/uploads_IPreFileUpload.IPreFileUpload.html) for more details.

<table data-borderstyle="Solid" width="738">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="369"><p>Interface</p></th>
<th data-colwidth="369"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="369"><p><code>IPreFileUpload</code></p></td>
<td data-colwidth="369"><p>Event interface that allows an app to register as a handler of the <code>IPreFileUpload</code> event.</p>
<p>This event is triggered prior to an upload successfully being saved to the database, but only after all its contents have been retrieved by Rocket.Chat. To prevent the upload from completing, an app should throw a <code>FileUploadNotAllowedException</code> with a message specifying the reason for rejection.</p></td>
</tr>
</tbody>
</table>
