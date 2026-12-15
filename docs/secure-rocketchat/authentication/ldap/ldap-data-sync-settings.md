---
title: "LDAP Data Sync Settings"
description: "Learn how to set LDAP data sync in Rocket Chat. Ensure secure communications, identity accuracy, and compliance across your workspace."
slug: /docs/ldap-data-sync-settings
sidebar_position: 3
custom_edit_url: null
---

# LDAP Data Sync Settings
{{snippet.Premium}}

:::warning

From Rocket.Chat 9.0.0, LDAP is available on Starter workspaces and on all premium plans (Commercial, Government, and Defense). It is not available on Community workspaces. See [Our Plans](/docs/our-plans) for details.

:::

Once you have configured LDAP User Search, the next step is setting up **Data Sync** to keep your Rocket.Chat users aligned with your LDAP directory. These settings control how user data is imported, updated, and mapped.

## Data Sync Options {#data-sync-options}

This setting controls how LDAP users are identified, merged, updated, and assigned default values during synchronization with Rocket.Chat.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="605"><p>Field</p></th>
<th data-colwidth="605"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="605"><p><strong>Unique Identifier Field</strong></p></td>
<td data-colwidth="605"><p>The attribute(s) that link an LDAP user with a Rocket.Chat user. You can provide multiple values, separated by commas, to ensure the correct match.</p>
<p>Default:</p>
<ul>
<li><p><code data-inline="">objectGUID</code></p></li>
<li><p><code data-inline="">ibm-entryUUID</code></p></li>
<li><p><code data-inline="">GUID</code></p></li>
<li><p><code data-inline="">dominoUNID</code></p></li>
<li><p><code data-inline="">nsuniqueId</code></p></li>
<li><p><code data-inline="">uidNumber</code></p></li>
<li><p><code data-inline="">uid</code></p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="605"><p><strong>Merge Existing Users</strong></p></td>
<td data-colwidth="605"><p>If enabled, when an LDAP user isn't linked to a Rocket.Chat account yet, Rocket.Chat links them to an existing account with the same email address or, if there's none, the same username, instead of creating a duplicate account. Only accounts that aren't already linked to LDAP are matched this way. Accounts that are already linked are always matched by the <strong>Unique Identifier Field</strong>, so changing a user's email or username in LDAP doesn't link them to a different account.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="605"><p><strong>Update User Data on Login</strong></p></td>
<td data-colwidth="605"><p>Automatically updates user data from LDAP every time the user logs in.</p></td>
</tr>
<tr class="even">
<td data-colwidth="605"><p><strong>Update User Data on Login with OAuth services</strong></p></td>
<td data-colwidth="605"><p>Allows user data updates when logging in via OAuth.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="605"><p><strong>Default Domain</strong></p></td>
<td data-colwidth="605"><p>Defines a domain that is appended to usernames when an LDAP record does not provide an email. This ensures every user gets a unique email in Rocket.Chat.</p>
<p><strong>Examples:</strong></p>
<ul>
<li><p><code data-inline="">username@rocket.chat</code></p></li>
<li><p><code data-inline="">unique_id@rocket.chat</code></p></li>
</ul></td>
</tr>
</tbody>
</table>

## Avatar {#avatar}

This setting defines how user profile pictures are synchronized from LDAP.

|                       |                                                                                                                        |
|-----------------------|------------------------------------------------------------------------------------------------------------------------|
| Field                 | Description                                                                                                            |
| **Sync User Avatar**  | Syncs profile pictures from LDAP.                                                                                      |
| **User Avatar Field** | The LDAP field used as the avatar source. Leave empty to use `thumbnailPhoto` by default, falling back to `jpegPhoto`. |

## Mapping {#mapping}

This setting specifies how LDAP attributes are mapped to Rocket.Chat user fields.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="605"><p>Field</p></th>
<th data-colwidth="605"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="605"><p><strong>Username Field</strong></p></td>
<td data-colwidth="605"><p>Defines the username for new users. By default, this is <code data-inline="">sAMAccountName</code>. You can also use template tags.</p>
<p><strong>Example:</strong></p>
<pre data-language="bash"><code>#{givenName}.#{sn}</code></pre></td>
</tr>
<tr class="even">
<td data-colwidth="605"><p><strong>Email Field</strong></p></td>
<td data-colwidth="605"><p>The LDAP attribute used for user email addresses.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="605"><p><strong>Name Field</strong></p></td>
<td data-colwidth="605"><p>The LDAP attribute used for the user's display name.</p></td>
</tr>
<tr class="even">
<td data-colwidth="605"><p><strong>Extension Field (optional)</strong></p></td>
<td data-colwidth="605"><p>The LDAP attribute used to assign user extensions for the <a href="/rocketchat-docs-docusaurus/docs/configure-voice-via-sip-integration">Rocket.Chat Voice via SIP integration</a>.</p></td>
</tr>
</tbody>
</table>

With these settings configured, Rocket.Chat keeps your user data consistent with LDAP while avoiding duplication issues and ensuring smooth authentication.
