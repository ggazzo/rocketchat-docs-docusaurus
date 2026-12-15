---
title: "Known Issues"
description: "Review known issues in Rocket.Chat. Stay informed about secure communications fixes and workarounds."
slug: /docs/known-issues
sidebar_position: 4
custom_edit_url: null
---

# Known Issues
This document lists known issues identified across recent Rocket.Chat releases. These issues may affect select workspaces or deployment environments. Each item includes its current status, impact severity, affected versions, and known workarounds.

We are actively working to address these problems in upcoming patches or releases. This page will be updated as resolutions become available.

:::note

This table is continuously updated as new issues are discovered and addressed.

:::

<table data-bordercollapse="collapse" data-borderstyle="solid" width="2043">
<colgroup>
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="174"><p>Release</p></th>
<th data-colwidth="383"><p>Issue Summary</p></th>
<th data-colwidth="200"><p>Severity</p></th>
<th data-colwidth="237"><p>Status</p></th>
<th data-colwidth="146"><p>Introduced In</p></th>
<th data-colwidth="137"><p>Fixed In</p></th>
<th data-colwidth="383"><p>Workaround</p></th>
<th data-colwidth="383"><p>Detailed Technical Guidance</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="174"><p>7.4.0 to 7.9.0</p></td>
<td data-colwidth="383"><p>Updating a single custom field using the <code>users.update</code> endpoint in chat engine causes all other custom fields to be overwritten with blank values</p></td>
<td data-colwidth="200"><p>Major</p></td>
<td data-colwidth="237"><p>Resolved</p></td>
<td data-colwidth="146"><p>7.4.0</p></td>
<td data-colwidth="137"><p>7.4.5, 7.5.4, 7.6.5, 7.7.8, 7.8.4, 7.9.1</p></td>
<td data-colwidth="383"><p>To prevent unintended data loss when modifying custom fields via the <code>users.update</code> endpoint, always send the full <code>customFields</code> object in the request payload including all existing custom field values—not just the specific field you're trying to update.</p></td>
<td data-colwidth="383"><p>From version 7.4.0, when the <code>users.update</code> endpoint is called to modify a specific custom field for a user, the current implementation may not correctly merge the provided custom field data with the existing custom fields. Instead, it treats the provided payload as the complete set of custom fields for that user, overwriting any fields not explicitly included in the update request with blank values. This behavior affects Chat Engine solutions that rely on custom fields for user data.</p></td>
</tr>
<tr class="even">
<td data-colwidth="174"><p>7.7.0 &amp; 7.8.0</p></td>
<td data-colwidth="383"><p>Reactivity issues across multiple workspaces due to DB Watchers being disabled by default (PR #<a href="https://github.com/RocketChat/Rocket.Chat/pull/35981">35981</a>)</p></td>
<td data-colwidth="200"><p>Major</p></td>
<td data-colwidth="237"><p>Resolved</p></td>
<td data-colwidth="146"><p>7.7.0</p></td>
<td data-colwidth="137"><p>7.7.7 and 7.8.3</p></td>
<td data-colwidth="383"><p>To restore prior behavior, apply the following configuration across all deploys:</p>
<pre data-language="bash"><code>DISABLE_DB_WATCHERS=false</code></pre>
<p>@@ADM_OPEN note@@</p>
<p>You may also use <code>DISABLE_DB_WATCHERS=no</code> — both are accepted values.</p>
<p>@@ADM_CLOSE@@</p></td>
<td data-colwidth="383"><p>Starting in version 7.7.0, we deprecated database watchers by setting <code>DISABLE_DB_WATCHERS=true</code> as the default value. This has led to reactivity issues across some workspaces, especially those relying on oplog/change stream synchronization.</p>
<p>Technical Context:</p>
<ul>
<li><p>The environment variable <code>DISABLE_DB_WATCHERS</code> controls whether database watchers are active.</p></li>
<li><p>By default, this variable is now set to <code>true</code> from version 7.7.0 onward.</p></li>
<li><p>Reactivity issues may appear in messaging, updates, or workspace synchronization flows.</p></li>
</ul>
<p>@@ADM_OPEN note@@</p>
<p>Ensure this variable is applied to all running pods/containers/services in your deployment for consistency.</p>
<p>@@ADM_CLOSE@@</p>
<p>@@ADM_OPEN warning@@</p>
<p>This variable is deprecated in v7.7.0 and has been removed entirely in v8.0.0. Future reactivity handling will rely on an improved, scalable mechanism under development.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
</tbody>
</table>

If you're a premium customer experiencing any of the issues listed above, need assistance applying a workaround, or would like to report additional symptoms, reach out via our [Support Center](/docs/support-center). We appreciate your patience as we resolve these issues and work to improve the platform.
