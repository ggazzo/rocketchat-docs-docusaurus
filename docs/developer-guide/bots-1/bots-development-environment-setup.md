---
title: "Bots Development Environment Setup"
slug: /docs/bots-development-environment-setup
sidebar_position: 1
custom_edit_url: null
---

# Bots Development Environment Setup
{{snippet.Deprecated}}

:::warning

Bots integration has been deprecated. We recommend building with [Apps-Engine](/docs/rocketchat-apps-engine) instead.

:::

## Prerequisites {#prerequisites}

Developing bots on RocketChat requires you to get and customize our boilerplate code. To do that, you need to have the following on your machine.

- [Git](http://git-scm.com/book/en/v2/Getting-Started-Installing-Git)

- [Node.js](https://nodejs.org)

## Bot configuration {#bot-configuration}

Regardless of bot type, the Rocket.Chat SDK requires you to create a configuration with some variables for your environment. This configuration can be stored in a `.env` file, for local development, while in production, they would need to be set on server startup.

### Bot environmental variables {#bot-environmental-variables}

The following is a list of all the environmental variables you can use in your project.

:::warning

Variables marked with an asterisk (\*) are mandatory.

:::

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th><p>Environment variable</p></th>
<th><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<th data-colwidth="754"><p><code>ROCKETCHAT_URL</code> *</p></th>
<td data-colwidth="754"><p>URL of the Rocket.Chat instance to connect to. Can be specified as <code>host:port</code>, <code>http://host:port</code> or <code>https://host:port</code>.</p></td>
</tr>
<tr class="even">
<th data-colwidth="754"><p><code>ROCKETCHAT_USE_SSL</code></p></th>
<td data-colwidth="754"><p>Force bot to connect with SSL. If unset, it will try and detect from URL protocol.</p></td>
</tr>
<tr class="odd">
<th data-colwidth="754"><p><code>ROCKETCHAT_AUTH</code></p></th>
<td data-colwidth="754"><p>Authorization method for a bot. Default: <code>password</code>. Set to <code>ldap</code> to enable LDAP login for bot users.</p>
<p>@@ADM_OPEN warning@@</p>
<p>From Rocket.Chat 9.0.0, LDAP is available on Starter workspaces and on all premium plans (Commercial, Government, and Defense). It is not available on Community workspaces, so <code>ldap</code> doesn’t work there. See <a href="/rocketchat-docs-docusaurus/docs/our-plans">Our Plans</a> for details.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="even">
<th data-colwidth="754"><p><code>ROCKETCHAT_USER</code> *</p></th>
<td data-colwidth="754"><p>The bot's username (account name users will summon the bot with). Must be registered on your Rocket.Chat server and granted <code>bot</code> role.</p></td>
</tr>
<tr class="odd">
<th data-colwidth="754"><p><code>ROCKETCHAT_PASSWORD</code> *</p></th>
<td data-colwidth="754"><p>The bot user's password.</p></td>
</tr>
<tr class="even">
<th data-colwidth="754"><p><code>ROCKETCHAT_ROOM</code></p></th>
<td data-colwidth="754"><p>Stream callbacks receive messages from the listed channel name/s. Default: <code>GENERAL</code>. Accepts a comma-separated list. Allows the bot to listen and respond to messages <em>from all newly created private groups</em> where the bot's user has been added as a member. Should be empty if <code>LISTEN_ON_ALL_PUBLIC=true</code></p></td>
</tr>
<tr class="odd">
<th><p>Responding to channels and DMs</p></th>
<td></td>
</tr>
<tr class="even">
<th data-colwidth="754"><p><code>RESPOND_TO_LIVECHAT</code></p></th>
<td data-colwidth="754"><p>Stream callbacks receive messages from Livechat (true/false). Default: <code>false</code>.</p></td>
</tr>
<tr class="odd">
<th data-colwidth="754"><p><code>RESPOND_TO_DM</code></p></th>
<td data-colwidth="754"><p>Stream callbacks receive DMs with bot (true/false). Default: <code>false</code>.</p></td>
</tr>
<tr class="even">
<th data-colwidth="754"><p><code>RESPOND_TO_EDITED</code></p></th>
<td data-colwidth="754"><p>Stream callbacks receive edited messages (true/false). Default: <code>false</code>.</p></td>
</tr>
<tr class="odd">
<th><p>SDK development</p></th>
<td></td>
</tr>
<tr class="even">
<th data-colwidth="754"><p><code>ROOM_CACHE_SIZE</code></p></th>
<td data-colwidth="754"><p>Size of cache (LRU) for room (ID or name) lookups.</p></td>
</tr>
<tr class="odd">
<th data-colwidth="754"><p><code>ROOM_CACHE_MAX_AGE</code></p></th>
<td data-colwidth="754"><p>Max age of cache for room lookups.</p></td>
</tr>
<tr class="even">
<th data-colwidth="754"><p><code>DM_ROOM_CACHE_SIZE</code></p></th>
<td data-colwidth="754"><p>Size of cache for Direct Message room lookups.</p></td>
</tr>
<tr class="odd">
<th data-colwidth="754"><p><code>DM_ROOM_CACHE_MAX_AGE</code></p></th>
<td data-colwidth="754"><p>Max age of cache for DM lookups.</p></td>
</tr>
<tr class="even">
<th data-colwidth="754"><p><code>INTEGRATION_ID</code></p></th>
<td data-colwidth="754"><p>ID applied to message object to integration source. Default: <code>js.SDK</code></p></td>
</tr>
<tr class="odd">
<th data-colwidth="754"><p><code>ADMIN_USERNAME</code></p></th>
<td data-colwidth="754"><p>Admin user name for API calls used in SDK tests.</p></td>
</tr>
<tr class="even">
<th data-colwidth="754"><p><code>ADMIN_PASS</code></p></th>
<td data-colwidth="754"><p>Admin user password for API calls used in SDK tests.</p></td>
</tr>
<tr class="odd">
<th><p>Hubot specific</p></th>
<td></td>
</tr>
<tr class="even">
<th data-colwidth="754"><p><code>HUBOT_NAME</code></p></th>
<td data-colwidth="754"><p>Name of the bot. Hubot listeners can respond to this.</p></td>
</tr>
<tr class="odd">
<th data-colwidth="754"><p><code>HUBOT_ALIAS</code></p></th>
<td data-colwidth="754"><p>Another name to respond to. If unset, the adapter sets the <code>ROCKETCHAT_USER</code> as an alias, to ensure bots respond when addressed using their username.</p></td>
</tr>
<tr class="even">
<th data-colwidth="754"><p><code>EXTERNAL_SCRIPTS</code></p></th>
<td data-colwidth="754"><p>Hubot scripts to require as NPM modules. Used only in some Docker instances.</p></td>
</tr>
<tr class="odd">
<th data-colwidth="754"><p><code>HUBOT_LOG_LEVEL</code></p></th>
<td data-colwidth="754"><p><code>debug</code>, <code>info</code>, <code>warning</code> or <code>error</code>. Default: <code>info</code>.</p></td>
</tr>
</tbody>
</table>

### Common set of variables {#common-set-of-variables}

The common set for the majority of bots is to listen and respond to direct messages and all new public channels and private groups:

- `RESPOND_TO_DM=true`

- `ROCKETCHAT_ROOM=''`

> Note that you must add the bot's user as a member of a channel before the bot can respond.
