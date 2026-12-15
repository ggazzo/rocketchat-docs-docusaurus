---
title: "Slash Commands"
description: "Use slash commands in Rocket Chat. Streamline secure communications with quick actions and collaboration shortcuts."
slug: /docs/slash-command
sidebar_position: 2
custom_edit_url: null
---

# Slash Commands
Slash commands let you perform actions directly from the message box. Type a forward slash (`/`) followed by a command to execute it.

When you begin typing `/`, a list of available commands appears. You can scroll through suggestions or continue typing to filter results.

:::warning

Slash commands may vary depending on your workspace configuration and installed apps.

:::

## Room management commands {#room-management-commands}

|                          |                                          |                        |
|--------------------------|------------------------------------------|------------------------|
| Command                  | Description                              | Permission required    |
| `/create <channelName>`  | Create a new channel.                    | `create-c`, `create-p` |
| `/archive <#roomName>`   | Archive a room.                          | `archive-room`         |
| `/unarchive <#roomName>` | Unarchive a room.                        | `archive-room`         |
| `/topic <message>`       | Set a new topic for the current room.    | `edit-room`            |
| `/join <#roomName>`      | Join a room.                             | `view-c-room`          |
| `/part` or `/leave`      | Leave the current room.                  | `leave-c`, `leave-p`   |
| `/hide`                  | Hide the current room from your sidebar. | —                      |

## User management commands {#user-management-commands}

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="317"><p>Command</p></th>
<th data-colwidth="317"><p>Description</p></th>
<th data-colwidth="317"><p>Permission required</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="317"><p><code data-inline="">/invite &lt;@username&gt;</code></p></td>
<td data-colwidth="317"><p>Add a user to the current room.</p>
<p>If the user can't be added, a message that only you can see explains why. If the username doesn't exist, the message is <strong>No user exists by the name of @username.</strong> If the user is banned from the room, the message is <strong>User is banned from this room</strong>. If an app prevents the user from joining, the message shows the reason the app gives.</p></td>
<td data-colwidth="317"><p><code data-inline="">add-user-to-joined-room</code></p></td>
</tr>
<tr class="even">
<td data-colwidth="317"><p><code data-inline="">/invite-all-from &lt;#roomName&gt;</code></p></td>
<td data-colwidth="317"><p>Add all users from another room to the current room.</p></td>
<td data-colwidth="317"><p><code data-inline="">add-user-to-joined-room</code>, <code data-inline="">add-user-to-any-c-room</code>, <code data-inline="">add-user-to-any-p-room</code></p></td>
</tr>
<tr class="odd">
<td data-colwidth="317"><p><code data-inline="">/invite-all-to &lt;#roomName&gt;</code></p></td>
<td data-colwidth="317"><p>Add all users from the current room to another room.</p></td>
<td data-colwidth="317"><p><code data-inline="">add-user-to-joined-room</code></p></td>
</tr>
<tr class="even">
<td data-colwidth="317"><p><code data-inline="">/kick &lt;@username&gt;</code></p></td>
<td data-colwidth="317"><p>Remove a user from the current room.</p></td>
<td data-colwidth="317"><p><code data-inline="">remove-user</code></p></td>
</tr>
<tr class="odd">
<td data-colwidth="317"><p><code data-inline="">/mute &lt;@username&gt;</code></p></td>
<td data-colwidth="317"><p>Prevent a user from sending messages in the room.</p></td>
<td data-colwidth="317"><p><code data-inline="">mute-user</code></p></td>
</tr>
<tr class="even">
<td data-colwidth="317"><p><code data-inline="">/unmute &lt;@username&gt;</code></p></td>
<td data-colwidth="317"><p>Allow a muted user to send messages again.</p></td>
<td data-colwidth="317"><p><code data-inline="">mute-user</code></p></td>
</tr>
</tbody>
</table>

## Direct messaging & status {#direct-messaging-status}

|                        |                                                                    |                     |
|------------------------|--------------------------------------------------------------------|---------------------|
| Command                | Description                                                        | Permission required |
| `/msg <@username>`     | Send a direct message ([DM](/docs/direct-messages)) to a user.     | `create-d`          |
| `/status <statusText>` | Update your [user status](/docs/user-presence-and-status) message. | —                   |

## Utility commands {#utility-commands}

|         |                             |                     |
|---------|-----------------------------|---------------------|
| Command | Description                 | Permission required |
| `/help` | Display keyboard shortcuts. | —                   |

## Fun commands {#fun-commands}

|                        |                            |
|------------------------|----------------------------|
| Command                | Output                     |
| `/shrug <message>`     | Appends `¯\_(ツ)_/¯`       |
| `/tableflip <message>` | Appends `(╯°□°）╯︵ ┻━┻`   |
| `/unflip <message>`    | Appends `┬─┬ ノ( ゜-゜ノ)` |
| `/lennyface <message>` | Appends `( ͡° ͜ʖ ͡°)`         |
| `/gimme <message>`     | Prepends `༼ つ ◕_◕ ༽つ`    |

## Permissions {#permissions}

Some slash commands require specific permissions. If you cannot execute a command, contact your workspace administrator.

If you run a command without the permission it requires, Rocket.Chat refuses the command and doesn't carry out the action.

Commands added by apps can also require a permission. If you don't have the permission an app command requires, the command doesn't appear in the list of available commands, and Rocket.Chat doesn't run it if you type it in full.

Administrators can configure permissions in **Manage** → **Workspace** → **Permissions**.

## For developers {#for-developers}

Apps can register custom slash commands. To retrieve all available slash commands programmatically, see [List Slash Commands](https://docs.rocket.chat/v1-api/apidocs/list-slash-commands).

The List Slash Commands endpoint returns the same core commands for every user, including commands that need a permission you don't have. If you run one of these commands through [Execute a Slash Command](https://docs.rocket.chat/v1-api/apidocs/execute-a-slash-command) without the required permission, the request returns a `403` error and the command doesn't run.
