---
title: "Your Account"
slug: /docs/your-rocketchat-account
custom_edit_url: null
---

# Your Account
After you log in to your workspace, you'll see several navigation icons and menus. This guide explains your account icons and menu options so you can find your way around the workspace.

The options you see depend on your workspace configuration and your role.

#### Web/Desktop

## Main menu {#main-menu}

The main menu contains the following options:

- **Your avatar**: Click your avatar to open the user menu. From there, you can manage your account and log out of the workspace.

- **Home:** Click the home icon to go to your workspace's home screen. This is the first screen you see after logging in. It welcomes you to the workspace and links to some key Rocket.Chat features.

- **Directory:** Click the directory icon to search for [channels](/docs/channels), users, and [teams](/docs/teams) in the workspace.

- **Marketplace**: Click the Marketplace icon to explore the Rocket.Chat [Marketplace](/docs/rocketchat-marketplace) and manage apps in your workspace.

- **Display:** Click the display icon to change how rooms appear in your sidebar:

  - **Display**: Choose how much information is shown for each room: **Extended**, **Medium**, or **Condensed**. Use the **Avatars** toggle to show or hide room avatars.

  - **Sort by**: Sort rooms by **Activity** or **Name**.

  - **Group by**: Group rooms by **Unread**, **Favorites**, and **Types**. You can select more than one option. When you group by **Types**, the sidebar shows separate sections for teams, discussions, channels, and direct messages. Without it, all rooms appear in a single list. There's no workspace setting that hides these sections for all users, but administrators can set the default for new users under **Manage → Workspace → Settings → Accounts → Default User Preferences**.

- **Create new**: Click the plus icon to create a new [direct message](/docs/direct-messages), [team](/docs/teams), [channel](/docs/channels), or [discussion](/docs/discussions).

- **Search bar**: Type a name to quickly find a user or room. Results appear as you type. Use the **Back in history** and **Forward in history** icons to move between screens you visited recently.

  To narrow the results, type a prefix before the name:

  - **@**: Shows only users and direct messages. For example, type `@lucy` to find the user lucy without matching any channels.

  - **\#**: Shows only channels and rooms. For example, type `#general` to find the general channel without matching any users.

  While you type in the **Search rooms** field, the focus stays in the field. Matching rooms and users appear under **Results**. No result is highlighted until you press the Down arrow or Up arrow key or point at a result with the mouse, and typing again removes the highlight. Press the Down arrow or Up arrow key to highlight the next or previous result. From the last result, the Down arrow moves back to the first. Press Enter to open the highlighted result. Enter opens the result you highlighted last, with the keys or the mouse. The search then closes and the field is cleared. To close the results without opening one, press Tab or Escape. If nothing matches, the search shows **No results found**.

- **New voice call:** Click the new voice call icon ![](/img/d360/image-1764769306873.png) to open the voice call window. Select a username or type a number, then click **Call**.

- **Call history**: Click the call history icon to see a timeline of your voice calls, including who took part, when the call happened, and how it ended.

- **Contact center:** Click the contact center icon to open the directory for managing Omnichannel contacts, chats, and calls.

- **Agent availability**: Click the chats icon to turn your availability for Omnichannel conversations on or off.

- **Administration**: Click the settings icon to open the administration panel. What you see depends on your permissions:

  - **Manage**: Lets workspace administrators manage workspace and Omnichannel settings.

  - **Audit**: Lets auditors [audit messages](https://docs.rocket.chat/message-auditor) and review the audit log history.

:::note

Voice call options appear only if [Rocket.Chat Voice](/docs/rocketchat-voice) is enabled. Contact center and agent availability appear only if [Omnichannel](https://docs.rocket.chat/docs/omnichannel-admins-guide) is enabled.

:::

## Unread rooms out of view {#unread-rooms-out-of-view}

When a room with unread messages is scrolled out of view in the sidebar room list, a bubble appears at the top or the bottom of the room list, on the side where that room is. The two sides work independently, so you can see a bubble at each end. When every unread room is in view, no bubble appears.

- **Unread mentions**: A room in that direction has an unread mention of you. Click the bubble to scroll to that room.

- **More unreads**: A room in that direction has unread messages, and none of the rooms in that direction mentions you. Click the bubble to scroll to the nearest unread room. Click it again to move to the next one.

Clicking a bubble only scrolls the room list. It doesn't open the room or mark it as read. Mentions take priority: if a room with only unread messages is closer than a room with a mention, the bubble still reads **Unread mentions** and scrolls to the mention.

The bubble doesn't count a room if you turned off **Mark as unread** in that room's **Notifications preferences**.

## Draft indicators {#draft-indicators}

If you leave a room with an unsent message in the composer, a pencil icon appears at the right end of that room in the sidebar. Its tooltip reads **Draft**. If the unsent message is a reply in a thread, the tooltip reads **Thread draft**. The thread draft icon appears only when the thread already has at least one reply. When you point at the room, the **Options** menu takes the place of the pencil icon.

## User menu {#user-menu}

Click your avatar in the main menu to open the user menu. It contains the following:

- **Profile overview**: Shows your avatar, username, and current status.

- **Status**: Set your status to **Online**, **Away**, **Busy**, **Meeting**, or **Offline**. You can also write a custom status message or choose one [predefined by your workspace administrator](https://docs.rocket.chat/docs/user-status#custom-status). Custom status messages support Markdown, so you can use bold or italic text.

- [**Account**](/docs/manage-your-account-settings): Manage your profile, preferences, and appearance.

- **Keyboard shortcuts**: View the list of available keyboard shortcuts. You can also press **Shift+?** anywhere in [Rocket.Chat](http://Rocket.Chat) to open this list. See [Keyboard shortcuts](#keyboard-shortcuts) below.

- **Logout**: Log out of the workspace.

## Keyboard shortcuts {#keyboard-shortcuts}

#### Global shortcuts {#global-shortcuts}

You can use these shortcuts anywhere in Rocket.Chat.

|                  |                                      |
|------------------|--------------------------------------|
| **Shortcut**     | **Action**                           |
| Shift+?          | Show the list of keyboard shortcuts. |
| Ctrl+P or Ctrl+K | Open channel or user search.         |
| Ctrl+Esc         | Mark all messages as read.           |

#### Message composer shortcuts {#message-composer-shortcuts}

You can use these shortcuts while typing a message.

|                 |                                                                                               |
|-----------------|-----------------------------------------------------------------------------------------------|
| **Shortcut**    | **Action**                                                                                    |
| Up arrow        | Edit your last message in the room. This is meant to work only when the message box is empty. |
| Alt+Left arrow  | Move to the beginning of the line.                                                            |
| Alt+Right arrow | Move to the end of the line.                                                                  |
| Alt+Up arrow    | Move to the beginning of the message.                                                         |
| Alt+Down arrow  | Move to the end of the message.                                                               |
| Shift+Enter     | Start a new line in the message.                                                              |
| Ctrl+F          | Access the search bar to search for text in the current page.                                 |

:::warning

**Known issue:** If the message box already has text and your cursor is on the first line, pressing the Up arrow can still open your last message for editing. If you then press **Esc**, the text you were writing is lost. If you press **Enter**, it replaces your last message. To move to the top of a long message safely, use **Alt+Up arrow** instead.

:::

#### List navigation shortcuts {#list-navigation-shortcuts}

You can use these keys in the sidebar room list and in the lists that open beside a room, such as **Threads**, **Discussions**, **Pinned messages**, **Starred messages**, **Mentions**, **Files**, **Members**, and **Canned responses**. Each list is a single Tab stop. Press Tab once to move to a row, then use the arrow keys to move between rows. When you come back to a list with the keyboard, the focus returns to the row you were on last.

|                           |                                                                                                                                                                                                   |
|---------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Shortcut**              | **Action**                                                                                                                                                                                        |
| Up arrow or Down arrow    | Move to the previous or next row. The focus stops at the first and last rows, and Home and End don't move it. In the sidebar, group headings such as **Favorites** and **Channels** are rows too. |
| Tab                       | Move to the controls of the focused row, such as the **Following** button on a thread or the **Options** menu of a room in the sidebar. After the last control, Tab leaves the list.              |
| Shift+Tab                 | Move back through the controls of the focused row to the row, then out of the list.                                                                                                               |
| Escape                    | On a control, return to its row.                                                                                                                                                                  |
| Enter                     | Open the focused thread in the **Threads** list, or the focused room in the sidebar.                                                                                                              |
| Alt (Option on Mac)       | On a room in the sidebar, open its **Options** menu.                                                                                                                                              |
| Left arrow or Right arrow | Move between the buttons of a message toolbar, such as **Jump to message** and **More**.                                                                                                          |

In the **Pinned messages**, **Starred messages**, and **Mentions** lists, Tab moves from a row to the usernames in the message, then to the message toolbar. The toolbar is one Tab stop, so use the Left and Right arrow keys to reach **More**.

In a room, press Tab from a message to move to the message composer, and press Shift+Tab from the composer to move back to the latest message. In a thread, Tab from a reply moves to the reply's **Add reaction** button and then to the thread composer.

If you scroll the message list while the reaction emoji picker is open, the picker stays open next to its message.

#### Mobile

## Main menu {#main-menu1}

The main menu at the top of the mobile app has the following icons:

- **Search:** Tap the search icon to quickly find a user or room.

- **Directory:** Tap the directory icon to search for [channels](/docs/channels), users, and [teams](/docs/teams) in the workspace.

- **Display:** Tap the display icon to change how the rooms list is displayed, sorted, and grouped. For details, see the [Accessibility and Appearance](/docs/accessibility-and-appearance) guide.

To create a new [direct message](/docs/direct-messages), [team](/docs/teams), [channel](/docs/channels), or [discussion](/docs/discussions), tap the **Create new** button (+) at the bottom of the rooms list. On iOS 26, the button is next to the search field at the bottom of the screen. On workspaces with custom categories, you can also create a [category](/docs/categories) from this button.

## User menu {#user-menu1}

Tap the menu icon in the top-left corner, next to your workspace name, to open the user menu. It shows your avatar and name, and includes the following:

- **Edit status**: Set your status to **Online**, **Away**, **Busy**, or **Offline**. You can also add a status message.

- **Chats**: See the rooms you belong to and open any of them.

- **Voice call**: Start a voice call with another user. This option appears only if [Rocket.Chat](http://Rocket.Chat) [Voice](/docs/rocketchat-voice) is set up in your workspace. You also need to turn on **Enable Mobile Ringing**: go to **Profile**, tap the settings icon in the top-right corner, and turn it on in **Preferences**.

- [**Profile**](https://docs.rocket.chat/manage-your-account-settings#profile): Manage your profile.

- [**Accessibility & appearance**](/docs/accessibility-and-appearance): Change display and appearance settings.

- [**Settings**](https://docs.rocket.chat/manage-your-account-settings): Change the app language, default browser, and theme.

- **Admin panel**: Manage workspace settings. This appears only if you have the admin role or the required permissions.
