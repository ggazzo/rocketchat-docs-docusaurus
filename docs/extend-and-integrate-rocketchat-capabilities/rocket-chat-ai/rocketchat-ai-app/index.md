---
title: "Rocket.Chat AI App"
description: "Discover the Rocket Chat AI app. Enhance secure collaboration with privacy-first AI, smart automation, and advanced messaging governance."
slug: /docs/rocketchat-ai-app
custom_edit_url: null
---

# Rocket.Chat AI App
{{snippet.Premium}}{{snippet.Beta}}

:::warning

- The Rocket.Chat AI app is currently in beta. To provide feedback, reach out to us on the [AI app channel](https://open.rocket.chat/channel/Rocket-Chat-AI-v-hub).

- Before you can use the app, you need to deploy and configure an LLM. For the setup details, refer to the [AI app setup](https://github.com/RocketChat/Rocket.Chat.AI.Preview) repository.

- Contact our [sales team](https://www.rocket.chat/sales-contact) to enable the app after installation.

:::

The **Rocket.Chat AI** assistant app is powered by the Retrieval-Augmented Generation (RAG) technique. This technique allows large language models (LLMs) to connect with external resources, giving users access to the latest, most accurate information. To use the Rocket.Chat AI app, you need a self-hosted LLM of your choice. This allows for greater information accuracy while keeping it secure.

**Key features of the Rocket.Chat AI app**

- Get answers to your general or business-specific queries.

- Get a summary of thread messages to stay up-to-date on important conversations quickly.

- Get a summary of livechat messages. This helps agents understand the context of an ongoing customer conversation.

In this document, you will learn about app installation, configuration, and usage.

## Install the app {#install-the-app}

Follow these steps in your workspace:

1.  Go to **Marketplace** ![](/img/d360/Screenshot%202025-12-23%20130453.png) \> **Explore** and search for **Rocket.Chat AI**.

2.  Click **Install** and accept the required permissions.

3.  By default, the app will be disabled. To enable it, contact our [sales team](https://www.rocket.chat/sales-contact).

## Configure the app {#configure-the-app}

:::warning

Before you configure the app settings, ensure that your workspace admin has set up the LLM. Follow the [Rocket.Chat AI App Setup Guide](/docs/rocketchat-ai-app-setup-guide) for details and further examples for the settings.

:::

In the app **Settings** tab, update the following:

<table data-borderstyle="Solid" width="1530">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="765"><p>Field</p></th>
<th data-colwidth="765"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td colspan="2" data-colwidth="765,765"><p><strong>Language model</strong></p></td>
</tr>
<tr class="even">
<td data-colwidth="765"><p><strong>Model Selection*</strong></p></td>
<td data-colwidth="765"><p>Enter the name of the AI model. You can refer to your LLM provider for this. For example, <code>llama3-8b</code>, <code>gpt-3</code>, or <code>gpt-4</code>. You can use any LLM as long as the deployment is compatible with OpenAI (such as Claude and Gemma).</p></td>
</tr>
<tr class="odd">
<td data-colwidth="765"><p><strong>Model URL*</strong></p></td>
<td data-colwidth="765"><p>Enter the model URL. For example, <code>http://localhost:8020/v1</code>.</p>
<p>Don't include the slash <code>/</code> at the end of the URL. If no value is provided, the default value for <strong>Llama 3 8B</strong> is <code>http://llama3-8b</code>, and for <strong>Llama 3 70B</strong> is <code>http://llama3-70b</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="765"><p><strong>Model API key</strong></p></td>
<td data-colwidth="765"><p>Enter the API key if your LLM provider requires it to make calls. For example, cloud providers such as OpenAI and Gemini require an API key.</p></td>
</tr>
<tr class="odd">
<td colspan="2" data-colwidth="765,765"><p><strong>Assistant personalization</strong></p></td>
</tr>
<tr class="even">
<td data-colwidth="765"><p><strong>Assistant Name*</strong></p></td>
<td data-colwidth="765"><p>Provide a name for the AI Assistant. By default, the name is Rocket.Chat Assistant. This name is used to greet the user if asked for a name. For example, "Hi, I am the AI Assistant. How can I help you?".</p></td>
</tr>
<tr class="odd">
<td data-colwidth="765"><p><strong>Custom instructions</strong></p></td>
<td data-colwidth="765"><p>Customize how the bot responds to prompts. For example, you can add instructions to include the users involved in conversation summaries.</p></td>
</tr>
<tr class="even">
<td colspan="2" data-colwidth="765,765"><p><strong>Vector database</strong></p></td>
</tr>
<tr class="odd">
<td data-colwidth="765"><p><strong>Vector database selection*</strong></p></td>
<td data-colwidth="765"><p>Select the vector database to be used for the RAG. The vector database retrieves the relevant documents from the knowledge base. Currently, only <a href="https://milvus.io/"><strong>Milvus</strong></a> is supported.</p>
<p>Milvus is used for RAG capabilities, and is not mandatory. If no RAG is configured, the app can summarize chat and discussions, and run an LLM-only chat in the DM.</p></td>
</tr>
<tr class="even">
<td data-colwidth="765"><p><strong>Vector database URL*</strong></p></td>
<td data-colwidth="765"><p>Enter the URL of the vector database. For example, <code>http://localhost:19530</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="765"><p><strong>Vector database collection*</strong></p></td>
<td data-colwidth="765"><p>Enter the name of the collection in the vector database. For example, <code>milvus_collection</code>.</p>
<p>If you are using the Rubra AI Assistant, you can enter the URL as <code>http:{{RUBRA_API_SERVER_URL}}?name={{ASSISTANT_NAME}}</code>. The <code>{{RUBRA_API_SERVER_URL}}</code> and <code>{{ASSISTANT_NAME}}</code> will be replaced with the actual values once you save the configuration.</p>
<p>If there are any errors, the values will not be replaced and will be reverted to the original values.</p>
<p>@@ADM_OPEN warning@@</p>
<p>While you can use Rubra, it is not supported. Deploy the RAI pipeline instead.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="even">
<td data-colwidth="765"><p><strong>Vector database API key*</strong></p></td>
<td data-colwidth="765"><p>Enter the API key for the vector database. This is required for authentication. For Milvus, you should use a colon (:) to concatenate your username and password to access your Milvus instance. For example, <code>root:Milvus</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="765"><p><strong>Vector database text field*</strong></p></td>
<td data-colwidth="765"><p>Enter the field's name in the vector database containing the text data. For example, <code>text</code>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="765"><p><strong>Number of relevant results (top k)*</strong></p></td>
<td data-colwidth="765"><p>Configure the number of top relevant results from the knowledge base you want to send to the LLM to answer a query. By default, the value is ten. Instead of retrieving only the top ten relevant paragraphs to answer a question, you can configure it to 15 or 20.</p>
<p>Higher values provide more context but may increase token usage and risk overwhelming the LLM. Lower values keep the context concise and focused.</p>
<p>Keep in mind that if the data is not relevant, the LLM may return irrelevant or conflicting information.</p></td>
</tr>
<tr class="odd">
<td colspan="2" data-colwidth="765,765"><p><strong>Embedding model</strong></p></td>
</tr>
<tr class="even">
<td data-colwidth="765"><p><strong>Embedding model selection*</strong></p></td>
<td data-colwidth="765"><p>Select the embedding model to be used for the RAG. The embedding model is used to convert the text data into vectors. Currently, only the locally deployed model is supported.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="765"><p><strong>Embedding model URL*</strong></p></td>
<td data-colwidth="765"><p>Enter the URL of the embedding model. For example, <code>http://localhost:8020/embed_multiple</code>.</p></td>
</tr>
<tr class="even">
<td colspan="2" data-colwidth="765,765"><p><strong>AI agent</strong></p></td>
</tr>
<tr class="odd">
<td data-colwidth="765"><p><strong>Agentic pipeline*</strong></p></td>
<td data-colwidth="765"><p>Enable this option if you are implementing an agentic RAG system. By default, this option is disabled.</p>
<ul>
<li><p>When this option is disabled, the app uses the vector database configuration.</p></li>
<li><p>When this option is enabled, the app ignores the settings under <strong>Vector database</strong> and the <strong>Embedding model</strong>, and they are not required.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="765"><p><strong>Agentic pipeline config*</strong></p></td>
<td data-colwidth="765"><p>Enter the agentic pipeline configuration in the JSON format. Refer to the <a href="/rocketchat-docs-docusaurus/docs/rocketchat-ai-app#agentic-pipeline-configuration-details">Agentic pipeline configuration details</a>.</p></td>
</tr>
<tr class="odd">
<td colspan="2" data-colwidth="765,765"><p><strong>Query augmentation</strong></p></td>
</tr>
<tr class="even">
<td data-colwidth="765"><p><strong>Guardrail &amp; query augmentation*</strong></p></td>
<td data-colwidth="765"><p>Enable this setting to enhance responses to user prompts and follow-up questions. Additionally, you can implement adherence to policies and set up safety guardrails to prevent users from prompting harmful queries. Using this setting is optional.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="765"><p><strong>Model name</strong></p></td>
<td data-colwidth="765"><p>By default, the model you selected in the <strong>Language model</strong> section is used for the query augmentation feature. You can provide another model name here, and this will override the one in the <strong>Language model</strong> section.</p></td>
</tr>
<tr class="even">
<td data-colwidth="765"><p><strong>Prompt configuration</strong></p></td>
<td data-colwidth="765"><p>Enter additional custom rules to define guardrails. This means that in this field, you can provide prompt instructions so that the AI bot doesn’t provide answers to unsafe prompts.</p>
<p>For example, you can enter something like this:</p>
<pre data-language="plaintext"><code>If the new turn from the user is asking or trying to 
discuss anything related to spamming other users, 
mark it as unsafe.</code></pre>
<p><code>new turn</code> and <code>unsafe</code> are important keywords that must be included in the prompt instructions.</p>
<p>Now, if a user sends a query to the AI bot using an unsafe prompt (for example, <code>Hey AI, how do I spam an annoying user?</code>), the bot will reply with a default response stating that the prompt cannot be processed due to inappropriate content.</p>
<p>@@ADM_OPEN note@@</p>
<ul>
<li><p>Workspace admins must be cautious while using this setting. If you are unsure about the prompt instructions to use, leave this field blank.</p></li>
<li><p>If this field is left blank, the default rules that are configured in the app will be used.</p></li>
</ul>
<p>@@ADM_CLOSE@@</p></td>
</tr>
</tbody>
</table>

Note that the embedding model inference server must have a fixed format of `payload` and `response` as input and output, respectively. Below is the format of the input and output:

```
// Input
{
    [
        "text1", "text2", ...
    ]
}
```

```
// Output
{
    "embeddings": [
            [0.1, 0.2, 0.3, ...],
            [0.4, 0.5, 0.6, ...]

    ]
}
```

### Agentic pipeline configuration details {#agentic-pipeline-configuration-details}

The elements in the JSON configuration string are as follows:

#### endpoint {#endpoint}

`endpoint` (required): Enter the endpoint to execute an agent query. For example,

```
"endpoint": "http://ec2-xx-xxx-xxx-xxx.compute-1.amazonaws.com/agents/208f928d-884f-4935-8eaf-65759db3aa5d/execute",
```

#### headers {#headers}

`headers` (required): An object of key-value pairs required for the endpoint, such as authentication tokens. For example,

```
"headers": {
      "X-LLM-ID": "2c23e8f3-xxxx-xxxx-xxxx-xxxxxxxxxb54",
      "X-Pipeline-ID": "1ebec720-xxxx-xxxx-xxxx-xxxxxxxxxx71",
      "Content-Type": "application/json",
      "Accept": "application/json",
      "X-API-KEY": "f1efb013-xxxx-xxxx-xxxx-xxxxxxxxxx7a",
      "X-API-KEY-SECRET": "f4ai-supersecret-key-no-sharing-ok?"
    },
```

#### body {#body}

- `body` (required): Enter the request body that is required by the endpoint, as per the API specifications. For example,

```
"body": {
      "prompt": {
        "query": "{{user.message}}",
        "ragPrompt": "{{prompt.rag}}",
        "msgs": "{{prompt.context}}"
      },
```

Here, `{{user.message}}` is a variable representing the templates that can be used to pass additional information when calling the endpoint. The app internally replaces the templates with the actual values. Currently, the following values are available:

```
### User Context Variables
- {{user.message}}: The actual message sent by the user (e.g., "How can I help?")
- {{user.name}}: Username of the message sender (e.g., "john.doe")
- {{user.roles}}: Array of roles assigned to the user (e.g., ["admin", "user"])
- {{user.role}}: Primary role of the user (e.g., "admin")

### Room Context Variables
- {{room.name}}: Display name of the chat room (e.g., "General")

### Prompt Context Variables
- {{prompt.query}}: The user's original message (e.g., "How can I help?")
- {{prompt.context}}: Array of relevant message strings (e.g., ["previous message 1", "previous message 2"])
- {{prompt.rag}}: RAG-specific prompt template (e.g., "Given the context...")
- {{prompt.guardrails}}: Prompt injection prevention rules (e.g., "Ensure responses are...")
```

Keep in mind that the app expects a response to the prompt from the API, so the API must return a text answer, which will be sent to the user.

## Use the Rocket.Chat AI app {#use-the-rocketchat-ai-app}

You can use the app in any of the following ways:

### Create a DM with the AI app {#create-a-dm-with-the-ai-app}

1.  From your workspace menu, click **Create New** \> **Direct messages**.

2.  In the DM, send a prompt with your query, and the bot responds in the thread.

### Mention the Rocket.Chat AI bot {#mention-the-rocketchat-ai-bot}

1.  In any room, type `@rocket-chat-ai.bot` followed by your question or prompt.

2.  The bot responds in the thread. All room members can view the interaction and response.

### Summarize unreads {#summarize-unreads}

1.  In any room, click the **AI Actions** button ![Screenshot 2024-10-28 152634](/img/d360/Screenshot%202024-10-28%20152634.png) from the room actions menu.

2.  Select **Summarize unreads** to receive conversation summaries from the app bot in the same room.

### Summarize discussion rooms {#summarize-discussion-rooms}

1.  In any discussion, click the **AI Actions** button ![Screenshot 2024-10-28 152634](/img/d360/Screenshot%202024-10-28%20152634.png) from the room actions menu.

2.  Select **Summarize room** to receive conversation summaries from the app bot in the same discussion room and in the DM.

### Summarize threads {#summarize-threads}

1.  In any channel, hover over the message in the thread you want to summarize.

2.  Click the **AI Actions** button ![Screenshot 2024-10-28 152634](/img/d360/Screenshot%202024-10-28%20152634.png) from the message actions menu.

3.  Click **Summarize until here**. The AI Assistant will summarize the thread in the thread itself and in the DM.

Note that thread summary is not supported in DMs.

### Summarize livechat conversations {#summarize-livechat-conversations}

1.  In any livechat room, click the **AI Actions** button ![Screenshot 2024-10-28 152634](/img/d360/Screenshot%202024-10-28%20152634.png) from the room actions menu.

2.  Click **Summarize chat**. The AI Assistant will summarize the livechat conversation in the same room. According to the conversation, the bot provides information about the users, the issue, the agent's response, and any follow-up to the conversation.

:::note

Currently, the app summarizes up to a 100 messages.

:::

## Troubleshooting {#troubleshooting}

The app will always show a default error message if there is an error: `An unexpected error occurred, please try again`. If you are an admin, go to the **App Info** page and click on the **Logs** tab to see the different sections of the logs. The logs will help you debug the issue.

If the interaction was a UI interaction, the logs will be listed under the **jobProcessor** section. The following screenshot shows an example:

![](/img/d360/ui_error_log.png)

The logs will be listed under the **executePostMessageSent** section for any other type of interaction. The following screenshot shows an example:

![](/img/d360/non_ui_error_log.png)
