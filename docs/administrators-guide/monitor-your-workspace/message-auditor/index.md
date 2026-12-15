---
title: "Message Auditor"
description: "Learn how to use the message auditor in Rocket Chat. Ensure secure communications, compliance, and governance."
slug: /docs/message-auditor
custom_edit_url: null
---

# Message Auditor
{{snippet.Premium}}

Rocket.Chat's **Message Auditor** feature allows authorized users to audit messages and read conversations across a workspace. This can help organizations monitor internal communication and ensure appropriate behavior, especially in customer-facing scenarios.

To access the **Audit messages** panel, users need the `Can audit` [permission](/docs/permissions). Assign the `auditor` [role](/docs/roles-in-rocketchat) or add the permission to another role. For instructions, see [Assign auditing permissions](#assign-auditing-permissions).

## What can an auditor do? {#what-can-an-auditor-do}

Auditors have the ability to:

- Review messages in private rooms.

- Review messages by specific users.

- Review direct messages between users.

- Inspect [omnichannel](https://docs.rocket.chat/docs/omnichannel) conversations (for example, customer support).

- Check audit history using the [Message Audit Logs](/docs/audit-logs).

:::note

Encrypted content cannot be searched or audited. For details, see [Audit Edits, Deletions, and Encrypted Communications](/docs/audit-edits-deletions-and-encrypted-communications).

:::

## Access the Audit messages panel {#access-the-audit-messages-panel}

To access the panel:

1.  Go to **Manage** → **Audit** → **Messages**.

2.  Use the available tabs:

    - **Rooms**: Search messages by channel.

    - **Users**: Search messages by user.

    - **Direct messages**: Review private conversations.

    - **Omnichannel**: View [customer-agent interactions](https://docs.rocket.chat/docs/omnichannel-users#omnichannel-agents).

:::note

If you cannot access the panel, contact your workspace administrator to [assign message auditing permissions](#assign-auditing-permissions) to your account.

:::

## Search and review messages {#search-and-review-messages}

On each tab, you can filter messages by keyword and date. For the date, set a start and end date or click the **⋮** (three-dots icon) to select a preset range: *Today*, *Yesterday*, *This week*, *Previous week*, *This month*, or *Previous month*.

### Search by room {#search-by-room}

To search for a specific message in a channel or room:

- Enter a keyword or phrase in the **Message** field. Leave it empty to retrieve all messages.

- Set the **start** and **end** dates to narrow results to a specific time period, or select a preset range.

- Select the channel or room from the **Channel name** drop-down menu.

- Click **Apply** to display the filtered messages.

- (Optional) Click **Export PDF** to download the results.

### Search by users or direct messages {#search-by-users-or-direct-messages}

To search for messages sent by specific users:

- Enter keywords or phrase in the **Message** field. Leave it empty to retrieve all messages.

- Set the **start** and **end** dates to narrow results to a specific time period, or select a preset range.

- In the **Users** field, type and select one or more users from the list. On the **Direct messages** tab, select at least two users.

- Click **Apply** to display messages from the selected users that match the search criteria.

- (Optional) Click **Export PDF** to download the results.

### Search by Omnichannel {#search-by-omnichannel}

Use the **Omnichannel** tab to search for conversations between agents and visitors:

- Enter keywords or phrases in the **Message** field. Leave it empty to retrieve all messages.

- Set the **start** and **end** dates to narrow results to a specific time period, or select a preset range.

- In the **Visitor** field, enter the name of the contact or visitor.

- In the **Agent** field, enter the name of the agent who handled the conversation.

- Click **Apply** to view the matching Omnichannel conversations.

- (Optional) Click **Export PDF** to download the results.

## Assign auditing permissions {#assign-auditing-permissions}

To give a user access to the **Audit messages** panel, assign the `auditor` role:

1.  Go to **Manage** → **Workspace** → **Users**.

2.  Select the user you want to edit and click **Edit** on the side panel that opens.

3.  Scroll down to find the **Roles** setting for the user.

4.  Select the `auditor` role from the drop-down menu.

5.  Click **Save user**.

Alternatively, as a workspace administrator, you can add the **Can audit** permission to another role:

1.  Go to **Manage** → **Workspace** → **Permissions**.

2.  Under the role you want to grant access to, enable the **Can audit** permission checkbox.

Once assigned, users with this role or permission can view and use the **Audit messages** panel.

------------------------------------------------------------------------

## FAQs {#faqs}

<details>
<summary>Can my workspace administrator view messages in channels they are not a member of?</summary>

It depends on the type of conversation:

- **Public channels:** Visible to all users, including administrators.

- **Private channels and direct messages:** Only visible to members.

Admins can access private messages only if they have the `auditor` role or the **Can audit** permission. See [Assign auditing permissions](#assign-auditing-permissions).

Users with this access can:

- Access messages (public and private) through the audit panel.

- Have their activity recorded in [**Audit Logs**](/docs/audit-logs).

:::warning

To prevent message access by auditors, use [**end-to-end encryption (E2EE)**](/docs/end-to-end-encryption-user-guide).

:::

</details>

------------------------------------------------------------------------

## Next steps {#next-steps}

To check who ran audits and when, see [Audit Logs](/docs/audit-logs).
