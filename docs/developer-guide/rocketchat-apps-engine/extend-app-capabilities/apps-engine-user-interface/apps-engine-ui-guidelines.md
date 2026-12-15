---
title: "Apps-Engine UI Guidelines"
description: "Follow UI guidelines for Rocket Chat Apps-Engine. Build secure, user-friendly interfaces to support collaboration."
slug: /docs/apps-engine-ui-guidelines
sidebar_position: 3
custom_edit_url: null
---

# Apps-Engine UI Guidelines
With the Apps-Engine UIKit, we have seen how to create the interactions in our apps displayed on the Rocket.Chat UI. Follow these guidelines for any interface that you are creating for your Rocket.Chat app using the Apps-Engine.

## Surface types {#surface-types}

There are two surface types:

1.  **Simple**: Examples like menus that can contain only the predefined list of menu items

2.  **Complex**: Examples like contextual bars and modal views can use all available [UIKit components](/docs/building-blocks) to build the intended user experience.

## User menu {#user-menu}

The user menu contains items specific to the user such as status and preferences. Every item on this menu should relate to a user.

- **Do** add only user-specific items to this menu

  ![](/img/d360/User%20menu%20visual%20guide.png)

  User menu visual guide

## Room kebab menu {#room-kebab-menu}

The room kebab menu is located at the top-right side of any [Rocket.Chat room](/docs/room-options).

- This menu opens up a contextual bar and not a modal.

- Items on this menu must relate to or affect the current room or its context in some way.

- **Don't** include icons or use emojis in item labels.

![](/img/d360/Room%20kebab%20menu%20UI%20guide.png)

Room kebab menu UI guide

## Message kebab menu {#message-kebab-menu}

The message kebab menu can be seen on the right side of a message when hovered upon on a desktop or long-pressed on a mobile device.

- The message kebab menu is reserved exclusively for items that affect the selected message.

- Only Rocket.Chat core actions can use icons.

- **Don't** include icons or emojis anywhere inside the item label.

![Room kebab menu UI guide](/img/d360/image%282%29.avif)

Message kebab menu UI guide

## Chat messages {#chat-messages}

- Make messages very clear and brief.

- **Do** use an emoji if only they help get the intended message across.

- **Don't** send messages on a user's behalf.

- **Don't** over-communicate or use emojis excessively.

![](/img/d360/Chat%20message%20UI%20Guide.png)

Chat message UI Guide

## Slash commands {#slash-commands}

Slash commands are usually the simplest ways users can interact with installed apps.

- Slash command descriptions should appear next to the command when typed in the message composer.

- Commands must have hyphens between words and include a description.

  ![](/img/d360/Slash%20commands%20UI%20Guide.png)

  Slash commands UI Guide

<!-- -->

- All apps using a slash command must have a `/help` command showing the possibilities of the app and its commands.

## Contextual bars {#contextual-bars}

Apps can utilize the contextual bar surface to offer information and actions to the user.

- Contextual bars must contain a corresponding item in the [room kebab menu](/docs/apps-engine-ui-guidelines#room-kebab-menu).

- Contextual bar titles must use sentence case capitalization eg: `Google Calendar settings`, not `Google Calendar Settings.`

- **Don't** use images, such as app icons, inside the contextual bar header.

- **Don't** use the title case in the contextual bar header.

- **Do** use sentence case in contextual bar header.

![](/img/d360/Contextual%20bar%20UI%20Guide.png)

Contextual bar UI Guide

## Modals {#modals}

Apps utilize modal dialogs to present information and actions to the user. Use [contextual bars](/docs/apps-engine-ui-guidelines#contextual-bars) for more complex and involved interactions.

As a default setting, the app logo asset will be presented in the modals that are linked to the corresponding app.

- **Don't** use modals without the app name in the tagline.

- **Do** use the app name in the modal tagline.

![](/img/d360/Modals%20UI%20Guide.png)

Modals UI Guide

## App (bot) username {#app-bot-username}

If your app has an associated bot user, the username of that user must be identical to the app name except with a hyphen replacing any spaces in the app name. For example, if the app is a Google Calendar app, the bot username must be `@google-calendar`*,* not` @google-calendar.bot` or any other variation.

With these guidelines in mind, you can create functional apps that leverage the UIKit components and provide helpful user interactions. To fully apply these functionalities, you need to define the configuration and permissions for your app so that it can perform actions such as sending messages or modifying settings. Let's move on to the next sections to understand the configuration details.
