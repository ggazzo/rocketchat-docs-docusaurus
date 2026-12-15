---
title: "Discussions"
slug: /docs/discussions
custom_edit_url: null
---

# Discussions
Discussions let you create focused conversations within a [**team**](/docs/teams) or [**channel**](/docs/channels) in Rocket.Chat. They are useful for breaking down larger topics into smaller, organized threads. Discussions appear in the sidebar under **Discussions** and are marked with the ![](/img/d360/chat.png)icon. The Discussions section appears only when the sidebar is grouped by **type**. If discussions are disabled for the workspace, the section doesn't appear.

:::warning

Every discussion must belong to a parent team or channel. A discussion cannot outlive its parent: if the parent room is deleted, all of its discussions are deleted with it, regardless of who is a member of those discussions. This includes the case where the parent room is removed automatically because its only owner and member was deactivated. See [Deactivating a room's last owner](/docs/manage-workspace-users#deactivate) for more details.

:::

**Example**: If you have a team called **Engineering-Team** and a channel named **Website-Development-Channel**, you could create a discussion called **Website-Landing-Page** to keep all conversations about the landing page in one place.

------------------------------------------------------------------------

## Discussion details {#discussion-details}

To access the details of a discussion:

1.  Open the desired **Discussion** from the sidebar.

2.  Click the **Room Information** ![](/img/d360/image%28236%29.png) icon from the menu bar to access some details of the discussion.

3.  Click **Edit** to access and update all the following discussion details:

    1.  **Name**: The discussion title, shown in the sidebar and used in search.

    2.  **Topic**: A short label displayed next to the header.

    3.  **Announcement**: A message shown at the top of the discussion for important reminders.

    4.  **Description**: A longer explanation of the discussion’s purpose.

    5.  **Private**: Hides the discussion from room search. A private discussion can be opened and joined by anyone who can access the parent room and by members added to the discussion. It doesn't restrict access to invited members only. See [Who can access a discussion](/docs/discussions#who-can-access-a-discussion). This option is not available when you create a discussion. The discussion's type is set automatically based on its parent room and you can change it here afterwards.

    6.  **Read-only**: Allows only users with permission to post. Others can read messages but not reply.

    7.  **Archived** : Closes the discussion to new messages.

    8.  **Password to access**: Protects the discussion with a password. Members must enter the password before joining.

### Advanced settings {#advanced-settings}

In the **Advanced settings** section, you can further control behavior and permissions:

- **Hide system messages**: Choose which automated system notifications (e.g., join/leave messages) are hidden.

- **Automatically prune old messages**: Set the discussion to remove older messages automatically.

- **Override global retention policy**: Apply custom retention rules for this discussion. Refer to [Room Retention Policy](https://docs.rocket.chat/docs/retention-policy#perroom-retention-policies) to learn how to prune messages in a room.

------------------------------------------------------------------------

## Create a new discussion {#create-a-new-discussion}

You can create a discussion in Rocket.Chat to organize conversations around a specific topic within a **team** or **channel**.

:::warning

You must be a member of a channel or team to create a discussion in it, including when you start a discussion from a message. This also applies to workspace admins. If you haven't joined the channel or team, open it and click **Join** first.

:::

On web and desktop, a channel or team you haven't joined isn't listed in the **Parent channel or team** field. In that room, **Start a discussion** doesn't appear in the message **More** menu, and the **More actions** (+) menu in the composer is disabled. If you try to create a discussion after leaving the room, you see the error *You must join the room to create a discussion \[error-user-not-in-room\]*.

#### Web/Desktop

To create a discussion on web or desktop:

1.  In the menu bar, click the **Create new** icon ![](/img/d360/Screenshot%202025-12-22%20194724.png) → **Discussion** ![](/img/d360/image%28285%29.png)

2.  Select the parent **team** or **channel**.

3.  Enter a **name** for the discussion.

4.  (Optional) Add a **topic** and a **message** to describe the discussion.

5.  Add **members** to include in the discussion.

6.  (Optional) Enable **encryption** if available for your workspace. If your workspace requires encryption for private rooms, a discussion under a private parent room is created encrypted automatically, and encryption cannot be turned off.

7.  Click **Create**.

#### Mobile

To create a discussion in the mobile app:

1.  In the rooms list, tap the **Create new** button (+) at the bottom of the screen and select **Discussion**. On iOS 26, the button is next to the search field.

2.  Select the users you want to invite.

3.  Tap **Next** and select the parent **channel** or **group**.

4.  Enter a **discussion name**.

5.  Tap **Create discussion**.

:::warning

Once created, anyone who can access the selected team or channel can join the discussion, whether the discussion is private or public. In a public channel, that includes every workspace user, even users who haven't joined the channel.

:::

A discussion is announced in its parent room by a message showing how many messages it holds and when it was last active.

:::note

Adding a member raises the count but leaves the time unchanged. The time follows the last message a member sent.

:::

Hidden system messages are not counted. That covers types hidden for the whole workspace with **Hide system messages** (`Hide_System_Messages`) under **Workspace** → **Settings** → **Message**, and types hidden on a single discussion through **Hide system messages** in the room's edit panel, which carries the hint *Hidden system messages are excluded from a room's message count.* To count the join and leave notices again, stop hiding them.

A discussion's figures update as new messages arrive in it. One that has gone quiet keeps its current count and timestamp until someone posts again, and no admin action recalculates every discussion at once.

------------------------------------------------------------------------

## Discussion privacy and visibility {#discussion-privacy-and-visibility}

The **Create discussion** dialog does not include a privacy option. A discussion's privacy setting is assigned automatically at creation, based on the parent room, and can be changed afterwards from the discussion's settings.

### How the privacy setting is assigned {#how-the-privacy-setting-is-assigned}

A discussion inherits its privacy setting from its parent room as follows:

- If the parent channel is public, the discussion is created as public.

- If the parent channel is private, the discussion is created as private.

- If the parent channel belongs to a team, the discussion inherits the team's privacy setting rather than the channel's. For example, a discussion created in a public channel within a private team is created as private.

:::warning

If your workspace enforces end-to-end encryption on private rooms, a discussion that inherits a private setting is also created encrypted, and encryption cannot be disabled for it.

:::

The privacy setting is assigned only once, when the discussion is created. Changing the privacy setting of the parent channel or team later does not affect existing discussions.

To change a discussion's privacy setting after it has been created, open the discussion, go to **Room Information** → **Edit**, enable or disable **Private**, and click **Save**.

### Who can access a discussion {#who-can-access-a-discussion}

Access to a discussion follows its parent room. Whatever the discussion's privacy setting:

- Anyone who can access the parent room can open the discussion, read its messages, and join it without an invitation.

- Members added to the discussion can open it, even if they can't access the parent room.

A public discussion can also be opened and read by any user with its link or room ID, even if they can't access the parent room. A private discussion can't.

:::warning

Every workspace user can access a public channel, so every workspace user can open, read, and join the channel's discussions, including private ones. To limit a conversation to specific people, create it in a private channel or team, or create a private channel instead.

:::

In a discussion's edit panel, the **Private** toggle shows the hint *People can only join by being invited*. For discussions, enabling **Private** hides the discussion from room search and blocks access through its link for users who can't access the parent room. It doesn't limit access to invited members.

### Visibility of public discussions {#visibility-of-public-discussions}

A public discussion is not listed in the same way as a public channel:

- Public discussions appear in room search, including for users who aren't members of the parent room. Private discussions don't.

- Public and private discussions are not listed in the Directory.

The public setting lets you share a discussion with users outside its parent room. For a conversation that all workspace members can find in the Directory, create a channel instead.

------------------------------------------------------------------------

## Manage Discussions {#manage-discussions}

Depending on your [role](/docs/roles-in-rocketchat) and [permissions](/docs/permissions), you can view, edit, hide, or delete a discussion.

### View or edit discussion information {#view-or-edit-discussion-information1}

To view or edit a discussion’s information:

1.  Open the discussion and click the **Room Information** ![](/img/d360/image%28244%29.png)icon in the header.

2.  In the **Discussion info** panel, you can:

    - Click **Hide** to remove the discussion from your sidebar. It will reappear when someone sends a new message or if you search for it in the **Directory**.

    - Click **Edit** to update the discussion’s name, topic, announcement, description, or privacy.

    - Expand **Advanced settings** to set **Read-only**, **Archived**, **Password to access**, and **Hide system messages**. The [message pruning](/docs/room-options) options appear here only when the retention policy is enabled for the workspace.

3.  Click **Save** to apply changes.

To remove messages from a discussion by hand, open the **Options** (kebab) menu in the discussion header and select **Prune Messages**.

### Mark discussion as favorite {#mark-discussion-as-favorite1}

Marking a discussion as a favorite keeps it pinned at the top of your sidebar for quick access.

You can favorite a discussion in two ways:

- **From the sidebar:** Hover over the discussion, click the kebab menu **(⋮)**, then select **Favorite**.

- **Inside the discussion:** At the top of the discussion screen, click the **star** icon next to the discussion name to mark that discussion as **Favorite**.

To remove a discussion from your favorites, repeat the same steps and select **Unfavorite**.

### Leave or delete a discussion {#leave-or-delete-a-discussion}

From the **More** (⋮) menu in the **Discussion info** panel, you can perform several actions related to discussion management:

- **Leave**: Exit the discussion. Note that a discussion owner cannot leave until they assign another member as the new owner.

- **Delete**: Permanently remove the discussion and all its content. This action requires the appropriate [delete permissions](/docs/permissions) or use the `/part` or `/leave` command in the message box.

- On mobile, tap the discussion name, then select **Leave** or **Delete**.

### Other discussion options {#other-discussion-options1}

In addition to editing a discussion, you can manage and interact with it using several options:

- **Room options**: To perform actions like muting, hiding, or leaving a discussion, see the [Room Options](/docs/room-options) guide.

- **Manage members**: To add, remove, ban/unban, or update discussion members, see the [Manage Room Members](/docs/manage-room-members) guide.

- **Assign roles**: To give members specific roles to control communication and collaboration, see the [Room Roles](/docs/room-roles) guide.

- **Manage rooms**: For administrators, configure additional room settings, see the [Manage Rooms](/docs/manage-rooms) guide.
