---
title: "Configure Workspace Logs"
description: "Learn how to configure workspace logs in Rocket Chat. Ensure secure tracking, auditing, and compliance."
slug: /docs/configure-workspace-logs
sidebar_position: 5
custom_edit_url: null
---

# Configure Workspace Logs
Logs provide detailed insight into workspace activity and help diagnose failures or errors. Workspace administrators can control which logs and metrics Rocket.Chat should release. This guide explains how to configure the available settings.

:::warning

Server logs access viewer was removed in Rocket.Chat 8.0

We recommend configuring an observability stack. For details on how to view your workspace logs and metrics, see [Monitor Workspace Logs and Metrics](/docs/access-workspace-logs).

:::

## Configure logs {#configure-logs}

To access this page, go to **Manage** → **Workspace** → **Settings** → **Logs**. Modify the following settings:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="735"><p>Field</p></th>
<th data-colwidth="735"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="735"><p><strong>Log level</strong></p></td>
<td data-colwidth="735"><p>From the drop-down menu, select the level of logs to receive. The options are:</p>
<ul>
<li><p><strong>0 - Errors only</strong>: Displays the errors only.</p></li>
<li><p><strong>1 - Errors and information</strong>: Displays various workspace activities and errors.</p></li>
<li><p><strong>2 - Errors, information and debug</strong>: Displays debugging details. Use this option for detailed log entries.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="735"><p><strong>Trace method calls</strong></p></td>
<td data-colwidth="735"><p>Enable this option to trace every method call.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="735"><p><strong>Trace method filter</strong></p></td>
<td data-colwidth="735"><p>Enter specific text to filter the traced method calls. The text here is evaluated as a regular expression (<code>new RegExp('text')</code>). Keep it empty to show a trace of every call.</p></td>
</tr>
<tr class="even">
<td data-colwidth="735"><p><strong>Trace subscription calls</strong></p></td>
<td data-colwidth="735"><p>Enable this option to trace every subscription call.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="735"><p><strong>Trace subscription filter</strong></p></td>
<td data-colwidth="735"><p>Enter specific text to filter the traced subscription calls. The text here is evaluated as a regular expression (<code>new RegExp('text')</code>). Keep it empty to show a trace of every call.</p></td>
</tr>
<tr class="even">
<td data-colwidth="735"><p><strong>Log exceptions to channel</strong></p></td>
<td data-colwidth="735"><p>Enter the name of an existing channel to receive all captured exceptions. Leave empty to ignore exceptions.</p></td>
</tr>
</tbody>
</table>

## Configure Prometheus {#configure-prometheus}

If you have set up a Prometheus server for monitoring purposes, you can integrate it with Rocket.Chat. On the workspace’s **Logs** page, update the following **Prometheus** settings:

|                           |                                                                                                  |
|---------------------------|--------------------------------------------------------------------------------------------------|
| Field                     | Description                                                                                      |
| **Enabled**               | Enable this option to activate Prometheus monitoring.                                            |
| **Port**                  | The port to listen to.                                                                           |
| **Reset interval (ms)**   | Enter the time (in milliseconds) when the connection should be reset.                            |
| **Collect NodeJS GC**     | Keep this option enabled always to activate NodeJS garbage collector. It’s useful for debugging. |
| **API: Track user agent** | Enable this option to track the API calls of user agent.                                         |

:::warning

If you enabled monitoring when [deploying your Rocket.Chat workspace](/docs/deployment-guide), the Prometheus settings were configured automatically. Do not modify them, as this may disrupt monitoring.

:::

To change the workspace troubleshooting settings, see [Troubleshoot Settings](/docs/troubleshoot-settings).

## Next steps {#next-steps}

To review the troubleshooting settings that Support may ask you to change, see [Troubleshoot Settings](/docs/troubleshoot-settings).
