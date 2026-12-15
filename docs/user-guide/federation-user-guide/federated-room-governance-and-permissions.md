---
title: "Federated Room Governance & Permissions"
description: "Learn to assign roles in federated rooms. Ensure secure collaboration, governance, and communications in Rocket Chat."
slug: /docs/federated-room-governance-and-permissions
sidebar_position: 3
custom_edit_url: null
---

# Federated Room Governance & Permissions
{{snippet.Premium}}

:::warning

**Permission Model Consideration**

Federation operates across different permission models. Rocket.Chat uses a role-based permission system, while Matrix relies on power levels to define user capabilities within rooms. Due to the lack of a direct mapping between these models, changes to roles and permissions in Rocket.Chat may not be consistently reflected in federated rooms. This can result in unexpected behavior in certain scenarios, particularly when permissions are dynamically updated. It is recommended to validate permission changes carefully when operating in federated environments.

:::

Federation employs a hierarchical role-based access control model to ensure secure cross-organization collaboration. Permissions are room-specific and synchronized in real-time across all participating sovereign servers to maintain a consistent security posture. The roles and rules in this guide apply to rooms federated over both Matrix and XMPP.

## Federated room governance {#federated-room-governance}

:::note

By default, Rocket.Chat maps its permission system to match the protocol’s governance rules for federated rooms. Changes to role permissions or custom role definitions can alter this behavior, which may result in room governance differing from protocol defaults.

:::

The following table summarizes the roles available in federated rooms and the level of authority and responsibilities associated with each role.

|               |                 |                                                                                                                                    |
|---------------|-----------------|------------------------------------------------------------------------------------------------------------------------------------|
| Role          | Authority level | Key capabilities                                                                                                                   |
| **Owner**     | Administrative  | Full room lifecycle management, including inviting and removing users, assigning or revoking roles, and configuring room settings. |
| **Moderator** | Operational     | Maintains room order by managing user participation and updating room metadata such as the room name and topic.                    |
| **Member**    | Contributor     | Participates in conversations by sending messages and reactions; does not have access to room settings or role management.         |

## Viewing Roles {#viewing-roles}

You can view all users and their current roles in the **Members** panel:

1.  Open the federated room and click the **Members** icon ![](/img/d360/image%28267%29.png)in the room header.

2.  The list is organized into three role groups:

    - **Owners** appear at the top.

    - **Moderators** are listed below the owners.

    - **Members** appear under the moderators.

:::warning

Note on sovereignty:

A globe icon beside a user’s name identifies them as an external/remote entity. Roles assigned to these users are respected by their home server via Matrix or XMPP protocol sync.

:::

## Managing room authority {#managing-room-authority}

Users with **Owner** privileges can delegate or revoke authority directly through the **Members Panel.**

1.  Open the federated room and click the **Members** icon ![](/img/d360/image%28267%29.png)in the room header.

2.  Hover over a user and click the kebab menu **(⋮)** next to their name.

3.  Choose one of the following options:

    1.  Set as Owner/Moderator: Elevates the user's authority.

    2.  Remove as Owner/Moderator: Reverts the user to 'Member' status.

    3.  Remove from Room: Revokes the user's access to the federated conversation.

Each role update is immediately synchronized across all federated servers.

## Governance rules & constraints {#governance-rules-constraints}

- Only **Owners** can assign or remove roles.

- All new members join as **Members** by default.

- Users with the same role **cannot promote or demote each other**.

- If an Owner promotes another user to Owner, the action **cannot be undone** by the original Owner unless they retain their own privileges.

- If an Owner demotes themselves, they’ll see a confirmation warning (`Losing privileges`). This action is **permanent** unless another Owner reassigns the role.

- The **last remaining owner** cannot remove themselves or be removed until a new Owner is assigned. Attempting to do so will display a warning: *“This is the last owner. Please set a new owner before removing this one.”*

:::warning

Notes:

- Global vs. Local: Global server permissions (Admin/User) do not override these room-level roles.

- Latency & Sync: Every role change is broadcasted as a State Event to keep permissions consistent.

:::
