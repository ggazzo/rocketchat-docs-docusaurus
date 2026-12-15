---
title: "Rate Limiter Settings"
description: "Configure rate limiting in Rocket Chat. Protect against abuse, ensure zero-trust security, and maintain reliable mission-critical communications."
slug: /docs/rate-limiter
sidebar_position: 4
custom_edit_url: null
---

# Rate Limiter Settings
The **Rate limiter** settings control the rate of requests sent or received by your Rocket.Chat workspace. This setting can be used to prevent cyber attacks like DoS (Denial of Service) attacks and limit web scraping. To access it, go to **Manage** → **Workspace** → **Settings** → **Rate limiter**.

## Configure API rate limiter {#configure-api-rate-limiter}

Customize rate-limiting for [REST APIs](https://docs.rocket.chat/v1-api/apidocs/rocketchat-api#rocketchat-rest-api) according to your needs.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="739"><p>Field</p></th>
<th data-colwidth="739"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="739"><p><strong>Enable rate limiter</strong></p></td>
<td data-colwidth="739"><p>Enable API rate limiter.</p></td>
</tr>
<tr class="even">
<td data-colwidth="739"><p><strong>Enable rate limiter in development</strong></p></td>
<td data-colwidth="739"><p>Enable rate limiter for development to limit the number of calls to the endpoints in the development environment.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="739"><p><strong>Default number calls to the rate limiter</strong></p></td>
<td data-colwidth="739"><p>Set the number of default calls for each endpoint of the REST API that are allowed within the time range defined below.</p>
<p>For example, <code>10</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="739"><p><strong>Default time limit for the rate limiter (in ms)</strong></p></td>
<td data-colwidth="739"><p>Enter the time (in milliseconds) to limit the number of calls at each endpoint.</p>
<p>For example, <code>60000</code>. This means that 10 calls are allowed in 60,000 ms.</p></td>
</tr>
</tbody>
</table>

## Configure DDP rate limiter {#configure-ddp-rate-limiter}

Customize rate-limiting for [methods and subscriptions](https://docs.rocket.chat/v1-api/apidocs/realtimeapi) (uses [DDP from Meteor](https://docs.meteor.com/api/DDPRateLimiter.html)) to prevent a high load of WebSocket messages on your workspace. WebSocket is a communication protocol that allows for simultaneous data transmission in one channel.

:::note

From Rocket.Chat 9.1, every method call that a client makes over the WebSocket counts against these limits. Subscriptions are also rate-limited, but they don't count against the per-method limits. A call or subscription over a limit is rejected with a `too-many-requests` error that says how many seconds to wait before trying again.

:::

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="739"><p>Field</p></th>
<th data-colwidth="739"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="739"><p><strong>Limit by IP: enabled</strong></p></td>
<td data-colwidth="739"><p>Enable rate limiting by IP. If you enable this option, you can update the following settings:</p>
<ul>
<li><p><strong>Limit by IP: requests allowed</strong>: Set the number of requests allowed. For example, <code>120000</code>.</p></li>
<li><p><strong>Limit by IP: interval time</strong>: Enter the time interval to limit an IP (in milliseconds). For example, <code>60000</code>.</p></li>
</ul>
<p>This means that 120,000 requests from a single IP address are allowed within 60,000 ms.</p></td>
</tr>
<tr class="even">
<td data-colwidth="739"><p><strong>Limit by user: enabled</strong></p></td>
<td data-colwidth="739"><p>Enable DDP rate-limiting by users. If you enable this option, you can update the following settings:</p>
<ul>
<li><p><strong>Limit by user: requests allowed</strong>: Enter the number of requests allowed. For example, <code>1200</code>.</p></li>
<li><p><strong>Limit by user: interval time</strong>: Enter the time interval to limit a user (in milliseconds). For example, <code>60000</code>.</p></li>
</ul>
<p>This means that 1,200 requests from one user are allowed within 60,000 ms.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="739"><p><strong>Limit by connection: enabled</strong></p></td>
<td data-colwidth="739"><p>Enable limiting connection requests. The connected user is limited by the defined rate when using Meteor methods over the WebSocket (the DDP connection). If you enable this option, you can update the following settings:</p>
<ul>
<li><p><strong>Limit by connection: requests allowed</strong>: Enter the number of connection requests allowed. For example, <code>600</code>.</p></li>
<li><p><strong>Limit by connection: interval time</strong>: Enter the time interval to limit connections (in milliseconds). For example, <code>60000</code>.</p></li>
</ul>
<p>This means that the user can call Meteor methods by DDP 600 times every 60,000 ms.</p></td>
</tr>
<tr class="even">
<td data-colwidth="739"><p><strong>Limit by user per method: enabled</strong></p></td>
<td data-colwidth="739"><p>Enable limiting a user's request rate per method. If you enable this option, you can update the following settings:</p>
<ul>
<li><p><strong>Limit by user per method: requests allowed</strong>: Enter the number of requests allowed. For example, <code>20</code>.</p></li>
<li><p><strong>Limit by user per method: interval time</strong>: Enter the time interval to limit a user per method (in milliseconds). For example, <code>10000</code>.</p></li>
</ul>
<p>This means that 20 requests from one user for one method are allowed within 10,000 ms.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="739"><p><strong>Limit by connection per method: enabled</strong></p></td>
<td data-colwidth="739"><p>Enable connection limit per method. If you enable this option, you can update the following settings:</p>
<ul>
<li><p><strong>Limit by connection per method: requests allowed</strong>: Enter the number of requests allowed. For example, <code>10</code>.</p></li>
<li><p><strong>Limit by connection per method: interval time</strong>: Enter the time interval to limit connections per method (in milliseconds). For example, <code>10000</code>.</p></li>
</ul>
<p>This means that each connection can call one method 10 times within 10,000 ms.</p></td>
</tr>
</tbody>
</table>

## Set feature limiting {#set-feature-limiting}

Setting this up provides your server with full protection from email and username enumeration by brute-force attacks.

- **Default number calls to the rate limiter for registering a user**: Enter the number of default calls for user registering endpoints (REST and real-time APIs) that are allowed within the time range defined in the **API rate limiter** section.

:::note

For further details, refer to the [Rate limiting](https://docs.rocket.chat/v1-api/apidocs/rocketchat-api#rate-limiting) section in Rocket.Chat API.

:::
