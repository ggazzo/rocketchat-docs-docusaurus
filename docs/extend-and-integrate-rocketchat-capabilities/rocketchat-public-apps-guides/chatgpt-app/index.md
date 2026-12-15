---
title: "ChatGPT App"
description: "Learn how to use the ChatGPT app in Rocket Chat. Boost secure collaboration with AI-powered messaging, automation, and intelligent support."
slug: /docs/chatgpt-app
custom_edit_url: null
---

# ChatGPT App
{{snippet.Premium}}

:::warning

- The ChatGPT app is currently in Beta, and some features may not function as expected.

- ChatGPT app will only be available to workspaces running **version 6.3.0 and higher**.

:::

The Rocket.Chat ChatGPT integration is an AI chatbot that enhances text-based communication within organizations. It supports content creation, coding assistance, and summarizes complex reports. The app also offers real-time multilingual translation, adding to its business utility.

Key capabilities include:

- **Threaded Interactions:** Manages and responds to inquiries within conversation threads.

- **Proofreading:** Corrects spelling, punctuation, and grammar in user messages.

- **Summarization:** Creates brief overviews of extensive documents.

- **Tone Customization:** Adjusts communication tone to suit formal or informal contexts.

- **Conversation Indexing:** Keeps track of threaded discussions for contextually relevant responses.

:::warning

The current ChatGPT app version does not support summarizing large threads or conversations, but future updates will include this feature. However, ChatGPT can currently summarize extensive content such as articles, news, and novels.

:::

## Install the ChatGPT app {#install-the-chatgpt-app}

To install the **ChatGPT** app,

- Go to **Marketplace** ![](/img/d360/Screenshot%202025-12-23%20130453.png) **\> Explore**.

- Search for the **ChatGPT** app and click on it.

- Click **Install** and accept the needed permissions to install.

To update the app,

- Go to **Marketplace \> Installed**.

- Search for the **ChatGPT** app and click on the item.

- You will find the **Update** button right below the app name and description.

- Click on the **Update** button and click **Save Changes**.

## Get an OpenAI API key {#get-an-openai-api-key}

The **ChatGPT app** requires [API keys](https://platform.openai.com/docs/quickstart) to authenticate your OpenAI account on Rocket.Chat and make requests.

:::warning

Your OpenAI account must have active billing with credits. For a more detailed guide on billing, refer to [OpenAI's billing questions](https://help.openai.com/en/collections/6864546-billing-questions).

:::

To get your OpenAI API key,

- Log in to your OpenAI account and click on your **profile icon** at the top-right corner of the screen.

- From the profile dropdown, select **View API Keys**.

- If you don't have any API keys, click **+ Create new secret key** button to create a new API key.

- **Copy the API key** to your clipboard. You'll need it for configuring the app in your workspace.

## Configuring the ChatGPT app {#configuring-the-chatgpt-app}

To configure the **ChatGPT app** after installing it in your workspace,

- On the **ChatGPT App Info** screen, navigate to **Settings**.

- Update the required fields:

  - **OpenAI API Key:** Paste the OpenAI API key you copied earlier.

  - **Model**: Select the [OpenAI model](https://developers.openai.com/api/docs/models) to be used. **GPT-4** offers advanced reasoning capabilities, creative collaboration, and improved safety and alignment, but comes with higher usage costs. **GPT-3.5 Turbo** is the best choice for most use cases.

> We now support the GPT-4 model, giving you flexibility to choose between two AI models based on your business needs.

- Click **Save Changes**.

:::warning

The API key used when configuring the app is applied to the entire workspace. Users in your workspace don't need to get their own API keys.

:::

Now that you've successfully installed and configured your **ChatGPT** **app**, proceed to explore [Using the ChatGPT App](/docs/using-the-chatgpt-app).
