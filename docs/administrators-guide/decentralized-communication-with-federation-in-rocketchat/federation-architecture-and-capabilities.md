---
title: "Federation Architecture and Capabilities"
description: "Federation in Rocket.Chat enables secure Matrix-based collaboration across independent servers while preserving data sovereignty and control."
slug: /docs/federation-architecture-and-capabilities
sidebar_position: 1
custom_edit_url: null
---

# Federation Architecture and Capabilities
{{snippet.Premium}}

Federation in Rocket.Chat enables organizations to securely collaborate across independent workspaces while maintaining full control over their data and infrastructure.

Rocket.Chat federates over two protocols:

- **Matrix federation**: Rocket.Chat's built-in implementation of the Matrix protocol, introduced in version 7.11. It runs inside Rocket.Chat and connects your workspace to other Rocket.Chat and Matrix servers.

- **Native XMPP server**: Introduced in version 9.0, native XMPP server runs as a separate microservice and connects your workspace to XMPP servers, such as Prosody, ejabberd, and Openfire.

## Benefits of Federation {#benefits-of-federation}

Federation uses open protocols to enable secure, decentralized, and interoperable communication between independent workspaces.

Federation is ideal for organizations that need:

|                                                              |                                                                                                                                                                                                                                                                                                                       |
|--------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Business need                                                | How Federation helps                                                                                                                                                                                                                                                                                                  |
| **Data sovereignty & security**                              | Each workspace maintains full ownership of its data. Messages, files, and room state are stored locally and shared only when necessary, allowing for secure cross-organization communication without compromising control to third-party servers.                                                                     |
| **Access control**                                           | Access to federated communication in Rocket.Chat is currently controlled through workspace permissions. Users must be explicitly granted the `access-federation` permission to send and receive messages in federated rooms. This ensures that participation in the federation can be limited to approved users only. |
| **Independent infrastructure**                               | Each server operates as its own autonomous system. If one workspace goes offline or loses connectivity, other servers continue operating without disruption.                                                                                                                                                          |
| **Built-in Matrix homeserver**                               | Matrix federation runs directly inside Rocket.Chat. It removes the need for external Synapse servers, extra databases, or standalone components.                                                                                                                                                                      |
| **Lower total cost of ownership (TCO) & reduced complexity** | Organizations using traditional Matrix stacks often manage multiple external components, such as a Synapse server paired with a dedicated PostgreSQL database. Matrix federation in Rocket.Chat removes this multi-component architecture, which reduces maintenance overhead and long-term infrastructure costs.     |
| **Guaranteed performance baseline**                          | As the Matrix homeserver is built directly into Rocket.Chat, the platform can optimize performance holistically, with predictable performance and minimal resource consumption.                                                                                                                                       |
| **Cross-organization collaboration**                         | Teams can communicate with external partners, vendors, agencies, or customers while keeping their internal workspace separate and secure. Federated rooms allow distributed groups to collaborate seamlessly.                                                                                                         |
| **Independent infrastructure**                               | Each server operates as its own autonomous system. If one workspace goes offline or loses connectivity, other servers continue operating without disruption.                                                                                                                                                          |
| **Future-proof collaboration**                               | As Rocket.Chat's Matrix and XMPP support evolve, federation gains more secure and interoperable features.                                                                                                                                                                                                             |

## Matrix Federation architecture preview {#architecture-preview}

Matrix federation is powered by an embedded Matrix homeserver that runs directly inside the Rocket.Chat application. Instead of relying on an external Synapse server, Rocket.Chat acts as its own federation engine, allowing workspaces to communicate securely and independently. At a high level, the architecture works as follows:

![](/img/d360/Native%20Federation%20Architecture%20v2.png)

## Native XMPP server architecture preview {#matrix-federation-architecture-preview1}

The native XMPP server doesn't run inside the main Rocket.Chat application. It runs as a separate microservice, `xmpp-server-service`, that:

- Reads and writes the same MongoDB database as Rocket.Chat.

- Communicates with the other Rocket.Chat services through NATS.

- Listens on TCP port `5269` for XMPP server-to-server traffic. Remote XMPP servers connect to this port directly, not through your ingress or reverse proxy.

## Key capabilities {#key-capabilities}

Rocket.Chat Federation enables cross-server communication using the [Matrix protocol](https://matrix.org/). The following capabilities are supported:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="476"><p>Federated features</p></th>
<th data-colwidth="476"><p>Supported capabilities</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="476"><p><strong>Messaging</strong></p></td>
<td data-colwidth="476"><p>Send, receive, edit, and delete messages across federated servers, with consistent delivery and synchronization.</p></td>
</tr>
<tr class="even">
<td data-colwidth="476"><p><strong>Message interactions</strong></p></td>
<td data-colwidth="476"><p>Federation aims to support a wide range of message interaction features to keep conversations consistent across homeservers.</p>
<ul>
<li><p><strong>Reactions:</strong> Users can add emoji reactions to messages in federated rooms.</p></li>
<li><p><strong>Mentions:</strong> Users can mention local and remote participants within a federated room. Rocket.Chat recognizes mentions of remote users written in their full form, such as <code>@user:server.org</code>, as mentions of that user. In the web app, clicking the mention opens the remote user's card.</p></li>
<li><p><strong>Quotes:</strong> Users can quote previous messages when responding in federated rooms.</p></li>
<li><p><strong>Threads:</strong> Users can reply in threads to organize conversations.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="476"><p><strong>Direct messaging across servers</strong></p></td>
<td data-colwidth="476"><p>Start one-to-one conversations with users on external domains with full invitation handling and membership lifecycle support.</p></td>
</tr>
<tr class="even">
<td data-colwidth="476"><p><strong>Typing indicators</strong></p></td>
<td data-colwidth="476"><p>Federated rooms may display typing indicators when remote users are composing a message.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="476"><p><strong>Group rooms</strong></p></td>
<td data-colwidth="476"><p>Create rooms containing both local and remote users, with synchronized membership events.</p></td>
</tr>
<tr class="even">
<td data-colwidth="476"><p><strong>Invitations</strong></p></td>
<td data-colwidth="476"><p>Invite remote users to direct messages and group rooms. Invitation acceptance, decline, and membership updates are synchronized across all participating servers.</p>
<p>If the inviting server doesn't set a join rule for the room, Rocket.Chat treats the room as invite-only.</p>
<p>From Rocket.Chat 9.1, users can also accept invitations to rooms and direct messages that other homeservers create on Matrix room version 12, then send and receive messages in them like in other federated rooms.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="476"><p><strong>Remote user profiles</strong></p></td>
<td data-colwidth="476"><p>Display names and avatars of federated (remote) users are automatically fetched and cached locally. This ensures remote participants are recognizable in conversations, with profile data refreshed as needed to stay up to date.</p></td>
</tr>
<tr class="even">
<td data-colwidth="476"><p><strong>Banned users</strong></p></td>
<td data-colwidth="476"><p>Manage access by banning users from federated rooms. Banned users are removed from the room, cannot interact or rejoin unless unbanned, and can be managed from the dedicated Banned Users list in the room menu.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="476"><p><strong>Read receipts</strong></p></td>
<td data-colwidth="476"><p>Federated rooms support cross-domain read receipts using Matrix <code>m.receipt</code>. This allows users to see when messages have been read by participants on remote servers.</p></td>
</tr>
<tr class="even">
<td data-colwidth="476"><p><strong>Room management</strong></p></td>
<td data-colwidth="476"><p>Update room details, such as name and topic, and synchronize changes across federated servers.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="476"><p><strong>Room role &amp; membership synchronization</strong></p></td>
<td data-colwidth="476"><p>Maintain consistent roles and membership across homeservers, including owners, moderators, and members.</p></td>
</tr>
<tr class="even">
<td data-colwidth="476"><p><strong>File sharing</strong></p></td>
<td data-colwidth="476"><p>Share files between federated users.</p></td>
</tr>
</tbody>
</table>

## Current limitations {#current-limitations}

The following table summarizes key Matrix federation limitations users and administrators should be aware of:

|                                       |                                             |                                                                                                                                                                                                                                                          |
|---------------------------------------|---------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Area                                  | Limitation                                  | Details                                                                                                                                                                                                                                                  |
| **End-to-End Encryption**             | Not supported                               | Encrypted rooms and messages cannot be exchanged between federated servers.                                                                                                                                                                              |
| **Public room discovery**             | Not supported                               | Searching or browsing public rooms hosted on other homeservers is unavailable.                                                                                                                                                                           |
| **Message history backfill**          | Partial/configurable support not available  | Remote users can access existing room history after joining, but administrators cannot yet control or restrict whether history is visible to newly joined users. History access is always enabled until configuration options are introduced.            |
| **Voice/video calls**                 | Not supported                               | Audio and video calling are disabled in federated rooms.                                                                                                                                                                                                 |
| **Auto-translation**                  | Local only                                  | Translated messages do not propagate to remote servers.                                                                                                                                                                                                  |
| **Discussions**                       | Not supported (will be restricted)          | While Discussions may currently appear to work in federated rooms, they are not supported by the Matrix protocol and will be disabled in future releases to prevent inconsistent or unreliable behavior.                                                 |
| **Legacy federation (synapse-based)** | Not supported                               | Rooms created under the old external-homeserver approach will not function with Federation.                                                                                                                                                              |
| **Matrix protocol version**           | Limited                                     | Rocket.Chat provides reliable compatibility with Matrix v1.1, with ongoing improvements to support future versions of the protocol.                                                                                                                      |
| **Username management**               | Username cannot be changed after federation | Once a user participates in federation, their username becomes part of their permanent Matrix ID (MXID). This restriction remains even if federation is later disabled. Changing the username would break identity consistency across federated servers. |

## Performance considerations {#performance-considerations}

Federation is still undergoing performance tuning. While core features are functional, certain scenarios may exhibit reduced performance under high load or unstable network conditions.

- **Large rooms:** Very large federated rooms may experience slower message history loading or temporary gaps in the timeline. Performance continues to improve as the system is continuously optimized.

- **Unstable or intermittent connectivity:** During periods of network instability, users may notice brief synchronization delays or minor message delivery inconsistencies. Enhanced resilience for intermittent connectivity is planned for future releases.

------------------------------------------------------------------------

## FAQs {#faqs}

### About Federation {#about-federation}

<details>
<summary>What does “Native Federation” mean, and how is it different from the previous federation model?</summary>

“Native Federation” means that federation is built directly into Rocket.Chat.

In earlier versions, federation relied on an external Matrix homeserver (such as Synapse) running separately from Rocket.Chat. This required additional services, separate configuration, and extra infrastructure.

With Native Federation:

- The Matrix homeserver runs inside Rocket.Chat and XMPP runs as a microservice

- No external Synapse server is required

- No additional database or standalone components are needed

In short, Native Federation simplifies deployment and reduces operational complexity compared to the previous federation model.

</details>

<details>
<summary>Are external users “copied” into my workspace?</summary>

No. Federation synchronizes identities and membership events between homeservers. Remote users remain hosted on their own servers.

</details>

<details>
<summary>Can I use Matrix federation and the native XMPP server at the same time?</summary>

Yes. You configure them separately in **Manage → Workspace → Settings → Federation.**

</details>

### Plans and licensing {#plans-and-licensing}

<details>
<summary>Is Federation included in all plans?</summary>

Federation is available on [Commercial](/docs/our-plans#commercial-plan), [Government](/docs/our-plans#government-plan), [Defense](/docs/our-plans#defense-plan) plans. It requires the Federation add-on to be enabled. The native XMPP server is available only on the [Defense](/docs/our-plans#defense-plan) plan.

</details>

<details>
<summary>What happens if my plan license expires or Federation is disabled?</summary>

If the license expires or Federation is disabled:

- Existing federated rooms become read-only.

- Users can view message history.

- New messages cannot be sent.

- Invitations cannot be created or accepted.

Once the license is restored or Federation is re-enabled, normal operation resumes automatically.

</details>

<details>
<summary>Do federated users count toward my license seats?</summary>

No. Only users created in your local workspace count toward your licensed seats.

</details>

### Features in federated rooms {#features-in-federated-rooms}

<details>
<summary>Are end-to-end encrypted rooms supported?</summary>

End-to-end encryption for federated communication is not supported.

Users may be allowed to join encrypted rooms hosted on other Matrix servers, but Rocket.Chat cannot decrypt or index encrypted content exchanged there.

</details>

<details>
<summary>Are read receipts supported in federated rooms?</summary>

Yes. Federated rooms support cross-domain read receipts, allowing you to see when users from other servers have read your messages. [Read receipts](/docs/read-receipts) must be enabled by an administrator.

</details>

### Rooms and roles {#rooms-and-roles}

<details>
<summary>Can I change roles in a federated room?</summary>

Yes. Owners can assign or remove room-level roles (Owner, Moderator, Member).

Global server roles (such as Admin) do not override federated room-level roles. For details, see [Federated Room Governance & Permissions](/docs/federated-room-governance-and-permissions).

</details>

<details>
<summary>What happens if the last Owner leaves a federated room?</summary>

The last remaining Owner cannot remove themselves or be removed until a new Owner is assigned.

</details>

<details>
<summary>Can a single federated room include multiple XMPP servers, such as Openfire and Prosody?</summary>

Yes. A federated room uses only one protocol, either Matrix or XMPP. An XMPP room can still include users from several XMPP servers and clients at the same time. For example, users on Openfire and Prosody can take part in the same XMPP room.

</details>

### Administration {#administration}

<details>
<summary>Can I block specific external domains from federating with my workspace?</summary>

Yes. Administrators can configure a **Domain Allow List** to restrict federation to specific domains. For details, see [Federation Configuration](/docs/federation-configuration).

</details>

<details>
<summary>Why can’t I change a user’s username after disabling federation?</summary>

Once a user participates in federation, their username becomes part of their permanent Matrix ID (MXID). This identifier is shared across federated servers and is embedded in message history and room state.

Disabling federation does not remove this association. Allowing username changes after federation could break identity consistency, message integrity, and synchronization with external servers.

As a result, usernames for federated users remain locked even after federation is turned off.

</details>

------------------------------------------------------------------------

## Learn more {#learn-more}

Explore the full set of Federation guides to configure, manage, and troubleshoot federated communication in Rocket.Chat:

- [**Configure Matrix Federation**](/docs/federation-configuration)**:** Learn how administrators enable and configure Matrix Federation, including prerequisites, security considerations, and federation-specific settings.

- [**Configure Native XMPP Server:**](/docs/xmpp) Learn how administrators deploy and configure the native XMPP server to federate with other XMPP servers.

- [**Create Federated Rooms:**](/docs/create-federated-rooms) Discover how to create federated direct messages and channels that include users from external Rocket.Chat or Matrix-compatible servers.

- [**Invite External Users to Your Rocket.Chat Server:**](/docs/invite-external-users-to-your-rocketchat-server) Understand how invitations work for federated users, including invitation states, acceptance or rejection flows, and how to revoke pending invitations.

- [**Federated Room Governance & Permissions:**](/docs/federated-room-governance-and-permissions) Learn how roles and permissions work in federated rooms, including the responsibilities of owners, moderators, and members across servers.
