---
title: "Federation"
description: "Explore how to use Rocket Chat Federation. Enable secure messaging, collaboration, and operational resilience across servers."
slug: /docs/federation-user-guide
custom_edit_url: null
---

# Federation
{{snippet.Premium}}

:::warning

**Permission Model Consideration**

Matrix Federation operates across different permission models. Rocket.Chat uses a role-based permission system, while Matrix relies on power levels to define user capabilities within rooms. Due to the lack of a direct mapping between these models, changes to roles and permissions in Rocket.Chat may not be consistently reflected in federated rooms. This can result in unexpected behavior in certain scenarios, particularly when permissions are dynamically updated. It is recommended to validate permission changes carefully when operating in federated environments.

:::

Once your workspace administrator has configured Federation and granted you the required permissions, you can start collaborating directly with users from other federated servers from within Rocket.Chat. Federated collaboration works similarly to local collaboration, with a few key differences outlined throughout this guide.

Rocket.Chat federates over two protocols: Matrix and XMPP. Which one you use depends on how your workspace administrator has configured federation.

## Before you begin {#before-you-begin}

To participate in federated communication:

- Federation must be [enabled and configured](/docs/decentralized-communication-with-federation-in-rocketchat) by your workspace administrator

- You must be granted the `access-federation` permission

- Some actions may also depend on your **role in the room** (owner, moderator, or member)

If you’re unsure whether federation is enabled or you have the required permissions, contact your workspace administrator.

### What you can do {#what-you-can-do}

Federation allows you to:

- Communicate with users on other Rocket.Chat, Matrix-compatible, or XMPP servers

- Join and participate in federated rooms and direct messages

- Invite external users to collaborate in shared rooms

- Share messages, files, reactions, and mentions across servers

- Share your presence with XMPP users you already have a direct message with

- Manage roles and moderation in federated rooms (based on your permissions)

### Key user guides {#key-user-guides}

Use the guides below to learn how to work with federated conversations:

- [**Create federated rooms**](/docs/create-federated-rooms)**:** Learn how to create 1:1 DMs, group DMs, and channels that include users from other Matrix or XMPP servers.

- [**Invite external users:**](/docs/invite-external-users-to-your-rocketchat-server) Understand how invitations work across Matrix and XMPP servers and how to invite users from remote servers.

- [**Roles and permissions in federated rooms:**](/docs/federated-room-governance-and-permissions) Learn how roles (owner, moderator) and permissions, such as access-federation, control who can join, participate, and manage federated rooms.
