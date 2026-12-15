---
title: "Audit Edits, Deletions, and Encrypted Communications"
description: "Audit edits, deletions, and encrypted chats in Rocket Chat. Ensure governance, compliance, and secure messaging."
slug: /docs/audit-edits-deletions-and-encrypted-communications
sidebar_position: 2
custom_edit_url: null
---

# Audit Edits, Deletions, and Encrypted Communications
{{snippet.Premium}}

To audit encrypted, edited, and deleted messages, you need to adjust some workspace settings. This article explains which settings to change.

## Access encrypted messages {#access-encrypted-messages}

The **Audit messages** panel returns all messages that match the search values defined in the mandatory fields for each option. However, the auditor cannot read the encrypted messages of other users. If you want to audit these messages, Rocket.Chat recommends that you disable message encryption.

To disable message encryption:

1.  Go to **Manage** → **Workspace** → **Settings** → **End-to-end encryption**.

2.  Turn off the **End-to-end encryption** setting.

3.  Click **Save changes**.

## Check message edits and deletions {#check-message-edits-and-deletions}

You can view the edit history of messages, including edited and deleted messages.

To do this, update the message history settings as follows:

1.  Go to **Manage** → **Workspace** → **Settings** → **Message**.

2.  Enable **Allow message editing** and **Keep per message editing history** to see a history of all messages and not only the last edit made.

3.  Disable **Allow message deleting**. Otherwise, messages show only the *deleted* status, and you cannot see the complete message history.

## Next steps {#next-steps}

To archive workspace conversations with an external compliance tool, see [Smarsh](/docs/smarsh).
