---
title: "Deployment Environment Variables"
slug: /docs/deployment-environment-variables
sidebar_position: 1
custom_edit_url: null
---

# Deployment Environment Variables
Deployment environment variables in Rocket.Chat provide a structured and reliable way to configure deployments, manage workspace settings, and provision admin users without relying on the UI. They define key settings that influence or control how your workspace is deployed and configured.

This documentation will cover the following key topics:

- [Mandatory](/docs/deployment-environment-variables#mandatory-environment-variables) and [optional](/docs/deployment-environment-variables#optional-environment-variables) deployment environment variables to customize your deployment instance

- [Manage or override workspace settings using environment variables](/docs/manage-settings-using-environmental-variables)

- [Provision an admin user during deployment](/docs/admin-account-creation)

------------------------------------------------------------------------

## How to set up environment variables {#how-to-set-up-environment-variables}

Each recommended [deployment method](/docs/deploy-rocket-chat) discusses how to set up these environment variables in its respective documentation. To set deployment enviroment variable, choose your deployment method below and follow the corresponding guide:

1.  **Docker**: Refer to [Set Rocket.Chat deployment enviroment variable on Docker](/docs/deploy-with-docker-docker-compose#set-rocketchat-deployment-environment-variable-on-docker).

2.  **Kubernetes**: Visit the [Set Rocket.Chat deployment enviroment variable on Kubernetes](/docs/deploy-with-kubernetes#set-rocketchat-deployment-environment-variable-on-kubernetes) guide.

3.  **Podman**: Go to [Set Rocket.Chat deployment enviroment variable on Podman](/docs/deploy-with-podman#set-rocketchat-deployment-environment-variable-on-podman).

------------------------------------------------------------------------

## Mandatory environment variables {#mandatory-environment-variables}

Most mandatory environment variables are included by default in your deployment, so verify this before making further changes.

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="966">
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="249"><p>Name</p></th>
<th data-colwidth="400"><p>Description</p></th>
<th data-colwidth="317"><p>Comment</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="249"><p><code>RELEASE</code></p></td>
<td data-colwidth="400"><p>Set the variable to your preferred Rocket.Chat release version. For example: <code>7.4.0</code></p></td>
<td data-colwidth="317"><p>See our <a href="https://github.com/RocketChat/Rocket.Chat/releases">releases page</a> and available <a href="https://hub.docker.com/r/rocketchat/rocket.chat.preview">docker images</a>. Keeping the default release as <code>latest</code> is not recommended.</p></td>
</tr>
<tr class="even">
<td data-colwidth="249"><p><code>ROOT_URL</code></p></td>
<td data-colwidth="400"><p>The URL where your Rocket.Chat instance will be hosted on. In other words the URL you will enter on your browser to access Rocket.Chat.</p></td>
<td data-colwidth="317"><p>Format is <code>[protocol]://[domain or ip][: optional port]/[optional path]</code></p></td>
</tr>
<tr class="odd">
<td data-colwidth="249"><p><code>PORT</code></p></td>
<td data-colwidth="400"><p>Port your Rocket.Chat instance will bind to.</p></td>
<td data-colwidth="317"><p>If served under a FQDN (which is recommended) this doesn't matter much, as long as the configured one is not in reserved range and doesn't collide with any other services.</p></td>
</tr>
<tr class="even">
<td data-colwidth="249"><p><code>MONGO_URL</code></p></td>
<td data-colwidth="400"><p>MongoDB connection string.</p></td>
<td data-colwidth="317"><p>Read MongoDB's <a href="https://www.mongodb.com/docs/manual/reference/connection-string/">official documentation</a> for more details. Usage also depends on your deployment method of choice.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="249"><p><code>MONGO_OPLOG_URL</code></p>
<p><img src="/rocketchat-docs-docusaurus/img/d360/Deprecated%281%29.svg" /></p></td>
<td data-colwidth="400"><p>MongoDB connection string to the <code>local</code> database.</p></td>
<td data-colwidth="317"><p>It was previously used to connect to MongoDB’s local database for reading the oplog, which allowed Rocket.Chat to detect database changes across instances.</p>
<p>This variable has been deprecated and removed in version <code>8.0.0</code>. Rocket.Chat now handles the event stream internally using <a href="https://www.mongodb.com/docs/manual/changeStreams/">MongoDB change streams</a>.</p></td>
</tr>
</tbody>
</table>

## Optional environment variables {#optional-environment-variables}

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="317"><p>Name</p></th>
<th data-colwidth="317"><p>Description</p></th>
<th data-colwidth="317"><p>Comment</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="317"><p><code>ROCKETCHAT_LICENSE</code></p></td>
<td data-colwidth="317"><p>The Rocket.Chat license key provided by the <a href="https://www.rocket.chat/sales-contact">Sales</a> or <a href="/rocketchat-docs-docusaurus/docs/support-center">Support</a> team.</p></td>
<td data-colwidth="317"><p>Starting in Rocket.Chat 8.7, Rocket.Chat validates <code>ROCKETCHAT_LICENSE</code> at startup and applies it if it’s the newest valid license. If multiple licenses are available, the server selects the newest valid license.</p>
<p>@@ADM_OPEN warning@@</p>
<p>Using the <a href="/rocketchat-docs-docusaurus/docs/subscription">Subscriptions menu</a> is the recommended way to manage license keys.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="even">
<td data-colwidth="317"><p><code>BIND_IP</code></p></td>
<td data-colwidth="317"><p>The IP that the node (or main Rocket.Chat) process will bind to.</p></td>
<td data-colwidth="317"><p>If intended to be accessed under a domain, which is recommended, users should set this to the loopback address (i.e. <code>127.0.0.1</code>) or any <strong>private</strong> IP in the host that's accessible via a reverse proxy or load balancer. This will ensure the instance isn't accessible via any IP that isn't intended.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="317"><p><code>ADMIN_USERNAME</code></p></td>
<td data-colwidth="317"><p>Admin user's username.</p></td>
<td data-colwidth="317"><p>Admin user can be created automatically on deployment. Set this to your admin user's desired username. <strong>Mandatory</strong> if any of the other <strong>ADMIN_*</strong> variables are passed for a successful account creation.</p></td>
</tr>
<tr class="even">
<td data-colwidth="317"><p><code>ADMIN_NAME</code></p></td>
<td data-colwidth="317"><p>Admin user's name.</p></td>
<td data-colwidth="317"><p><strong>Mandatory</strong> if any of the other <strong>ADMIN_*</strong> variables are passed for a successful account creation.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="317"><p><code>ADMIN_PASS</code></p></td>
<td data-colwidth="317"><p>Admin user's password (in plaintext).</p></td>
<td data-colwidth="317"><p><strong>Mandatory</strong> if any of the other <strong>ADMIN_*</strong> variables are passed for a successful account creation.</p></td>
</tr>
<tr class="even">
<td data-colwidth="317"><p><code>ADMIN_EMAIL</code></p></td>
<td data-colwidth="317"><p>Admin user's email address.</p></td>
<td data-colwidth="317"><p><strong>Mandatory</strong> if any of the other <strong>ADMIN_*</strong> variables are passed for a successful account creation.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="317"><p><code>HTTP_FORWARDED_COUNT</code></p></td>
<td data-colwidth="317"><p>The number of proxies in front of Rocket.Chat. Rocket.Chat uses it to read the user's IP address from the <code>X-Forwarded-For</code> header.</p></td>
<td data-colwidth="317"><p>If not configured, it defaults to 1 as Rocket.Chat assumes there’s always a proxy in front of it. Count every proxy, load balancer, and CDN between your users and the workspace. All users must pass through the same number of proxies. If the value is higher than the number of proxies, logins fail. This variable should be properly configured to avoid security and performance issues regarding rate limiting and other controls.</p></td>
</tr>
<tr class="even">
<td data-colwidth="317"><p><code>INSTANCE_IP</code></p></td>
<td data-colwidth="317"><p>The Rocket.Chat IP address accessible by other Rocket.Chat servers when <a href="/rocketchat-docs-docusaurus/docs/running-multiple-instances">scaling multiple instances</a>.</p></td>
<td data-colwidth="317"><p>It enables instances to communicate directly with each other. This direct communication is essential for transmitting ephemeral events, such as user typing indicators, between instances.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="317"><p><code>MOLECULER_ENCRYPTION_SECRET</code></p></td>
<td data-colwidth="317"><p>A shared secret that encrypts the traffic between Rocket.Chat instances when <a href="/rocketchat-docs-docusaurus/docs/running-multiple-instances#encrypt-interinstance-communication">scaling multiple instances</a>. It applies to instances communicating over the default TCP or NATS.</p></td>
<td data-colwidth="317"><p>Available from Rocket.Chat 9.1, set the same value on every instance. If the variable is unset or empty, Rocket.Chat doesn't encrypt this traffic.</p>
<p>Rocket.Chat ignores this variable in microservices deployments.</p></td>
</tr>
<tr class="even">
<td data-colwidth="317"><p><code>APPS_ENGINE_RUNTIME_TIMEOUT</code></p></td>
<td data-colwidth="317"><p>Modify the amount of time (in milliseconds) it takes for an app to respond to a call. By default, the timeout is 30 seconds.</p></td>
<td data-colwidth="317"><p>You can use this variable to set longer timeouts if you have apps with larger operations.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="317"><p><code>CREATE_TOKENS_FOR_USERS_SECRET</code></p></td>
<td data-colwidth="317"><p>Authorize requests made to the <a href="https://docs.rocket.chat/v1-api/apidocs/create-users-token">Create Users Token endpoint</a>.</p></td>
<td data-colwidth="317"><p>Starting with version 8.0, workspace administrators must configure the shared secret variable to secure the <a href="https://docs.rocket.chat/v1-api/apidocs/create-users-token">Create Users Token endpoint</a>. Once configured, this secret must be included in every request to the endpoint to ensure only authorized users can generate tokens.</p></td>
</tr>
<tr class="even">
<td data-colwidth="317"><p><code>USE_ROOM_SEARCH_INDEX</code></p></td>
<td data-colwidth="317"><p>Set to <code>true</code> to create the messages text index with the room identifier (rid) as a leading key. This scopes text search indexes by room and reduces the amount of index scanned for in-room searches on large workspaces.</p></td>
<td data-colwidth="317"><p>Available from Rocket.Chat 8.5, it’s intended for workspaces where users only search within rooms and do not rely on global cross-room search. Changing this value recreates the messages text index on the next startup, which can take time on large databases. The default value is <code>false</code>.</p>
<p>@@ADM_OPEN warning@@</p>
<p>Do not set this to <code>true</code> if you use global search. It is not supported in that setup and will break search, causing errors and preventing search results from working correctly in the workspace</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="odd">
<td data-colwidth="317"><p><code>MESSAGE_MAX_PARSE_LENGTH</code></p></td>
<td data-colwidth="317"><p>Maximum message length that Rocket.Chat processes for server-side markdown parsing. Messages longer than this value are still sent normally, but markdown processing is skipped to reduce CPU usage. Set to 0 or a negative number to disable the limit.</p></td>
<td data-colwidth="317"><p>Available from Rocket.Chat 8.5, it’s recommended for workspaces where very large messages increase CPU usage during markdown parsing.</p>
<p>@@ADM_OPEN warning@@</p>
<p>From Rocket.Chat 9.0.0, the default value is <code>10000</code> (previously <code>0</code>, no limit). Messages longer than this render as plain text. Workspaces using the default <strong>Message_MaxAllowedSize</strong> (<code>5000</code>) are not affected. To parse messages of any length, set it to <code>0</code>.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="even">
<td data-colwidth="317"><p><code>APPS_ENGINE_RUNTIME_BACKEND</code></p></td>
<td data-colwidth="317"><p>Selects the runtime backend that Apps Engine uses to run installed apps. The behavior depends on your Rocket.Chat version:</p>
<ul>
<li><p>8.6.x and earlier: Apps run on Deno only. This variable isn't available.</p></li>
<li><p>8.7.x: Apps run on Deno by default. Set this variable to <code>node</code> to use the Node.js runtime.</p></li>
<li><p>8.8.x: Apps run on Node.js by default. Set this variable to <code>deno</code> to use the Deno runtime.</p></li>
<li><p>8.9.0 and later: Apps run on Node.js. This variable is ignored, and setting it to <code>deno</code> has no effect.</p></li>
</ul></td>
<td data-colwidth="317"><p>Both runtimes use the same core execution engine, so apps behave the same regardless of which runtime you use.</p></td>
</tr>
</tbody>
</table>

After configuring the mandatory and optional deployment environment variables, see how to [manage your workspace settings with environment variables](/docs/manage-settings-using-environmental-variables) in the next topic.
