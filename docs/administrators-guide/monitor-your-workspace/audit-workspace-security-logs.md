---
title: "Audit Workspace Security Logs"
description: "Learn how to audit workspace security logs in Rocket Chat. Ensure compliance, governance, and secure communications visibility."
slug: /docs/audit-workspace-security-logs
sidebar_position: 7
custom_edit_url: null
---

# Audit Workspace Security Logs
{{snippet.Premium}}

The **Security logs** feature allows administrators to track configuration changes across the workspace. This helps identify which users performed actions, when they occurred, and what values were modified.

:::note

The feature requires the `Can audit` [permission](/docs/permissions).

:::

Each log entry includes the following information:

- **Actor**: The user or system that made the change.

- **Timestamp**: The time of the change.

- **Setting**: The setting that was changed.

- **Changed from** and **Changed to**: The values before and after the change.

## View security logs {#view-security-logs}

To view the security logs:

1.  Go to **Manage** → **Audit** → **Security logs**. If no filters are applied, the most recent records are shown first.

2.  Use the **Date** fields to select a start and end date.

3.  Use the **Setting** drop-down to filter logs by a specific setting, or leave it on *All Settings*.

4.  Click **Apply filters** to update the results or **Clear filters** to reset them.

5.  At the bottom of the page, use the pagination controls to move through pages and select the number of records to display per page (25, 50, or 100).

6.  Click a log entry to open the **Setting change** dialog with the details of the change.

## Next steps {#next-steps}

To audit messages and conversations in your workspace, see [Message Auditor](/docs/message-auditor).
