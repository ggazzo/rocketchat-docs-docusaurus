---
title: "LDAP User Search"
description: "Configure LDAP user search in Rocket Chat. Enhance secure login, access management, and governance across deployments."
slug: /docs/ldap-user-search
sidebar_position: 2
custom_edit_url: null
---

# LDAP User Search
{{snippet.Premium}}

:::warning

From Rocket.Chat 9.0.0, LDAP is available on Starter workspaces and on all premium plans (Commercial, Government, and Defense). It is not available on Community workspaces. See [Our Plans](/docs/our-plans) for details.

:::

After configuring the LDAP connection, go to **Manage → Workspace → Settings → LDAP → User Search**. This section allows Rocket.Chat to locate users and groups in your directory that are permitted to log in.

## Find user after login {#find-user-after-login}

When enabled, Rocket.Chat performs an additional search for the user’s Distinguished Name (DN) after a successful bind. This confirms that the bind operation completed correctly.

This setting helps prevent logins with empty passwords when such behavior is permitted by the Active Directory configuration.

## Search Filter {#search-filter}

Configure how Rocket.Chat searches for users in your LDAP directory.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="1091">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="278"><p>Field</p></th>
<th data-colwidth="813"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="278"><p><strong>Base DN</strong></p></td>
<td data-colwidth="813"><p>The fully qualified Distinguished Name (DN) of the LDAP subtree to search for users and groups.</p>
<p><strong>Example:</strong></p>
<pre data-language="ini"><code>ou=Users+ou=Projects,dc=Example,dc=com</code></pre>
<p>You can add multiple groups, but each must be defined within the same domain base as the users that belong to it. We recommend specifying the top level of your LDAP directory tree as the domain base and then using a filter to control access.</p>
<p>If you specify restricted user groups, only users in those groups will be able to log in.</p></td>
</tr>
<tr class="even">
<td data-colwidth="278"><p><strong>Filter</strong></p></td>
<td data-colwidth="813"><p>Defines which users are allowed to log in. If no filter is specified, all users within the defined domain base can sign in.</p>
<p><strong>Active Directory example:</strong></p>
<pre data-language="ini"><code>memberOf=cn=ROCKET_CHAT,ou=General Groups</code></pre>
<p><strong>OpenLDAP example (extensible match):</strong></p>
<pre data-language="ini"><code>ou:dn:=ROCKET_CHAT</code></pre></td>
</tr>
<tr class="odd">
<td data-colwidth="278"><p><strong>Scope</strong></p></td>
<td data-colwidth="813"><p>Specifies the portion of the subtree to search.</p>
<p>Valid LDAP scope values:</p>
<ul>
<li><p><code>base</code> – Search only the Base DN entry.</p></li>
<li><p><code>one</code> – Search one level below the Base DN.</p></li>
<li><p><code>sub</code> – Search the entire subtree under the Base DN (most common).</p></li>
</ul>
<p><strong>Default:</strong> <code>sub</code></p></td>
</tr>
<tr class="even">
<td data-colwidth="278"><p><strong>Search Field</strong></p></td>
<td data-colwidth="813"><p>The LDAP attribute used to identify the user during authentication.</p>
<p>Common options include:</p>
<ul>
<li><p><code data-inline="">sAMAccountName</code> (most Active Directory installations)</p></li>
<li><p><code data-inline="">uid</code> (OpenLDAP)</p></li>
<li><p><code data-inline="">mail</code> (email-based login)</p></li>
</ul>
<p>You can use multiple values separated by commas to allow users to log in using different identifiers (for example, username or email).</p></td>
</tr>
<tr class="odd">
<td data-colwidth="278"><p><strong>Search Page Size</strong></p></td>
<td data-colwidth="813"><p>The maximum number of entries returned per page.</p>
<p><strong>Example:</strong> <code data-inline="">250</code>.</p>
<p>Increasing this value may improve performance in large directories but can increase memory usage.</p></td>
</tr>
<tr class="even">
<td data-colwidth="278"><p><strong>Search Size Limit</strong></p></td>
<td data-colwidth="813"><p>The maximum total number of entries to return.</p>
<p><strong>Example</strong>: <code data-inline="">1000</code>.</p>
<p>This value must be greater than <strong>Search Page Size</strong>.</p></td>
</tr>
</tbody>
</table>

## Group Filter {#group-filter}

Use group filters to restrict user access based on groups defined in your LDAP directory. This is especially useful for OpenLDAP servers that do not support the `memberOf` filter.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="1190">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="395"><p>Field</p></th>
<th data-colwidth="795"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="395"><p><strong>Enable LDAP User Group Filter</strong></p></td>
<td data-colwidth="795"><p>Turn on to limit access to users in specific LDAP groups.</p></td>
</tr>
<tr class="even">
<td data-colwidth="395"><p><strong>Group ObjectClass</strong></p></td>
<td data-colwidth="795"><p>Specifies the LDAP <code>objectClass</code> used to identify group entries.</p>
<p>Common values (depending on directory implementation):</p>
<ul>
<li><p><code>groupOfUniqueNames</code> (OpenLDAP default)</p></li>
<li><p><code>groupOfNames</code></p></li>
<li><p><code>posixGroup</code></p></li>
<li><p><code>group</code> (Active Directory)</p></li>
</ul>
<p>The correct value depends on your LDAP schema.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="395"><p><strong>Group ID Attribute</strong></p></td>
<td data-colwidth="795"><p>The LDAP attribute used as the group identifier.</p>
<p>Common values:</p>
<ul>
<li><p><code>cn</code> (most common)</p></li>
<li><p><code>gid</code></p></li>
<li><p><code>name</code></p></li>
</ul>
<p>This must match how groups are defined in your directory.</p></td>
</tr>
<tr class="even">
<td data-colwidth="395"><p><strong>Group Member Attribute</strong></p></td>
<td data-colwidth="795"><p>Specifies the LDAP attribute that defines group membership.</p>
<p>Common values:</p>
<ul>
<li><p><code>member</code></p></li>
<li><p><code>uniqueMember</code></p></li>
<li><p><code>memberUid</code></p></li>
</ul>
<p>The correct value depends on how membership is stored in your LDAP server.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="395"><p><strong>Group Member Format</strong></p></td>
<td data-colwidth="795"><p>Defines the format used to match group members.</p>
<p><strong>Example:</strong></p>
<pre data-language="ini"><code>uid=#{username},ou=users,o=Company,c=com</code></pre>
<p>The placeholder <code>#{username}</code> is dynamically replaced with the authenticating user’s identifier.</p>
<p>The format must match how user DNs are stored within group membership entries in your directory.</p></td>
</tr>
<tr class="even">
<td data-colwidth="395"><p><strong>Group Name</strong></p></td>
<td data-colwidth="795"><p>The specific LDAP group that users must belong to in order to access Rocket.Chat.</p></td>
</tr>
</tbody>
</table>

After configuring these fields, click **Save changes**, then run **Test LDAP Search** to validate your group filter setup.
