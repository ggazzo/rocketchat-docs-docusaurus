---
title: "Audit Logs"
description: "Explore audit logs in Rocket Chat. Ensure secure communications, governance, and compliance visibility."
slug: /docs/audit-logs
sidebar_position: 1
custom_edit_url: null
---

# Audit Logs
{{snippet.Premium}}

The **Audit logs** page allows you to verify who runs audits and when a conversation was inspected. The user must have the `auditor-log` [role](/docs/roles-in-rocketchat) or the `Can audit log` [permission](/docs/permissions) to access **Audit logs**.

To view the audit logs:

1.  Go to **Manage** → **Audit** → **Logs**. By default, the page shows the audits made today.

2.  To see who audited messages within a specific time frame, select the start and end dates from the date picker. Click the **⋮** (three-dots icon) to select a preset range: *Today*, *Yesterday*, *This week*, *Previous week*, *This month*, or *Previous month*.

3.  To see the entire log history, clear the start and end date fields in the date picker. The full log history results are returned, from the oldest to the most recent audits.

The **Audit logs** page returns the following information:

- **User**: The name, username, and avatar of the auditors.

- **Looked for**: The search term entered for each audit.

- **When**: The date and time when each audit was made.

- **Results**: The number of search results returned by each audit.

- **Filters applied**: Filters that were applied for each audit, depending on the type of audit, such as the dates and the channels.

## Next steps {#next-steps}

To audit encrypted, edited, and deleted messages, see [Audit Edits, Deletions, and Encrypted Communications](/docs/audit-edits-deletions-and-encrypted-communications).
