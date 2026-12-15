---
title: "Intelligent Search App"
slug: /docs/intelligent-search-app
sidebar_position: 5
custom_edit_url: null
---

# Intelligent Search App
{{snippet.Beta}}{{snippet.Premium}}

:::warning

The Intelligent Search app is being deprecated and replaced by [AI Search](/docs/ai-search). AI Search provides the same capabilities directly in the global search bar, so you no longer need to interact with a separate bot.

:::

Rocket.Chat’s **Intelligent Search** app allows you to find the right information across your workspace, so you can quickly understand the situation and the context across different rooms and threads. This helps you avoid the risks of scattered information, turning dispersed collaboration into actionable data.

## Key features {#key-features}

- The Intelligent Search app adds a DM-based search assistant to Rocket.Chat. Users message the bot in a DM, then the app queries your vector pipeline and returns compact previews with links to the original messages.

- The app is intent-based (known as semantic search), meaning it focuses on the meaning of search queries rather than the literal words used in the search. This allows you to search the way you think.

- Based on the configuration, the app can have consolidated and cross-room views of related discussions.

- The app is access-aware by default, reflecting each user’s clearance and permissions. So each user gets results based on their assigned roles and permissions within the workspace.

## How the app works {#how-the-app-works}

The **Intelligent Search** app is built natively on Rocket.Chat’s Apps-Engine framework. The following diagram shows the high-level architecture of the app:

![](/img/d360/ISApp.svg)

The overview is as follows:

- Users send a query in the DM with the app bot. Rocket.Chat sends the request to the app and returns readable results in a thread.

- The Intelligent Search app is the coordinator and performs the following functions:

  - Prepares search calls from the user queries and returns results.

  - Enforces room ID access so users get results only from the rooms they are allowed to access.

  - Do scheduled tasks such as automatically indexing new messages and removing room data when the search is disabled for that room.

  - Stores app state like enabled rooms, job progress, and checkpoints. This helps the app resume safely after a restart.

- The external services include the following:

  - Pipeline server: The main backend that runs semantic search and document indexing.

  - Embedding model: Converts text into meaning-based vectors. This helps in retrieving meaningful results even when the search query uses different terms.

  - Vector database (pgvector): Stores searchable vectors and metadata (such as room, message ID, timestamp, and author).

  - LLM (optional): Can be used to improve advanced filter extraction/refinement. For example, a user queries *Messages from Jane last week about deploy*. The query is split into the semantic part *deploy* and the metadata filters *author = Sarah*, *time = last week*.

## Prerequisites {#prerequisites}

- Rocket.Chat AI pipeline: Refer to the [Deploy Rocket.Chat AI Pipeline](/docs/deploy-rocket-chat-ai-pipeline) to set up the Rocket.Chat AI pipeline.

- An additional LLM(optional).

## Install and configure the app {#install-and-configure-the-app}

To install the app, follow these steps:

1.  Click the **Marketplace** icon ![](/img/d360/Screenshot%202025-12-23%20130453%281%29.png) from the main menu at the top of the workspace.

2.  Click **Explore** and the Marketplace page opens.

3.  Search for the **Intelligent Search** app from the list of apps and click it.

4.  On the **Intelligent Search** app page, click **Install**.

5.  Agree to the required permissions. Then the app is successfully installed in your workspace.

To configure the installed app according to your needs, follow these steps:

1.  On the **Intelligent Search** app page, go to the **Settings** tab.

2.  Modify the values of the following settings as per your needs:

    <table data-bordercollapse="collapse" data-borderstyle="solid" width="736">
    <colgroup>
    <col style="width: 50%" />
    <col style="width: 50%" />
    </colgroup>
    <tbody>
    <tr class="header">
    <th data-colwidth="368"><p>Field</p></th>
    <th data-colwidth="368"><p>Description</p></th>
    </tr>
    &#10;<tr class="odd">
    <td colspan="2" data-colwidth="368,368"><p><strong>Pipeline Connection</strong></p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="368"><p><strong>Pipeline API Base URL*</strong></p></td>
    <td data-colwidth="368"><p>Enter the API URL of your <a href="/rocketchat-docs-docusaurus/docs/deploy-rocket-chat-ai-pipeline">Rocket.Chat AI pipeline server</a>.</p>
    <p>Results depend on the embedding model configured in your pipeline, and multilingual support and recall vary by model.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="368"><p><strong>Pipeline ID*</strong></p></td>
    <td data-colwidth="368"><p>Enter the pipeline ID from Rocket.Chat AI.</p>
    <p>To get the ID,</p>
    <ul>
    <li><p>Go to your <a href="/rocketchat-docs-docusaurus/docs/deploy-rocket-chat-ai-pipeline#log-in-to-the-dashboard">Rocket.Chat AI pipeline server dashboard</a>.</p></li>
    <li><p>Navigate to pipelines and select the pipeline that has the indexed data you intend to use</p></li>
    <li><p>Copy the ID of the pipeline</p></li>
    </ul></td>
    </tr>
    <tr class="even">
    <td data-colwidth="368"><p><strong>Pipeline API Key*</strong></p></td>
    <td data-colwidth="368"><p>Enter the API key generated by the pipeline.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="368"><p><strong>Pipeline API Secret*</strong></p></td>
    <td data-colwidth="368"><p>Enter the API secret generated by the pipeline.</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="368"><p><strong>Pipeline Embedding Model ID</strong></p></td>
    <td data-colwidth="368"><p>Enter the ID of the embedding model that is configured for the pipeline. You can get this value using the GET <code>/embedding-models</code> pipeline endpoint.</p>
    <p>This field is optional if you already have a pipeline and have entered a value for the <strong>Pipeline ID</strong> setting.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="368"><p><strong>Pipeline Text Splitter ID</strong></p></td>
    <td data-colwidth="368"><p>Enter the ID of the text splitter to be used when indexing message documents. You can get this value using the GET <code>/providers/text-splitters</code> pipeline endpoint.</p>
    <p>This field is required whether you have an existing pipeline (when the <strong>Pipeline ID</strong> setting is defined) or are creating a new one (using the <code>/search setup</code> command).</p></td>
    </tr>
    <tr class="even">
    <td colspan="2" data-colwidth="368,368"><p><strong>RAI Mongo Connector</strong></p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="368"><p><strong>RAI Mongo Connector Base API URL*</strong></p></td>
    <td data-colwidth="368"><p>Enter the Base URL for the Rocket.Chat <a href="/rocketchat-docs-docusaurus/docs/deploy-rocket-chat-ai-pipeline">Mongo Connector API</a>.</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="368"><p><strong>RAI Mongo Connector API Key*</strong></p></td>
    <td data-colwidth="368"><p>Enter the Rocket.Chat <a href="/rocketchat-docs-docusaurus/docs/deploy-rocket-chat-ai-pipeline">Mongo Connector API</a> key. It’s used by Intelligent Search to read status and manage room selection.</p></td>
    </tr>
    </tbody>
    </table>

3.  With the above settings configured, you are ready to use the app.

4.  For **advanced configuration**, modify the values of the following settings:

    <table data-bordercollapse="collapse" data-borderstyle="solid" width="736">
    <colgroup>
    <col style="width: 50%" />
    <col style="width: 50%" />
    </colgroup>
    <tbody>
    <tr class="header">
    <th data-colwidth="368"><p>Field</p></th>
    <th data-colwidth="368"><p>Description</p></th>
    </tr>
    &#10;<tr class="odd">
    <td colspan="2" data-colwidth="368,368"><p><strong>LLM connection</strong></p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="368"><p><strong>LLM API URL</strong></p></td>
    <td data-colwidth="368"><p>Enter the LLM endpoint value (by default: <code>https://api.openai.com/v1</code>). You can use an open-source LLM or deploy one yourself.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="368"><p><strong>LLM API Key</strong></p></td>
    <td data-colwidth="368"><p>Enter the API key of the LLM that you are using.</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="368"><p><strong>LLM Model Name</strong></p></td>
    <td data-colwidth="368"><p>Enter the model name to be used for filter extraction. For example, <code>gpt-4o-mini</code>, <code>gpt-oss-120b</code>.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="368"><p><strong>Enable Filter Extraction</strong></p></td>
    <td data-colwidth="368"><p>The above settings are only used when this option is enabled for LLM-based filter extraction.</p>
    <p>This is useful when you want to search based on specific filters with natural language queries. For example, if you want to search for messages from a particular user within the last two months, this setting allows you to filter the metadata and retrieve the correct results.</p>
    <p>These settings are optional, and filtered search will work even without configuring these settings. If you need strict filters, such as author, room, or date ranges, enable LLM filter extraction.</p></td>
    </tr>
    <tr class="even">
    <td colspan="2" data-colwidth="368,368"><p><strong>Logging &amp; access</strong></p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="368"><p><strong>Log Level</strong></p></td>
    <td data-colwidth="368"><p>The logging settings are optional and only used when debugging the app. For general use, you don’t need to configure these settings.</p>
    <p>Select the type of logs you want to receive. The options are:</p>
    <ul>
    <li><p><strong>Debug</strong></p></li>
    <li><p><strong>Info</strong></p></li>
    <li><p><strong>Warn</strong> (This is the default value.)</p></li>
    <li><p><strong>Error</strong></p></li>
    </ul></td>
    </tr>
    <tr class="even">
    <td data-colwidth="368"><p><strong>Log Output Target</strong></p></td>
    <td data-colwidth="368"><p>Select where you want to receive the logs. The options are:</p>
    <ul>
    <li><p><strong>Rocket.Chat Logger</strong></p></li>
    <li><p><strong>Console Only</strong></p></li>
    <li><p><strong>Logger and Console</strong></p></li>
    <li><p><strong>Disable Additional Logs</strong> (This is the default value.)</p></li>
    </ul></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="368"><p><strong>Log Tool Call Details</strong></p></td>
    <td data-colwidth="368"><p>Enable this option to get structured tool-call payloads in the logs.</p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="368"><p><strong>Slash Command Roles</strong></p></td>
    <td data-colwidth="368"><p>Enter the roles (comma-separated values) that are allowed to run the app’s slash commands. Leave this field empty to allow all users.</p></td>
    </tr>
    <tr class="odd">
    <td colspan="2" data-colwidth="368,368"><p><strong>Search experience</strong></p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="368"><p><strong>Default Search Lookback (Days)</strong></p></td>
    <td data-colwidth="368"><p>This setting determines the number of days to consider when performing a search. For example, the value <code>60</code> means that by default, the last 60 days will be considered when returning results.</p>
    <p>This value may not be considered or may be the second priority if the user query contains specific time-based filters.</p></td>
    </tr>
    <tr class="odd">
    <td colspan="2" data-colwidth="368,368"><p><strong>Indexing</strong></p></td>
    </tr>
    <tr class="even">
    <td data-colwidth="368"><p><strong>Initial Index Window (Days)</strong></p></td>
    <td data-colwidth="368"><p>Enter the number of days of messages that the app should load for searching. This value applies to all rooms where searching is enabled. The maximum value is 360 days.</p>
    <p>Modify this value to set a different number of days of messages to be indexed.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="368"><p><strong>Auto-ingest Interval</strong></p></td>
    <td data-colwidth="368"><p>Enter the number of hours to index new messages automatically. The range is 1 to 168 hours.</p>
    <p>For example, if you enter the value as <code>2</code>, every two hours new messages in rooms will be indexed and included in subsequent searches.</p></td>
    </tr>
    </tbody>
    </table>

## Use the app {#use-the-app1}

To use the search app:

1.  In the search bar at the top of the workspace, search for Intelligent Search.

2.  Select the bot user (`intelligent-search.bot`) from the results to start a DM.

3.  Ask the bot your question. For example, `What's the latest update from engineers on project X?`".

4.  The bot replies in a thread with results based on indexed room messages and your access level.

![](/img/d360/Screenshot%202026-07-16%20at%2013.25.23.png)

:::note

- Very short or ambiguous queries can return less relevant results.

- Because Intelligent Search uses semantic search, results may include older messages that are contextually relevant unless you specify a time range in your query.

:::

## Search management commands {#search-management-commands}

Workspace administrators can also select which rooms are indexed and included in search results from the workspace UI.

To do this, go to your DM with the Intelligent Search app bot (`intelligent-search.bot`) and use the slash commands described below. To view the list of all commands, run `/search help`.

### Enable or disable search for rooms {#enable-or-disable-search-for-rooms}

Use the following commands in the DM with the Intelligent Search bot to enable and disable search for specific rooms:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="736">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="368"><p>Slash command</p></th>
<th data-colwidth="368"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="368"><p><code>/search enable #room-name</code></p></td>
<td data-colwidth="368"><p>Enable search for a room. Note that encrypted rooms cannot be included in the search results.</p>
<p>Enter the <code>#</code> symbol before the room name to list the rooms for quick access and to ensure that you provide the correct room name.</p>
<p>For example, <code>/search enable #Special-Ops</code></p></td>
</tr>
<tr class="even">
<td data-colwidth="368"><p><code>/search disable #room-name</code></p></td>
<td data-colwidth="368"><p>Disable search for a room.</p></td>
</tr>
</tbody>
</table>

### Bulk enable or disable search {#bulk-enable-or-disable-search}

In the DM, use the following commands to enable or disable search in bulk by room category:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="736">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="368"><p>Slash command</p></th>
<th data-colwidth="368"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="368"><p><code>/search enable channels|teams|discussions|dm</code></p></td>
<td data-colwidth="368"><p>Enable search in channels, teams, discussions, or DMs. Use one room type at a time. For example, <code>/search enable channels</code></p>
<p>Bulk jobs run in the background, and new rooms are automatically added to the indexing process.</p></td>
</tr>
<tr class="even">
<td data-colwidth="368"><p><code>/search disable channels|teams|discussions|dm</code></p></td>
<td data-colwidth="368"><p>Disable search in channels, teams, discussions, or DMs. Use one room type at a time. New rooms will also not be included in the indexing process.</p></td>
</tr>
</tbody>
</table>

### Search status and inventory {#search-status-and-inventory}

In the DM with the bot, use the following commands to view the status of the search and indexing processes:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="736">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="368"><p>Slash command</p></th>
<th data-colwidth="368"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="368"><p><code>/search list</code></p></td>
<td data-colwidth="368"><p>List the rooms where intelligent search is enabled.</p></td>
</tr>
<tr class="even">
<td data-colwidth="368"><p><code>/search status [#room-name|global]</code></p></td>
<td data-colwidth="368"><p>Display the indexing status for a room (<code>/search status #room-name</code>) or the entire workspace (<code>/search status global</code>).</p>
<p>This returns details such as the number of tracked rooms, initial and cleanup jobs, and other background processes.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="368"><p><code>/search stats</code></p></td>
<td data-colwidth="368"><p>Shortcut to display only workspace-level stats.</p></td>
</tr>
<tr class="even">
<td data-colwidth="368"><p><code>/search status unscheduled [initial|cleanup]</code></p></td>
<td data-colwidth="368"><p>List rooms without initial indexing jobs (<code>/search status unscheduled initial</code>) or cleanup jobs (<code>/search status unscheduled cleanup</code>) in the queue.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="368"><p><code>/search status bulk</code></p></td>
<td data-colwidth="368"><p>Display the status of bulk index jobs.</p></td>
</tr>
</tbody>
</table>

### Search maintenance {#search-maintenance}

In the DM, use the following commands for specific configuration according to your needs:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="736">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="368"><p>Slash command</p></th>
<th data-colwidth="368"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="368"><p><code>/search setup</code></p></td>
<td data-colwidth="368"><p>Attempt to auto-create the pipeline. Use this command when the pipeline ID is not configured in the app settings. The app automatically creates a new pipeline that will index rooms.</p></td>
</tr>
<tr class="even">
<td data-colwidth="368"><p><code>/search reload &lt;messageId|messageUrl&gt;</code></p></td>
<td data-colwidth="368"><p>Manually reload a message to the index. You can enter the message ID (<code>/search reload messageId</code>) or the message URL (<code>/search reload messageUrl</code>).</p>
<p>Get the message URL by clicking the kebab menu against any message and selecting <strong>Copy link</strong>. To get the message ID, you can use one of the GET endpoints from the <a href="https://docs.rocket.chat/v1-api/apidocs/rooms-management-api">Rooms</a> or <a href="https://docs.rocket.chat/v1-api/apidocs/messaging-api">Messaging API</a>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="368"><p><code>/search delete &lt;messageId|messageUrl&gt;</code></p></td>
<td data-colwidth="368"><p>Delete a message from the search index using the message ID or the message URL.</p></td>
</tr>
<tr class="even">
<td data-colwidth="368"><p><code>/search check &lt;messageId|messageUrl&gt;</code></p></td>
<td data-colwidth="368"><p>Check if a message exists in the search index.</p></td>
</tr>
</tbody>
</table>

## Troubleshooting {#troubleshooting}

<details>
<summary>I get the error that the "Pipeline is not ready".</summary>

Ensure that you have entered the correct pipeline API URL in the app settings. If you have not created one previously, you can use the `/search setup` command in the DM with the bot to create a new pipeline.

</details>

<details>
<summary>I’m getting zero search results.</summary>

- Ensure that you have enabled rooms for indexing.

- Verify that the value of the **Default Search Lookback (Days)** setting is greater than zero.

- Check the status of indexing jobs.

</details>

<details>
<summary>Some relevant messages are missing from the results.</summary>

One cause for this may be that the messages were deleted or no longer available in the pipeline. The app hides missing messages and logs a cleanup attempt.

</details>

<details>
<summary>Bulk jobs are stuck.</summary>

- Run the `/search status bulk` command in the DM with the bot for details.

- Check the server logs for lock or paging issues.

  - This depends on the value of the **Log Output Target** setting in the **Logging and access** section of the app’s settings. If this is set to **Rocket.Chat Logger,** then the logs are displayed under the app’s **Logs** section. If the selected option is **Console**, then the logs are displayed on the server logs where Rocket.Chat was deployed.

</details>
