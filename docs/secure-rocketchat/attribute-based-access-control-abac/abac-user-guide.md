---
title: "ABAC User Guide"
slug: /docs/abac-user-guide
sidebar_position: 3
custom_edit_url: null
---

# ABAC User Guide
{{snippet.Defense}}

ABAC rooms use your account attributes, typically synced from your organization’s LDAP directory, to manage access automatically.

Membership is dynamic: **you can be added only when you qualify**, and you’re automatically removed when you no longer meet the room’s requirements.

## Automatic membership {#automatic-membership}

In ABAC rooms, membership is managed automatically:

- You **can be added** to the room **only if** your LDAP attributes match the room’s access rules (for example: department, location, role, team, clearance, or project).

- You’re **removed** if your LDAP attributes change or if the room’s access rules change.

- Invites don’t override ABAC rules. If you don’t meet the requirements, you won’t be able to stay in the room even if someone tries to add you.

:::warning

If you believe you should have access but don’t, your LDAP attributes may not match the room’s requirements. Contact your administrator to verify your directory attributes.

:::

## System messages you’ll see {#system-messages-youll-see}

Rocket.Chat posts system messages in the room when ABAC changes its membership, such as:

- **\<username\> was removed by ABAC**, when a member no longer meets the room’s requirements.

- **changed the room attributes, and \<number\> members were removed by ABAC**, when someone changes the room’s attributes and members lose access as a result.

These messages help explain membership changes without manual admin actions.

## How to recognize an ABAC room {#how-to-recognize-an-abac-room}

ABAC rooms may include visual indicators such as:

- A room icon marker in the header indicating ABAC management.

- An **ABAC managed** badge in the room info panel

- A short explainer below the badge describing why access is restricted

- A **Room attributes** section in the channel info panel listing the attributes assigned to the room and their values

## What’s restricted in ABAC rooms {#whats-restricted-in-abac-rooms}

To support compliance and reduce the risk of unauthorized access, some features can be disabled in ABAC-managed rooms. Depending on your workspace configuration, ABAC rooms may restrict:

- **Invite links** (to prevent bypassing attribute-based access rules)

- **Message forwarding**

- **Copying text**

- **Editing Topic, Announcement, and Description** (these fields are disabled in the room edit view for ABAC-managed rooms)

If an option you normally use is missing, it may be intentionally restricted in that room.

## Create an ABAC-managed channel or team {#create-an-abacmanaged-channel-or-team}

An ABAC-managed channel or team is private, and only people who hold its attributes can join it. When ABAC is enabled in your workspace, you can create one directly from **Create channel** or **Create team**.

To create an ABAC-managed channel or team:

1.  Open [Create channel](/docs/create-a-new-channel) or [Create team](/docs/create-a-new-team).

2.  Enter the name, add members, and turn on **ABAC managed**. The room is set to private automatically. Click **Next**.

3.  Choose the attributes and values the room requires. To add more than one attribute, click **Add attribute**. Click **Next**.

4.  Set the security options, such as encryption or read-only, if you need them. Click **Next**.

5.  Check the preview. It shows which of the members you selected can join the room and which can't. When you're ready, click **Create**.

Only members who hold the room's attributes are added. Rocket.Chat tells you how many members were skipped.

**Before you start**

- You need the **Create ABAC-managed rooms** permission. Users and admins have it by default. Without it, the **ABAC managed** option is unavailable.

- You can only choose values you hold yourself, because you couldn't access the room otherwise. If your workspace uses Virtru, you can choose the values Virtru entitles you to.

- If your workspace requires certain attributes in every room, they're already added and can't be removed. Choose a value for each one. If you don't hold any value for one of them, ask an administrator to assign you one.

- ABAC-managed rooms can't be federated.

If your administrator has turned on [Enforce ABAC across all workspace rooms](/docs/configure-abac#enforce-abac-across-all-workspace-rooms), every new channel or team must be ABAC-managed, so **ABAC managed** is always on. If you don't have the permission to create ABAC-managed rooms, ask an administrator.

## Troubleshooting access issues {#troubleshooting-access-issues}

If you can’t access a room you expect to be in (or you were removed unexpectedly):

1.  Wait for the next directory sync (or an admin-triggered refresh).

2.  Confirm you’re signed in with the correct account.

3.  Contact your administrator and ask them to verify:

    - Your LDAP attributes (spelling and case sensitivity matter).

    - The room’s attribute requirements.

    - Whether a recent sync/refresh was triggered after changes.
