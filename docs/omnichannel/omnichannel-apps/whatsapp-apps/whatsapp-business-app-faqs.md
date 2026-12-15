---
title: "WhatsApp Business App FAQ"
description: "Review WhatsApp Business App FAQs. Learn how to integrate and enable secure communications in Rocket Chat."
slug: /docs/whatsapp-business-app-faqs
sidebar_position: 5
custom_edit_url: null
---

# WhatsApp Business App FAQ
## New customers {#new-customers}

<details>
<summary>What are available WhatsApp apps?</summary>

In the Rocket.Chat marketplace, the following WhatsApp apps are available for Omnichannel conversations:

- [WhatsApp 360Dialog (Cloud API)](https://docs.rocket.chat/docs/whatsapp-360dialog-cloud-api): This app integrates Rocket.Chat with 360Dialog’s Cloud API.

- [WhatsApp 360Dialog (on-premise API)](https://docs.rocket.chat/docs/whatsapp-360dialog): This app uses 360Dialog’s on-premise API. Note that this app is deprecated.

- [WhatsApp Cloud](https://docs.rocket.chat/docs/whatsapp-cloud-app): This app uses Meta’s official API.

- [WhatsApp Sandbox](https://docs.rocket.chat/docs/whatsapp-sandbox): This app helps you test the Rocket.Chat integration with WhatsApp in a sandbox environment.

</details>

<details>
<summary>Can customers try WhatsApp free of charge? Is there any kind of free trial?</summary>

Not at the moment. We have provided a [WhatsApp Sandbox app](https://docs.rocket.chat/docs/whatsapp-sandbox) to help you test the WhatsApp integration.

</details>

<details>
<summary>Can customers who have community workspaces open tickets about WhatsApp?</summary>

Community workspaces that purchase the app will have access to support for all matters related to WhatsApp. This process should be done by opening a ticket [at Zoho desk](https://desk.rocket.chat/portal/en/signin).

</details>

<details>
<summary>What does a customer who has an old version of WhatsApp need to do to get the new one?</summary>

Existing customers should uninstall the existing WhatsApp app and install the updated one. Before that, they should copy the API key and paste it into the app after installing it.

</details>

<details>
<summary>What is the oldest version of Rocket.chat that supports WhatsApp?</summary>

`3.14.0`

</details>

<details>
<summary>What do we do with air-gapped customers?</summary>

We won’t be able to serve air-gapped customers because the necessity to connect with the 360Dialog proxy is needed to have access to the WhatsApp business API.

</details>

## Billing model {#billing-model}

<details>
<summary>How are charges made?</summary>

In an effort to provide a better experience to our customers, Rocket.Chat will be responsible for sending a single invoice with any other charges due Rocket.Chat.

</details>

## App installation {#app-installation}

<details>
<summary>What to register first? 360Dialog / Facebook?</summary>

The process starts at Rocket.Chat, after installing the App, the user is guided through all the steps. The 360Dialog account is created, the phone number is sent, and the number will be set up and ready for production in less than 10 minutes. It is also essential for the customer to have a Facebook business manager account in the company's name. Check the signup documentation for details on this link.

</details>

<details>
<summary>What are the minimum requirements for registration?</summary>

A Facebook business manager account and a valid phone number can receive calls or SMS.

</details>

## Messaging with WhatsApp {#messaging-with-whatsapp}

<details>
<summary>How does the WhatsApp template messaging work?</summary>

Template messages must be submitted to Facebook for review before they are available for use. It is Facebook that reviews each template and checks that each message complies with their WhatsApp API guidelines.

</details>

<details>
<summary>When to use templates for WhatsApp messaging?</summary>

If a customer initiates messaging with you, Facebook will not charge you for any WhatsApp messages (including template messages) that you send to that customer for up to 24 hours following the last message that the customer sends to you ("customer care window"). Any message you send your customers beyond the customer care window must be a template message. WhatsApp does not charge for incoming messages from the customer side or outgoing messages from the company side as long as they are sent within the 24-hour time window.

To use a message template, WhatsApp (Meta) must approve each message template to avoid spam. Once WhatsApp has approved your template, you can use the message template to send notifications. Templates use placeholder values that can be replaced with dynamic content inside double curly braces when the message is sent. Think of template messages as a conversation starter in a two-way conversation**.**

Visit the [WhatsApp template messaging guide](https://docs.360dialog.com/docs/whatsapp-api/whatsapp-api/template-messaging) for more examples and approval tips.

</details>

<details>
<summary>After the client replies to a message, does it go to the agent who sent it?</summary>

It depends on your current Omnichannel setup, as it can be redirected to a specific department or if it's public. The message will go to the agent who sent it as long as the agent is active. If not, it will be redirected to an active agent. See [WhatsApp endpoints](https://docs.rocket.chat/v1-api/apidocs/send-a-whatsapp-template-message) for more information.

</details>

## Technical questions {#technical-questions}

<details>
<summary>How to register a number?</summary>

To register a new number,

- Copy your newly generated API key from 360Dialog.

- On your Rocket.Chat workspace, click **Connect WhatsApp Number** in the `omnichannel-whatsapp-setup channel.`

  - Paste your API key in **API Key**.

  - Associate this WhatsApp number with a specific **Department**.

  - Set a **Welcome Message**.

  - Set a **Conversation Finished Message**. It is a message sent to your customer when an agent closes the conversation.

  - Set a **Default message for offline service**. This message is sent to your customer when no agents are available online.

- Click **Connect**.

Your WhatsApp number is now connected to Rocket.Chat.

</details>

<details>
<summary>Could it be a number that has already been used by an individual and a corporation?</summary>

Yes, but the number submitted must be a new number that has never been used as an API. If the customer wants to port their number from another broker, 360Dialog provides this service, but it only works through the standard submission form available via the setup channel. It is important to remember that once a number is used as an API, it cannot be used again.

</details>

<details>
<summary>Can it be VOIP / 0800 / Landline?</summary>

Yes, all of them. You can choose whether to receive the code by call or SMS. So, in the case of a landline, you can choose the call. In general, those 0800 lines have an audible response unit (ARU) to distribute the service to the best sector. We also suggest disabling it when you receive the call or configuring it so that the call reaches a functional line.

</details>

<details>
<summary>After using this phone number, can I change the number?</summary>

You can't exactly change the number. You can register a new number and then delete the old one.

</details>

<details>
<summary>After using this phone number, can I use it again?</summary>

A number can only be registered once in the API. If you need to, you can migrate to another vendor. But if the number is excluded, it becomes unfeasible.

</details>

<details>
<summary>Is there a chatbot for WhatsApp?</summary>

One of Rocket.Chat's strength is its integration flexibility capabilities. It means a variety of chatbot solutions can be natively integrated into Rocket.Chat's Omnichannel and offer automated service on WhatsApp for business channels.

</details>

## Support {#support}

<details>
<summary>How to receive support for WhatsApp?</summary>

All issues regarding WhatsApp should be dealt with directly with Rocket.Chat. Our support team will be responsible for any contact with 360Dialog or Facebook if needed.

</details>

<details>
<summary>360 Dialog and Facebook: Who supports it and how?</summary>

The customer will have an account with 360dialog, but Rocket.Chat provides the service and billing, so the first point of contact should always be us, following the guidelines mentioned above.

</details>
