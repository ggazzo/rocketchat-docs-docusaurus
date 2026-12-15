---
title: "Room Roles"
description: "Configure room roles in Rocket Chat. Ensure secure communications with proper permissions and controls."
slug: /docs/room-roles
sidebar_position: 8
custom_edit_url: null
---

# Room Roles
Room roles define what members can do within a specific [room](/docs/rooms), including [Channels](/docs/channels), [Teams](/docs/teams), and [Discussions](/docs/discussions).

Room roles apply only within the room where they are assigned and do not affect workspace-wide permissions. Each role grants a defined set of room-scoped permissions.

## Available room roles {#available-room-roles}

By default, Rocket.Chat provides the following room roles:

- **Owner**: Has full control of the room, including managing members, editing room settings, and deleting the room.

- **Moderator**: Helps maintain order in the room. Can delete messages, remove users, and pin messages.

- **Leader**: Assists with room management, including managing members and updating room details.

:::warning

**Custom room roles are exclusively available on the** [**premium plans**](/docs/our-plans)**. See** [Custom Roles](/docs/custom-roles) **for more information.**

:::

## Assign room roles {#assign-room-roles}

:::warning

**Roles can only be assigned to users who are already members of the room.**

:::

To assign a role:

1.  Open the desired room and click the **Members** icon in the room menu bar.

2.  Select the user.

3.  Open the kebab menu next to their name.

4.  Click **Set as \<role\>**.

:::note

Notes:

- By default, only room **Owners** can assign roles. This behavior may vary depending on workspace permission settings.

- A user can have multiple roles within the same room.

:::

## Remove a room role {#remove-a-room-role}

Room roles can be revoked if they are no longer needed.

To remove a role:

1.  Open the desired room.

2.  Click the **Members** icon.

3.  Select the user.

4.  Open the kebab menu next to their name.

5.  Click **Remove as \<role\>**.

:::note

**For more details about roles and permissions, see the official documentation on** [**Roles**](/docs/roles-in-rocketchat) **and** [**Permissions**](/docs/permissions)**.**

:::
