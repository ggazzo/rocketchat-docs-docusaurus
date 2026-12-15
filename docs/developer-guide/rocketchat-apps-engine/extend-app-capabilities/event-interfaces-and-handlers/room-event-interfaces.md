---
title: "Room - Event Interfaces"
description: "Learn how to use room event interfaces in Rocket Chat. Enable secure collaboration across channels and groups."
slug: /docs/room-event-interfaces
sidebar_position: 4
custom_edit_url: null
---

# Room - Event Interfaces
The table below lists the room-related events and their purposes. If you want to execute actions based on room events, you can use any of the events mentioned below as an event interface. For further details, you can refer to the [Apps-Engine TypeScript definition](https://rocketchat.github.io/Rocket.Chat.Apps-engine/interfaces/rooms_IPostRoomCreate.IPostRoomCreate.html).

Check out the examples for some of the event interfaces [here](https://github.com/cabaceira/ps-event-interfaces-app).

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="732">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="366"><p>Interface</p></th>
<th data-colwidth="366"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="366"><p><code>IPostRoomCreate</code></p></td>
<td data-colwidth="366"><p>Handler after a room is created.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p><code>IPostRoomDeleted</code></p></td>
<td data-colwidth="366"><p>Handler after a room is deleted.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="366"><p><code>IPostRoomUserJoined</code></p></td>
<td data-colwidth="366"><p>Allows an app to register as a handler of the <code>IPostRoomUserJoined</code> event.</p>
<p>This event is triggered after a user successfully joins a room. This event does not allow an app to prevent any action from happening. For that, see the <code>IPreRoomUserJoined</code> interface.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p><code>IPostRoomUserLeave</code></p></td>
<td data-colwidth="366"><p>Allows an app to register as a handler of the <code>IPostRoomUserLeave</code> event.</p>
<p>This event is triggered after a user successfully leaves a room. This event does not allow an app to prevent any action from happening. For that, see the <code>IPreRoomUserLeave</code> interface.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="366"><p><code>IPreRoomCreateExtend</code></p></td>
<td data-colwidth="366"><p>Handler called when an app wants to extend a room.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p><code>IPreRoomCreateModify</code></p></td>
<td data-colwidth="366"><p>​​Handler called when an app wants to modify a room.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="366"><p><code>IPreRoomCreatePrevent</code></p></td>
<td data-colwidth="366"><p>Handler called when an app wants to prevent the creation of a room.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p><code>IPreRoomDeletePrevent</code></p></td>
<td data-colwidth="366"><p>Handler called when an app wants to prevent a room from being deleted.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="366"><p><code>IPreRoomUserJoined</code></p></td>
<td data-colwidth="366"><p>Allows an app to register as a handler of the <code>IPreRoomUserJoined</code> event.</p>
<p>This event is triggered before a user successfully joins a room. To prevent the user from executing such an action, an app should throw the <code>UserNotAllowedException</code>. This event is not triggered before a room has been created. For that, check the <code>IPreRoomCreate</code> event.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p><code>IPreRoomUserLeave</code></p></td>
<td data-colwidth="366"><p>Allows an app to register as a handler of the <code>IPreRoomUserLeave</code> event.</p>
<p>This event is triggered before a user successfully leaves a room. To prevent the user from executing such an action, an app should throw the <code>UserNotAllowedException</code>. This event is not triggered before a room has been created. For that, check the <code>IPreRoomCreate</code> event.</p></td>
</tr>
</tbody>
</table>

:::warning

Starting with Rocket.Chat 8.6.0, room objects passed to these event handlers can include federation metadata: the `isFederated` boolean and the `federation` object. Your app can use these fields to apply different logic to federated and non-federated rooms. For the complete interface, see the [IRoom definition](https://rocketchat.github.io/Rocket.Chat.Apps-engine/interfaces/rooms_IRoom.IRoom.html).

:::
