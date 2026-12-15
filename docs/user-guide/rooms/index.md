---
title: "Rooms"
description: "Learn how to use rooms in Rocket Chat. Enable secure messaging, team collaboration, and reliable communication."
slug: /docs/rooms
custom_edit_url: null
---

# Rooms
Rooms are the primary spaces for communication and collaboration in Rocket.Chat. Different room types support different collaboration needs, helping your workspace stay organized and focused.

:::warning

If you are an administrator, see the [Manage Rooms Administration guide](/docs/manage-rooms) to learn how to configure and manage room options.

:::

## Types of rooms in Rocket.Chat {#types-of-rooms-in-rocketchat}

Rocket.Chat supports several room types:

- [**Channels:**](/docs/channels) Open conversations organized by topic and accessible to multiple participants.

- [**Teams**](/docs/teams)**:** Groups that organize users and related channels for broader collaboration.

- [**Discussions**](/docs/discussions): Focused conversations created within a channel or team.

- [**Direct Messages**](/docs/direct-messages): One-to-one or small group conversations outside of channels and teams.

- [**Threads**](/docs/threads): Replies organized under a specific message to keep conversations structured.

## Mentions {#mentions}

Use mentions to notify users in a room:

- `@username`: Notify a specific user.

- `@all`: Notify all members of the room.

- `@here`: Notify users who are currently online in the room.

When you are mentioned, a badge appears next to the room name indicating the number of unread mentions.

### Mentioning users not in the room {#mentioning-users-not-in-the-room}

Starting from Rocket.Chat **6.6**, when you mention someone who is not a member of the room, you are prompted to choose one of the following actions:

- **Add them**: Add the user to the room so they can view the message (requires permission to add members).

- **Let them know**: Send a direct message informing them that they were mentioned (requires permission to create direct messages).

- **Do nothing**: Dismiss the prompt without taking action.

From Rocket.Chat **9.1**, clicking **Let them know** opens the **Forward message** dialog. Everyone you mentioned who isn't in the room is selected by default.

1.  Remove anyone who shouldn't receive the direct message. You can only select people you mentioned.

2.  Click **Forward**.

Each selected person receives a direct message with a preview of the original message and a note that they were mentioned in a room they're not part of.

## For developers {#for-developers}

For API-based customization and room management endpoints, refer to the [**Rooms REST API documentation**](https://docs.rocket.chat/v1-api/apidocs/rooms-management-api)**.**
