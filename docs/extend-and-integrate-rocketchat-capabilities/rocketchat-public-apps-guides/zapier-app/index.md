---
title: "Zapier App"
slug: /docs/zapier-app
custom_edit_url: null
---

# Zapier App
{{snippet.Premium}}

The Rocket.Chat Zapier app integrates your Rocket.Chat workspace with [Zapier](https://zapier.com/), enabling you to automate workflows and exchange information with various external applications and services. With this integration, your team can cut down on repetitive manual tasks and build automated workflows tailored to your team’s needs.

By integrating Rocket.Chat with Zapier, you unlock the ability to:

- **Automate tasks**: Reduce manual work by setting up workflows that perform actions automatically, such as creating a new channel when a new project is started in your project management tool.

- **Integrate with external applications**: Integrates with other applications and services, such as project management tools, social media platforms, email services, and more.

- **Boost productivity and real-time communication**: Recieve real-time notifications for key events in Rocket.Chat to minimize context switching, helping your team to respond faster and stay aligned on shared goals.

## Rocket.Chat Zapier actions and triggers {#rocketchat-zapier-actions-and-triggers}

The Rocket.Chat Zapier app facilitates automated workflows by connecting specific events inside Rocket.Chat with actions in other applications. These connections are defined by a two-part framework:

1.  **Triggers**: A trigger is an event that starts a workflow. For example, when an event occurs in Rocket.Chat, Zapier captures it and passes the data to the connected app.

2.  **Actions**: An action is a task performed in response to a trigger. Zapier uses the event data to carry out a defined step either in Rocket.Chat or in another connected service. Essentially, a trigger initiates a process, and an action completes it. The following tables list all available triggers and actions for the Rocket.Chat Zapier app.

The following section list all available triggers and actions for the Rocket.Chat Zapier app.

### Rocket.Chat Zapier triggers {#rocketchat-zapier-triggers}

|                                         |                                                                  |
|-----------------------------------------|------------------------------------------------------------------|
| Trigger                                 | Description                                                      |
| `New channel`                           | Triggers when a new Channel is created.                          |
| `New message posted anywhere`           | Triggers when a new message is posted to any public Channel.     |
| `New message posted on public channel`  | Triggers when a message is posted to a specific public Channel.  |
| `New message posted on private channel` | Triggers when a message is posted to a specific private Channel. |
| `Message pinned anywhere`               | Triggers when a message is pinned in any public room.            |
| `New private channel`                   | Triggers when a new private Channel is created.                  |
| `Starred message anywhere`              | Triggers when a message is starred in any public room.           |
| `New user`                              | Triggers when a new user is created.                             |
| `Mentioned on public channel`           | Triggers when a user is mentioned on a public channel.           |

### Rocket.Chat Zapier actions {#rocketchat-zapier-actions}

|                                |                                                                                                                         |
|--------------------------------|-------------------------------------------------------------------------------------------------------------------------|
| Action                         | Description                                                                                                             |
| `Create channel`               | Creates a new Channel.                                                                                                  |
| `Invite user to channel`       | Invites an existing user to an existing public channel. You must be a member of the channel in order to invite someone. |
| `Create private channel`       | Creates a new private channel.                                                                                          |
| `Send channel message`         | Post a new message in a channel.                                                                                        |
| `Send direct message`          | Sends a direct message to a user.                                                                                       |
| `Send private channel message` | Sends a message to a specific private channel.                                                                          |
| `Add reminder`                 | Adds a new reminder.                                                                                                    |
| `Set status`                   | Sets user status.                                                                                                       |
| `Find channel`                 | Searches for a channel. It creates a new channel if none is found.                                                      |
| `Find private channel`         | Searches the workspace for a private channel. Creates a private channel if none is found.                               |
| `Find user by username`        | Finds a user by their username.                                                                                         |

## Install Zapier app {#install-zapier-app}

> You are required to have your workspace on a secured publicly available domain.

To install the Zapier Rocket.Chat app,

1.  Go to **Marketplace** ![](/img/d360/Screenshot%202025-12-23%20130453.png) **\> Explore**.

2.  Search for **Zapier**, then click on the app from the results.

3.  Click **Install** and **Agree** to the required permissions to complete the installation.

After installing, you receive a message from `zapier.bot`. Users can now proceed with [using the Zapier app](/docs/using-zapier-app) to set up automations.
