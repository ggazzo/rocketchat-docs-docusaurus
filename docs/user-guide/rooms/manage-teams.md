---
title: "Manage Teams"
description: "Explore team actions in Rocket Chat. Manage secure communications, roles, and collaboration effectively."
slug: /docs/manage-teams
sidebar_position: 15
custom_edit_url: null
---

# Manage Teams
This guide provides detailed instructions on how to manage teams in Rocket.Chat. The actions available to you depend on your assigned permissions.

## View or edit team information {#view-or-edit-team-information}

You can access and manage team details directly from the **Team info** panel.

1.  Click the **Team info**![](/img/d360/image%28236%29.png) icon in the menu bar to open the team details view.

2.  To hide a team from your left sidebar, click **Hide**.

    - The team will reappear if a new message is sent to it.

    - To unhide a team, search for it using the [**Directory**](/docs/your-rocketchat-account) icon.

3.  Click **Edit** to modify the [team details](/docs/teams#team-information) and avatar.

    - Under **Edit**, you can update the team’s name, topic, announcement, description, and privacy settings.

      @@ADM_OPEN warning@@

      To change the team's privacy, you need workspace-level permissions, not team permissions. To make a private team public, you need the `create-c` permission. To make a public team private, you need the `create-p` permission. Because these permissions apply to the whole workspace, they also let the user create channels or private rooms outside the team. For details, see Permissions.

      @@ADM_CLOSE@@

    - You can also configure advanced [teams security and permission settings](/docs/teams#team-security-and-permissions) such as read-only mode, archiving, hiding system messages, and [message pruning.](https://docs.rocket.chat/docs/retention-policy)

### Leaving or converting a team {#leaving-or-converting-a-team}

From the **More options (⋮)** menu in the Team info panel, you can perform several actions related to team management:

- **Leave**: Exit the team. Note that a team owner cannot leave until they assign another member as the new owner.

  @@ADM_OPEN warning@@

  When leaving a team, you can decide whether to stay in its channels.

  @@ADM_CLOSE@@

- **Convert to Channel**: Transform the team into a channel. All current team members are retained, and the channel becomes the team’s main discussion channel.

- **Delete**: Permanently remove the team and all its content. This action requires the appropriate [delete permissions.](/docs/permissions)

#### Alternative ways to leave a team {#alternative-ways-to-leave-a-team}

- Use the `/part` or `/leave` command in the message box.

- On mobile, tap the team name, then select **Leave**.

## Other team options {#other-team-options}

In addition to editing a team, you can manage and interact with it using several options:

- **Room options**: To perform actions like muting, hiding, or leaving a team, see the [Room Options](/docs/room-options) guide.

- **Manage members**: To add, remove, ban/unban, or update team members, see the [Manage Room Members](/docs/manage-room-members) guide.

- **Manage team channels**: To add channels to a team or convert an existing channel into a team, see the [Manage Team Channels](/docs/manage-team-channels) guide.

- **Assign roles**: To give members specific roles to control communication and collaboration, see the [Room Roles](/docs/room-roles) guide.

- **Manage rooms**: For administrators, configure additional room settings, see the [Manage Rooms](/docs/manage-rooms) guide.
