---
title: "Rocket.Chat AI FAQ"
slug: /docs/rocket-chat-ai-faq
sidebar_position: 6
custom_edit_url: null
---

# Rocket.Chat AI FAQ
## Rocket.Chat AI app FAQs {#rocketchat-ai-app-faqs}

<details>
<summary>Do users need to bring their own environment components, such as LLMs?</summary>

Yes, users must bring their own LLM deployment. Rocket.Chat does not provide any hosted options. You can also use Cloud LLM inference providers.

</details>

<details>
<summary>What are the requirements for LLMs that can be used with Rocket.Chat?</summary>

The RAI app can connect with any LLM as long as the deployment is an "OpenAI compatible endpoint." For example, you can use Claude or Gemma.

</details>

<details>
<summary>Is the Milvus vector database required?</summary>

Milvus is used for RAG capabilities, and it's not mandatory. Additionally, Rocket.Chat has a dedicated RAI pipeline that handles everything out of the box, with additional features (like encryption and RBAC on data), and can also be used for the Intelligent Search app. If no RAG is configured, the AI app can summarize chats and discussions and run an LLM-only chat in the DM.

</details>

<details>
<summary>Can I search chats with the AI app?</summary>

Use [**AI Search**](/docs/ai-search) to search conversations across your workspace. It uses semantic search to find relevant messages based on the meaning of your query, not just exact keyword matches, and can generate concise answers based on messages you have permission to access.

</details>
