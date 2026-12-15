---
title: "Message Settings"
description: "Configure messaging settings in Rocket Chat. Ensure secure communications and compliance."
slug: /docs/message
custom_edit_url: null
---

# Message Settings
Configure how messages behave in your workspace, including editing and deletion rules, link previews, attachments, audio and video recording, and math typesetting.

To access these settings, go to **Manage → Workspace → Settings → Message**.

To set up message search, see [Configure Message Search](/docs/configure-message-search).

:::note

Click **Save changes** to apply any modifications.

:::

## General message settings {#general-message-settings}

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="640"><p>Field</p></th>
<th data-colwidth="640"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="640"><p><strong>Custom Domain Whitelist for Auto Link</strong></p></td>
<td data-colwidth="640"><p>Comma-separated list of domains rendered as clickable links. For example, adding <code>intranet</code> makes <code>http://gitlab.intranet</code> clickable.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Allow Message Editing</strong></p></td>
<td data-colwidth="640"><p>Allow users to edit their own messages.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Block Message Editing After (n) Minutes</strong></p></td>
<td data-colwidth="640"><p>Time window (in minutes) during which messages can be edited. Enter <code>0</code> for no limit.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Allow Message Deleting</strong></p></td>
<td data-colwidth="640"><p>Allow users to delete their own messages.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Block Message Deleting After (n) Minutes</strong></p></td>
<td data-colwidth="640"><p>Time window (in minutes) during which messages can be deleted. Enter <code>0</code> for no limit.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Allow Unrecognized Slash Commands</strong></p></td>
<td data-colwidth="640"><p>Post unknown slash commands as normal messages. If disabled, users receive a private message from <code>rocket.cat</code> stating <code>No such command: &lt;command&gt;</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Allow user direct messages to yourself</strong></p></td>
<td data-colwidth="640"><p>Allow users to open a direct message with themselves.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Always Search Using RegExp</strong></p></td>
<td data-colwidth="640"><p>Use regular expressions for all searches. Recommended for languages not supported by <a href="https://www.mongodb.com/docs/manual/reference/text-search-languages/#text-search-languages">MongoDB text search</a>. For other search settings, see <a href="/rocketchat-docs-docusaurus/docs/configure-message-search">Configure Message Search</a>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Show Deleted Status</strong></p></td>
<td data-colwidth="640"><p>Post a system message when a message is deleted.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Allow Message bad words filtering</strong></p></td>
<td data-colwidth="640"><p>Filter messages using a blacklist. Configure the following:</p>
<ul>
<li><p><strong>Add Bad Words to the Blacklist</strong>: Enter a comma-separated list of words.</p></li>
<li><p><strong>Remove words from the Blacklist</strong>: Remove existing entries.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Keep Per Message Editing History</strong></p></td>
<td data-colwidth="640"><p>Store full edit history for each message.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Maximum Channel Size for ALL Message</strong></p></td>
<td data-colwidth="640"><p>Maximum number of users allowed in a channel for <code>@all</code> mentions.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Maximum Allowed Characters Per Message</strong></p></td>
<td data-colwidth="640"><p>Maximum length of a message, including webhook messages.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Allow converting long messages to attachment</strong></p></td>
<td data-colwidth="640"><p>Prompt users to send long messages as <code>.txt</code> file attachments.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Grouping Period (in seconds)</strong></p></td>
<td data-colwidth="640"><p>Time window for grouping consecutive messages from the same user.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Embed Link Previews</strong></p></td>
<td data-colwidth="640"><p>Generate previews for shared links. Configure the following:</p>
<ul>
<li><p><strong>Embed Request User Agent</strong>: The user agent used for requests.</p></li>
<li><p><strong>Embed Cache Expiration Days</strong>: How long previews are cached.</p></li>
<li><p><strong>Embed Ignored Hosts</strong>: Hosts or CIDR ranges for which link previews are not generated. Enter hostnames without a protocol, path, port, or trailing slash. To exclude a subdomain, enter its complete hostname, for example, <code>subdomain.example.com</code>.</p></li>
<li><p><strong>Safe Ports</strong>: Allowed ports. For example, <code>80, 443</code>.</p></li>
<li><p><strong>Embed Request default timeout (in seconds)</strong>: The request timeout.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Time Format</strong></p></td>
<td data-colwidth="640"><p>Time format used throughout the workspace. For format tokens, see <a href="https://momentjs.com/docs/#/displaying/format/">Moment.js</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Date Format</strong></p></td>
<td data-colwidth="640"><p>Date format used throughout the workspace. For format tokens, see <a href="https://momentjs.com/docs/#/displaying/format/">Moment.js</a>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Time and Date Format</strong></p></td>
<td data-colwidth="640"><p>Combined time and date format used throughout the workspace. For format tokens, see <a href="https://momentjs.com/docs/#/displaying/format/">Moment.js</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Maximum Number of Chained Quotes</strong></p></td>
<td data-colwidth="640"><p>Maximum number of message quotes that can be nested in a single message. Forwarded messages count toward this limit: if the value is lower than <strong>2</strong>, images and other attachments in forwarded messages don't display and show a retry prompt instead.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Hide system messages</strong></p></td>
<td data-colwidth="640"><p>System-message types to hide from rooms. Select one or more from the drop-down menu.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Max users in direct messages</strong></p></td>
<td data-colwidth="640"><p>Maximum number of users permitted in a multi-user direct message.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Message Erasure Type</strong></p></td>
<td data-colwidth="640"><p>Define how messages are handled when a user is removed. Select one of the following:</p>
<ul>
<li><p><strong>Keep Messages and User Name</strong>: The user's message and file history is deleted from direct messages but retained in all other rooms.</p></li>
<li><p><strong>Delete All Messages</strong>: All messages and files from the user are permanently deleted from the database, and the user can no longer be located.</p></li>
<li><p><strong>Remove link between user and messages</strong>: All messages and files from the user are reassigned to the <code>rocket.cat</code> bot, and direct messages are deleted.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Code highlighting languages list</strong></p></td>
<td data-colwidth="640"><p>Comma-separated list of languages used for code highlighting.</p>
<p>For supported languages, see <a href="https://github.com/highlightjs/highlight.js/tree/9.18.5#supported-languages">highlight.js</a>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Video Recorder Enabled</strong></p></td>
<td data-colwidth="640"><p>Allow users to record and send video messages. Requires <code>video/webm</code> to be an accepted media type in <a href="/rocketchat-docs-docusaurus/docs/file-storage">File Upload</a> settings.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Allow Message Pinning</strong></p></td>
<td data-colwidth="640"><p>Allow users to <a href="https://docs.rocket.chat/docs/message-actions#pin-messages">pin messages</a>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Allow Message Starring</strong></p></td>
<td data-colwidth="640"><p>Allow users to <a href="https://docs.rocket.chat/docs/message-actions#star-messages">star messages</a>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="640"><p><strong>Allow Custom Fields in Messages</strong></p></td>
<td data-colwidth="640"><p>Allow messages to include custom fields via API endpoints. Custom fields can only be set through the following API endpoints:</p>
<ul>
<li><p><a href="https://docs.rocket.chat/v1-api/apidocs/update-message">Update Message</a></p></li>
<li><p><a href="https://docs.rocket.chat/v1-api/apidocs/post-message">Post Message</a></p></li>
<li><p><a href="https://docs.rocket.chat/v1-api/apidocs/send-message">Send Message</a></p></li>
<li><p><a href="https://docs.rocket.chat/v1-api/apidocs/upload-media-files-to-a-room">Upload File to a Room</a></p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="640"><p><strong>Custom Fields Validation</strong></p></td>
<td data-colwidth="640"><p>JSON schema used to validate custom-field values. The <code>type</code> and <code>additionalProperties</code> properties are forced to <code>object</code> and <code>false</code> respectively. For schema options, see <a href="https://ajv.js.org">ajv.js.org</a>.</p>
<p>For example:</p>
<pre data-language="json"><code>{
    &quot;properties&quot;: {
        &quot;priority&quot;: {
            &quot;type&quot;: &quot;string&quot;,
            &quot;nullable&quot;: false,
            &quot;enum&quot;: [&quot;low&quot;, &quot;medium&quot;, &quot;high&quot;]
        }
    },
    &quot;required&quot;: [&quot;priority&quot;]
}</code></pre></td>
</tr>
</tbody>
</table>

## Enable hex color preview {#enable-hex-color-preview}

To access this setting, go to **Manage → Workspace → Settings → Message → Hex Color Preview**.

When enabled, hex color codes are rendered inline as a color swatch next to the code. Use the format `color:#000000` and it will be displayed as:

![Hex color code shown with a black color swatch](/img/d360/hex%20color%20preview.png)

## Message attachment settings {#message-attachment-settings}

To access this setting, go to **Manage → Workspace → Settings → Message → Message Attachments**.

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
<td><p><strong>Enable image thumbnails to save bandwidth</strong></p></td>
<td><p>When enabled, thumbnails are served in place of full-resolution images to reduce bandwidth usage. Users can still download originals using the icon next to the attachment name.</p>
<ul>
<li><p><strong>Thumbnail's max width (in pixels)</strong>: Maximum thumbnail width.</p></li>
<li><p><strong>Thumbnail's max height (in pixels)</strong>: Maximum thumbnail height.</p></li>
</ul></td>
</tr>
<tr class="even">
<td><p><strong>Remove EXIF metadata from supported files</strong></p></td>
<td><p>When enabled, EXIF metadata is stripped from supported image files, such as <code>jpeg</code> and <code>tiff</code>. This setting is not retroactive: files uploaded while the setting was disabled retain their EXIF data.</p></td>
</tr>
</tbody>
</table>

## Audio message settings {#audio-message-settings}

To access this setting, go to **Manage → Workspace → Settings → Message → Audio Message**.

|                            |                                                         |
|----------------------------|---------------------------------------------------------|
| Field                      | Description                                             |
| **Audio Recorder Enabled** | When enabled, users can record and send audio messages. |
| **Audio Message Bit Rate** | Bit rate, in kbps, used when encoding audio messages.   |

## Google Maps {#google-maps}

To access this setting, go to **Manage → Workspace → Settings → Message → Google Maps**.

|                                |                                                                                                                                                                                        |
|--------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Field                          | Description                                                                                                                                                                            |
| **Enable Mapview**             | When enabled, a location-share button appears to the right of the chat input, allowing users to share their location in rooms.                                                         |
| **Google Static Maps API Key** | API key for the Google Maps [Static API](https://developers.google.com/maps/documentation/maps-static/overview). You can obtain one free of charge from the Google Developers Console. |

## KaTeX {#katex}

To access this setting, go to **Manage → Workspace → Settings → Message → Katex**.

|                              |                                                                                   |
|------------------------------|-----------------------------------------------------------------------------------|
| Field                        | Description                                                                       |
| **Katex Enabled**            | When enabled, [KaTeX](https://katex.org) math typesetting is allowed in messages. |
| **Allow Parenthesis Syntax** | When enabled, messages support `[katex block]` and `(inline katex)` syntax.       |
| **Allow Dollar Syntax**      | When enabled, messages support `$$katex block$$` and `$inline katex$` syntax.     |

:::note

- For message read-receipt settings, see [Read Receipts](/docs/read-receipts).

- For auto-translation settings, see [Auto-translate Messages](/docs/auto-translate-messages).

:::

## Next steps {#next-steps}

To set up message search, see [Configure Message Search](/docs/configure-message-search). Then, to change the style and templates of workspace emails, see [Customize Email Content](/docs/customize-email-content).
