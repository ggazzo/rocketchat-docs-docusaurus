---
title: "Troubleshoot Settings"
slug: /docs/troubleshoot-settings
sidebar_position: 6
custom_edit_url: null
---

# Troubleshoot Settings
The **Troubleshoot** settings let you turn off specific workspace processes, such as notifications or presence broadcasting, while you investigate a problem.

To access these settings, go to **Manage** → **Workspace** → **Settings** → **Troubleshoot**.

:::warning

We recommend these settings be altered only with the guidance of the Rocket.Chat Development or Support Teams. Do not make any changes without assistance or you may encounter disruptions in the workspace functionality.

:::

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="710"><p>Field</p></th>
<th data-colwidth="710"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="710"><p><strong>Disable notifications</strong></p></td>
<td data-colwidth="710"><p>Enabling this setting disables the notifications system completely. Sounds, desktop, mobile, and email notifications stop immediately.</p></td>
</tr>
<tr class="even">
<td data-colwidth="710"><p><strong>Presence broadcast disabled internally</strong></p></td>
<td data-colwidth="710"><p>This indicates whether the presence broadcast is disabled automatically. This can occur in workspaces with no <a href="/rocketchat-docs-docusaurus/docs/our-plans">premium</a> license and over 200 concurrent users. For details, see <a href="/rocketchat-docs-docusaurus/docs/user-presence-and-status">User Presence and Status</a>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="710"><p><strong>Disable presence broadcast</strong></p></td>
<td data-colwidth="710"><p>Enable this setting to prevent all instances from sending the users' status changes to their clients, keeping all users with their presence status from the first load.</p></td>
</tr>
<tr class="even">
<td data-colwidth="710"><p><strong>Disable instance broadcast</strong></p></td>
<td data-colwidth="710"><p>Enabling this option prevents the Rocket.Chat instances from sending events to the other instances. It may cause syncing problems and unexpected behavior.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="710"><p><strong>Disable sessions monitor</strong></p></td>
<td data-colwidth="710"><p>Enabling this setting stops the processing of user sessions, causing the statistics to stop working correctly.</p></td>
</tr>
<tr class="even">
<td data-colwidth="710"><p><strong>Disable livechat activity monitor</strong></p></td>
<td data-colwidth="710"><p>Enabling this setting stops the processing of Livechat contacts sessions, causing the statistics to stop working correctly.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="710"><p><strong>Disable data exporter processor</strong></p></td>
<td data-colwidth="710"><p>Enabling this setting stops the processing of all export requests from users, so they will not receive the link to download their data.</p></td>
</tr>
<tr class="even">
<td data-colwidth="710"><p><strong>Disable teams mention</strong></p></td>
<td data-colwidth="710"><p>Enabling this setting disables the teams mention feature, preventing users from mentioning a team by name in a message.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="710"><p><strong>Force browsers to clear networking cache based on version change</strong></p></td>
<td data-colwidth="710"><p>Enabling this setting allows browsers to clear the cache based on the provided version.</p>
<p>If the value provided is not empty and different from the previous one, the browsers will try to clear the cache. This setting should not be set for a long period of time since it affects the browser performance, clear it as soon as possible.</p></td>
</tr>
</tbody>
</table>

## Next steps {#next-steps}

To track configuration changes made in your workspace, see [Audit Workspace Security Logs](/docs/audit-workspace-security-logs).
