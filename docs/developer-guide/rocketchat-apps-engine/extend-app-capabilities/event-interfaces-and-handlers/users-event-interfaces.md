---
title: "Users - Event Interfaces"
description: "Explore user event interfaces in Rocket Chat. Build secure extensions to manage identity and collaboration."
slug: /docs/users-event-interfaces
sidebar_position: 8
custom_edit_url: null
---

# Users - Event Interfaces
The table below contains the user-related events, as well as the purpose of each event. If you want to execute actions based on user events, you can use any of the events mentioned below as an event interface. For further details, refer to the [Apps-Engine TypeScript definition](https://rocketchat.github.io/Rocket.Chat.Apps-engine/interfaces/users_IPostUserCreated.IPostUserCreated.html).

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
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
<td data-colwidth="366"><p><code>IPostUserCreated</code></p></td>
<td data-colwidth="366"><p>Event interface that allows an app to register as a handler of the <code>IPostUserCreated</code> event. This event is triggered after the user is saved to the database.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p><code>IPostUserDeleted</code></p></td>
<td data-colwidth="366"><p>Event interface that allows an app to register as a handler of the <code>IPostUserDeleted</code> event. This event is triggered after the user has been removed from the database.</p>
<p>From Rocket.Chat 9.1.0, the app receives the complete user object. This applies when an admin deletes the user in <strong>Manage → Workspace → Users</strong> or with the <code>POST /api/v1/users.delete</code> endpoint, and when users delete their own account. When an admin deletes the user, the event also includes that admin in <code>performedBy</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="366"><p><code>IPostUserLoggedIn</code></p></td>
<td data-colwidth="366"><p>Event interface that allows an app to register as a handler of the <code>IPostUserLoggedIn</code> event. This event is triggered after the user logs into Rocket.Chat.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p><code>IPostUserLoggedOut</code></p></td>
<td data-colwidth="366"><p>Event interface that allows an app to register as a handler of the <code>IPostUserLoggedOut</code> event. This event is triggered after the user logs out from Rocket.Chat.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="366"><p><code>IPostUserStatusChanged</code></p></td>
<td data-colwidth="366"><p>Event interface that allows an app to register as a handler of the <code>IPostUserStatusChanged</code> event. This event is triggered after the user changes their status on Rocket.Chat to online, away, busy, or offline. It is not triggered when the custom status is changed.</p>
<p>From Rocket.Chat 9.1.0, the user object in this event contains only these fields: <code>_id</code>, <code>username</code>, <code>name</code>, <code>status</code>, <code>statusText</code>, <code>statusSource</code>, <code>statusExpiresAt</code>, and <code>roles</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="366"><p><code>IPostUserUpdated</code></p></td>
<td data-colwidth="366"><p>Event interface that allows an app to register as a handler of the <code>IPostUserUpdated</code> event. This event is triggered after the user is saved to the database.</p></td>
</tr>
</tbody>
</table>

:::warning

Starting with Rocket.Chat 8.6.0, user objects passed to these event handlers can include federation metadata: the `isFederated` boolean and the `federation` object. Your app can use these fields to apply different logic to federated and non-federated users. For the complete interface, see the [IUser definition](https://rocketchat.github.io/Rocket.Chat.Apps-engine/interfaces/users_IUser.IUser.html).

:::
