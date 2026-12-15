---
title: "General Settings"
slug: /docs/general
custom_edit_url: null
---

# General Settings
The General settings control workspace-wide behavior, including the site URL and name, connection and security options, unread counters, CDN configuration, and more.

To access the general settings of your workspace, go to **Manage → Workspace → Settings → General**.

## General workspace settings {#configure-general-workspace-settings}

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th><p>Field</p></th>
<th><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="589"><p><strong>Show Setup Wizard</strong></p></td>
<td data-colwidth="589"><p><strong>Do not alter this setting.</strong> It is set automatically from <code>Pending</code> through <code>In Progress</code> to <code>Completed</code>, depending on whether your workspace's general setup procedure has been completed. Changing it manually can lock your workspace. For details, see <a href="https://github.com/RocketChat/Rocket.Chat/issues/13840">GitHub issue #13840</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Site URL</strong></p></td>
<td data-colwidth="589"><p>Enter the URL of the workspace. For example, <code>https://chat.domain.com/</code>.</p>
<p>Links that the workspace generates, such as links in emails, push notifications, and SAML requests, use the same scheme as this URL (<code>http://</code> or <code>https://</code>). To generate secure links, enter a URL that starts with <code>https://</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Site Name</strong></p></td>
<td data-colwidth="589"><p>Enter the name of the workspace. For example, <code>My Rocket.Chat Server</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Document Domain</strong></p></td>
<td data-colwidth="589"><p>Enter the document domain. For details, see the <a href="https://developer.mozilla.org/en-US/docs/Web/API/Document/domain">Document: domain</a> property.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Language</strong></p></td>
<td data-colwidth="589"><p>Select the default language for the workspace. This setting does not override a user's own language preference. Each user's own language preference is kept if this setting is changed. For the language preference priority in Rocket.Chat, see <a href="/rocketchat-docs-docusaurus/docs/manage-your-account-settings#localization">Manage Your Account Settings</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Allow Invalid Self-Signed Certs</strong></p></td>
<td data-colwidth="589"><p>Enable this setting to allow invalid and self-signed SSL certificates for link validation and previews.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Enable Content-Security-Policy</strong></p></td>
<td data-colwidth="589"><p>Do not disable this setting unless you have a custom build and are having problems due to inline scripts.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Extra CSP Domains</strong></p></td>
<td data-colwidth="589"><p>Enter extra domains to add to the Content-Security-Policy.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Restrict access inside any Iframe</strong></p></td>
<td data-colwidth="589"><p>Enable this setting to restrict loading Rocket.Chat inside any iframe.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Options to X-Frame-Options</strong></p></td>
<td data-colwidth="589"><p>Enter the value for the <code>X-Frame-Options</code> header. For the available options, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options">X-Frame-Options</a>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Enable Favorite Rooms</strong></p></td>
<td data-colwidth="589"><p>Enable this setting to allow users to mark a room as a favorite. For instructions, see <a href="/rocketchat-docs-docusaurus/docs/create-a-new-channel#mark-a-channel-as-favorite">Mark a channel as favorite</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>First Channel After Login</strong></p></td>
<td data-colwidth="589"><p>Enter the channel that users join by default after logging in. If this field is empty or contains an invalid name, users are directed to the workspace home page. For example, <code>#general</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Unread Count</strong></p></td>
<td data-colwidth="589"><p>Select the behavior of the unread counter:</p>
<ul>
<li><p><strong>All messages</strong>: All unread messages are counted, regardless of whether users are mentioned.</p></li>
<li><p><strong>User mentions only</strong>: Only mentions using <code>@yourUsername</code> are counted.</p></li>
<li><p><strong>Group mentions only</strong>: Only group mentions using <code>@all</code> or <code>@here</code> are counted.</p></li>
<li><p><strong>User and group mentions only</strong>: All mentions are counted, including <code>@all</code>, <code>@here</code>, and <code>@yourUsername</code>.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Unread Count for Direct Messages</strong></p></td>
<td data-colwidth="589"><p>Select the behavior of the unread counter for direct messages:</p>
<ul>
<li><p><strong>All messages</strong>: All unread messages are counted.</p></li>
<li><p><strong>Mentions only</strong>: Only mentions using <code>@yourUsername</code> are counted.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Unread Count for Omnichannel Chats</strong></p></td>
<td data-colwidth="589"><p>Select the behavior of the unread counter for Omnichannel chats:</p>
<ul>
<li><p><strong>All messages</strong>: All unread messages are counted.</p></li>
<li><p><strong>Mentions only</strong>: Only mentions using <code>@yourUsername</code> are counted.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>DeepLink_Url</strong></p></td>
<td data-colwidth="589"><p>Enter the deep link URL. The default value is <code>https://go.rocket.chat</code>. For details, see <a href="/rocketchat-docs-docusaurus/docs/deep-linking">Deep linking</a>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>CDN Prefix</strong></p></td>
<td data-colwidth="589"><p>To load your workspace assets from a CDN, enter your CDN prefix here. For details, see <a href="/rocketchat-docs-docusaurus/docs/cdn">CDN</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Use CDN Prefix for all assets</strong></p></td>
<td data-colwidth="589"><p>Enable this setting if all workspace assets are served from a CDN. When enabled, the <strong>CDN Prefix for JS/CSS</strong> field is disabled.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>CDN Prefix for JS/CSS</strong></p></td>
<td data-colwidth="589"><p>Enter the prefix for the CDN that loads the JS/CSS assets. This field is available only when <strong>Use CDN Prefix for all assets</strong> is disabled.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Force SSL</strong></p></td>
<td data-colwidth="589"><p>Enable this setting to force SSL on your workspace. We strongly discourage using this setting; redirect to HTTPS at the reverse proxy level instead. This option exists for deployments such as Heroku, which do not allow redirect configuration at the reverse proxy.</p>
<p>From Rocket.Chat 9.1.0, this setting no longer changes <code>http://</code> to <code>https://</code> in links that the workspace generates; those links use the scheme of the <strong>Site URL</strong>. If you relied on <strong>Force SSL</strong> for secure links, set a <strong>Site URL</strong> that starts with <code>https://</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Google Tag Manager Id</strong></p></td>
<td data-colwidth="589"><p>Enter your <a href="https://marketingplatform.google.com/about/tag-manager/">Google Tag Manager</a> ID to use Tag Manager with your workspace.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Bugsnag API Key</strong></p></td>
<td data-colwidth="589"><p>Enter your <a href="https://www.bugsnag.com/">Bugsnag</a> API key to integrate Bugsnag error reporting with your workspace.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Restart The Server</strong></p></td>
<td data-colwidth="589"><p>Click this button to restart the Rocket.Chat server. Some settings on this page take effect only after a restart.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Store Last Message</strong></p></td>
<td data-colwidth="589"><p>Enable this setting to store the last message sent in each room. The last message appears in the sidebar when <strong>Sidebar items view mode</strong> is set to <code>Extended</code> in the <strong>Accounts</strong> settings.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Robots.txt File Contents</strong></p></td>
<td data-colwidth="589"><p>Enter the contents of the <a href="https://developers.google.com/search/docs/crawling-indexing/robots/intro">robots.txt</a> file, which controls how search engine crawlers access your workspace.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Default Referrer Policy</strong></p></td>
<td data-colwidth="589"><p>Select the <code>referrer</code> header that is sent when requesting embedded media from other servers. The default value is <code>Same origin</code>. For details, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy">MDN</a>. A full page refresh is required for this setting to take effect.</p></td>
</tr>
</tbody>
</table>

Select **Restore defaults** to revert the settings in this section to their default values.

------------------------------------------------------------------------

## REST API {#rest-api-settings}

In the **General** settings, select the **REST API** tab to modify your workspace's [REST API](https://docs.rocket.chat/v1-api/apidocs/rocketchat-api) settings.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th><p>Field</p></th>
<th><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="589"><p><strong>Max Record Amount</strong></p></td>
<td data-colwidth="589"><p>Enter the maximum number of records the REST API returns when not set to unlimited. The default value is <code>100</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Default Count</strong></p></td>
<td data-colwidth="589"><p>Enter the default count for REST API results if the consumer did not provide one. The default value is <code>50</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Allow Getting Everything</strong></p></td>
<td data-colwidth="589"><p>This setting affects the <code>count</code> query parameter. For details, see <a href="https://docs.rocket.chat/v1-api/apidocs/query-parameters">Offset and Count Information</a>.</p>
<ul>
<li><p><strong>Enabled</strong>: Allows the use of <code>0</code> as the <code>count</code> parameter. Setting <code>count</code> to <code>0</code> returns <strong>all</strong> the data from that endpoint.</p></li>
<li><p><strong>Disabled</strong>: Setting <code>count</code> to <code>0</code> returns the <strong>Default Count</strong>.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Enable Direct Message History Endpoint</strong></p></td>
<td data-colwidth="589"><p>Enable this setting to activate the <code>/api/v1/im.messages.others</code> <a href="https://docs.rocket.chat/v1-api/apidocs/message-others">endpoint</a>, which allows viewing direct messages sent between other users that the caller is not part of.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Enable Shields</strong></p></td>
<td data-colwidth="589"><p>Enable this setting to allow the use of <a href="https://docs.rocket.chat/v1-api/apidocs/shield-svg">shields</a> via the API. Shields are available at <code>/api/v1/shield.svg</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Shield Types</strong></p></td>
<td data-colwidth="589"><p>Enter the types of shields to enable as a comma-separated list. Choose from <code>online</code>, <code>channel</code>, or <code>*</code> for all. The default value is <code>*</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>Require authentication for users shields</strong></p></td>
<td data-colwidth="589"><p>Enable this setting to require user authentication for shields.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Enable CORS</strong></p></td>
<td data-colwidth="589"><p>Enable <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">CORS</a> for the REST API. When enabled, the workspace accepts API calls only from the origins you specify. When disabled, the workspace accepts requests only from its own domain.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>CORS Origin</strong></p></td>
<td data-colwidth="589"><p>Enter the origins that are allowed to make requests to your workspace. Use <code>*</code> to accept requests from all origins. For multiple origins, use a comma-separated list. For example, <code>https://domain1.com, https://domain2.com, https://domain3.com</code>.</p>
<p>The default value is <code>*</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="589"><p><strong>Apply permission</strong> <code>view-outside-room</code> <strong>to api</strong> <code>users.list</code></p>
<p><img src="/rocketchat-docs-docusaurus/img/d360/Deprecated%20%282%29.svg" /></p></td>
<td data-colwidth="589"><p>Enable this setting to enforce the <code>view-outside-room</code> permission on the <code>users.list</code> API endpoint.</p>
<p>@@ADM_OPEN warning@@</p>
<p>This is a deprecated and temporary setting. It will be removed in a future major release, after which the permission is always enforced.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="odd">
<td data-colwidth="589"><p><strong>User Limit for Adding All Users to Channel</strong></p></td>
<td data-colwidth="589"><p>Enter the maximum number of users that can be added to a channel simultaneously. The default value is <code>500</code>.</p></td>
</tr>
</tbody>
</table>

Select **Restore defaults** to revert the settings in this section to their default values.

------------------------------------------------------------------------

## Translation {#translation-settings}

In the **General** settings, expand the **Translations** section.

- **Custom Translations**: Configure custom translations for your workspace. Enter a valid JSON object where each key is a language containing a dictionary of keys and translations. Select **Full Screen** to expand the editor. For example:

```
{
 "en": {
  "Channels": "Rooms"
 },
 "pt": {
  "Channels": "Salas"
 }
}
```

------------------------------------------------------------------------

## Time zone {#time-zone-settings}

In the **General** settings, expand the **Time zone** section.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th><p>Field</p></th>
<th><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td><p><strong>Default timezone for reporting</strong></p></td>
<td><p>Select the default timezone used when showing dashboards or sending emails. The options are as follows:</p>
<ul>
<li><p><strong>Server timezone</strong>: Uses the Rocket.Chat server timezone for all workspace users.</p></li>
<li><p><strong>Custom timezone</strong>: Uses a specific timezone that you select for all workspace users.</p></li>
<li><p><strong>User's current timezone</strong>: Uses each user's own timezone.</p></li>
</ul></td>
</tr>
<tr class="even">
<td><p><strong>Custom timezone</strong></p></td>
<td><p>If you select <strong>Custom timezone</strong> as the default timezone, select the timezone of your choice from the drop-down menu. If you select any other option, this setting is disabled.</p></td>
</tr>
</tbody>
</table>

------------------------------------------------------------------------

## Iframe integration {#iframe-integration-settings1}

In the **General** settings, expand the **Iframe Integration** section.

:::warning

- For details on configuring iframes, see [Iframe Integration](/docs/customize-and-embed-iframe-integration).

- To use the microphone, camera, and geolocation in an iframe, allow them in [the iframe features policy](https://developer.mozilla.org/en-US/docs/Web/API/FeaturePolicy). For example:

```
<iframe src="https://open.rocket.chat/" allow="geolocation; microphone; camera"></iframe>
```

:::

|                        |                                                                                                                                                                                                     |
|------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Field                  | Description                                                                                                                                                                                         |
| **Enable Send**        | Enable this setting to allow Rocket.Chat to send events to the parent window.                                                                                                                       |
| **Send Target Origin** | Enter the origin, with protocol prefix, that commands are sent to. For example, `https://localhost`. Use `*` to allow sending to any origin.                                                        |
| **Enable Receive**     | Enable this setting to allow a parent window to send commands to Rocket.Chat.                                                                                                                       |
| **Receive Origins**    | Enter the origins, with protocol prefix and separated by commas, that are allowed to send commands. For example, `https://localhost, http://localhost`. Use `*` to allow receiving from any origin. |

Select **Restore defaults** to revert the settings in this section to their default values.

------------------------------------------------------------------------

## Notifications {#notifications-settings1}

In the **General** settings, expand the **Notifications** section.

- **Max Room Members Before Disabling All Message Notifications**: Enter the maximum number of room members before notifications for all messages are disabled. Users can still change the per-room setting to receive all notifications individually. Enter `0` to disable this limit. The default value is `100`.

------------------------------------------------------------------------

## NPS {#nps-settings1}

In the **General** settings, expand the **NPS** section.

- **Enable NPS Survey**: Enable this setting to run the NPS survey for all users. Administrators receive an alert two months before the survey is launched.

For details, see [Manage the NPS Survey](/docs/manage-the-nps-survey).

------------------------------------------------------------------------

## SSRF protection {#ssrf-protection1}

:::note

The SSRF protection setting is available in version [8.2.0](/docs/8-0-0#release-820) and later.

:::

A server-side request forgery (SSRF) vulnerability allows an attacker to force a server to send requests to any domain or IP address of their choosing. In Rocket.Chat's case, an attacker could craft a malicious URL (for example, in a webhook or message preview) that tricks the server into making requests to cloud metadata services, exposing API keys, credentials, and other internal data.

By default, Rocket.Chat's outbound HTTP requests are automatically screened to defend against SSRF attacks. Before any connection is allowed, the destination URLs are resolved and checked against a blocklist of restricted IPs and private network ranges.

:::warning

A few trusted outbound HTTP requests are not scanned by Rocket.Chat. This is because the URLs are either hardcoded or can only be defined by a workspace admin.

:::

In the **General** settings, expand the **SSRF protection** section and update the following option only if you want to allow specific domains or IPs:

|                    |                                                                                                                                                                                                                                                                                         |
|--------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Field              | Description                                                                                                                                                                                                                                                                             |
| **SSRF allowlist** | Enter the domains, IPs, or IP:port values that are allowed for outbound requests despite SSRF protection. Enter one value per line, or separate values with commas. Use this field only for trusted internal hosts. For example, `internal.corp`, `192.168.1.1`, or `192.168.1.1:8080`. |

By default, Rocket.Chat applies the following security layers. No action is required:

- **Block internal IP ranges**: Restricts all private IP ranges and internal cloud service IPs.

- **Protocol restrictions**: Allows only HTTP and HTTPS, blocking schemes such as `gopher://`, `ftp://`, and `file://`, which could be used to read local files or reach internal services.

- **Validate redirects**: Prevents attackers from registering an unblocked domain that redirects to a blocked IP or domain. For example, this prevents `evil.io` from redirecting to the metadata service at `169.254.169.254`.

- **Domain lookups**: Resolves domain names to their IP addresses and blocks those that point to restricted IP addresses, preventing attackers from registering domains that resolve to internal addresses.

- **Block different IP formats**: Considers different representations of the same address. For example, `localhost` can be written as `127.0.0.1`, `[::1]`, `2130706433` (decimal), or `0177.0.0.1` (octal). To prevent SSRF validation bypasses, Rocket.Chat accepts only formats such as `127.0.0.1` and `[::1]`.

------------------------------------------------------------------------

## Stream Cast {#stream-cast-settings1}

{{snippet.Deprecated}}

If you are using Stream Cast, expand the **Stream Cast** section in the **General** settings.

- **Stream Cast Address**: Enter the IP or host of your Rocket.Chat central Stream Cast. For example, `192.168.1.1:3000` or `localhost:4000`.

------------------------------------------------------------------------

## Update {#update-settings}

In the **General** settings, expand the **Update** section to modify your workspace's update checker settings.

|                                     |                                                                                                                                                                                                                                                                |
|-------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Field                               | Description                                                                                                                                                                                                                                                    |
| **Update Latest Available Version** | Displays the latest available version.                                                                                                                                                                                                                         |
| **Enable the Update Checker**       | Enable this setting to receive new update notifications and important messages from Rocket.Chat developers. The notification appears once per new version as a clickable banner and as a message from the Rocket.Cat bot, both visible only to administrators. |

Select **Restore defaults** to revert the settings in this section to their default values.

------------------------------------------------------------------------

## UTF8 {#utf8-settings2}

In the **General** settings, expand the **UTF8** section to configure the name validation rules for usernames and rooms. If you are having problems with names when creating channels, such as when using non-English characters, adjusting these values usually resolves it. For example, using `[\w_-]+` allows any non-space character to be part of a name.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th><p>Field</p></th>
<th><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td><p><strong>UTF8 Usernames Validation</strong></p></td>
<td><p>Enter the regular expression used to validate usernames. The default value is <code>[0-9a-zA-Z-_.]+</code>.</p>
<p>For example, to allow Japanese strings, enter the regex <code>[ぁ-ゟ゠-ヿーa-zA-Zａ-ｚＡ-Ｚ0-9一-鿿-０-９-、。_.]+</code>. This allows you to create usernames containing Japanese characters; avatars are displayed using the first character.</p></td>
</tr>
<tr class="even">
<td><p><strong>UTF8 Channel Names Validation</strong></p></td>
<td><p>Enter the regular expression used to validate channel names. The default value is <code>[0-9a-zA-Z-_.]+</code>.</p>
<p>For example, to allow Japanese strings, enter the regex <code>[ぁ-ゟ゠-ヿーa-zA-Zａ-ｚＡ-Ｚ0-9一-鿿-０-９-、。_.]+</code>. This allows you to create channels containing Japanese characters; channel avatars are displayed using the first character.</p></td>
</tr>
<tr class="odd">
<td><p><strong>UTF8 Names Slugify</strong></p></td>
<td><p>Enable this setting to create slugs for names.</p></td>
</tr>
</tbody>
</table>

Select **Restore defaults** to revert the settings in this section to their default values.

------------------------------------------------------------------------

## Apps {#app-settings}

In the **General** settings, expand the **Apps** section.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="478"><p>Field</p></th>
<th data-colwidth="478"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="478"><p><strong>Reject invalid UI blocks</strong></p></td>
<td data-colwidth="478"><p>Enable this setting to reject messages whose UI blocks don't match the supported UiKit block types or exceed the UiKit size limits, such as the maximum number of blocks in a message. A rejected message isn't sent. Rocket.Chat also drops the modals, contextual bars, and banners that apps open or update with invalid blocks.</p>
<p>This setting is disabled by default. When it's disabled, Rocket.Chat accepts these messages and views and records an <code>Invalid UiKit blocks</code> warning in the server logs. Check the logs for this warning before you enable the setting.</p></td>
</tr>
<tr class="even">
<td data-colwidth="478"><p><strong>Apps' Source Package Storage type</strong></p></td>
<td data-colwidth="478"><p>Select where the apps' source code is stored. Each app can be multiple megabytes in size. The options are <strong>GridFS</strong> and <strong>FileSystem</strong>.</p>
<p>@@ADM_OPEN warning@@</p>
<p>Changing where the apps are stored may cause instabilities in apps that are already installed.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="odd">
<td data-colwidth="478"><p><strong>Directory for storing apps source package</strong></p></td>
<td data-colwidth="478"><p>Enter the absolute path in the filesystem for storing the apps' source code (in <code>.zip</code> file format). This field is available only when <strong>FileSystem</strong> is selected as the storage type. Make sure the directory exists and Rocket.Chat has read and write access to it.</p></td>
</tr>
</tbody>
</table>

## Next steps {#next-steps}

To decide what users can change in their profiles and set default user preferences, see [Accounts Settings](/docs/accounts).
