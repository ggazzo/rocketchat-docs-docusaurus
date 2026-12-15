---
title: "Collaboard App"
description: "Learn how to set up the Collaboard app in Rocket Chat. Enable secure visual collaboration and interactive teamwork within your platform."
slug: /docs/collaboard-app
custom_edit_url: null
---

# Collaboard App
The Collaboard app delivers powerful visual collaboration right inside your Rocket.Chat workspace. It enables teams to brainstorm, plan, and manage projects using [Collaboard’s](https://www.collaboard.app/) online whiteboard, without leaving Rocket.Chat. By streamlining idea generation and communication, it helps transform conversations into concrete actions. This guide will walk you through setting up the Collaboard app in Rocket.Chat and linking it to your Collaboard account.

## Prerequisite

- A Collaboard Enterprise account

## Create a Collaboard API key

To integrate the Collaboard app with Rocket.Chat, you'll need a Collaboard API key. Be sure you have a Collaboard account and an available API key before you start the integration process. If not, you can create a Collaboard API key with these steps:

- Navigate to your Collaboard profile and go to **API keys.**

- Click the **Create API key** button. Add your preferred **Title** and **Duration in minutes** for the API key.

- Click **Create API key** and the API key is generated for you.

- Copy the API key to your clipboard. You'll need it for configuring the app in your workspace.

:::note

API keys are only available on the Collaboard Enterprise plan.

:::

## Install the Collaboard app

To install the Collaboard app,

- Go to **Marketplace** ![](/img/d360/Screenshot%202025-12-23%20130453.png) **\> Explore**.

- Search for **Collaboard**, then click on the app from the results.

- Click **Install** and agree to the Terms & Policy. Review the required permissions and click **Agree** to complete the installation.

## Configure the Collaboard app

To configure the Collaboard app after installing it,

- On the **Collaboard App Info screen**, navigate to **Settings** and update the following fields:

  <table data-borderstyle="solid" width="770">
  <colgroup>
  <col style="width: 50%" />
  <col style="width: 50%" />
  </colgroup>
  <tbody>
  <tr class="header">
  <th data-colwidth="304"><p><strong>Field</strong></p></th>
  <th data-colwidth="466"><p>Description</p></th>
  </tr>
  &#10;<tr class="odd">
  <td data-colwidth="304"><p><strong>Application hostname*</strong></p></td>
  <td data-colwidth="466"><p>The client host. By default, it is <code>web.collaboard.app</code>. Update this if you're using a different region or a self-hosted instance:</p>
  <ul>
  <li><p>WEB→web.collaboard.app</p></li>
  <li><p>Switzerland→ch.collaboard.app</p></li>
  <li><p>Germany →de.collaboard.app</p></li>
  <li><p>On-premise → Use your custom domain.</p></li>
  </ul>
  <p>Do not include https://.</p></td>
  </tr>
  <tr class="even">
  <td data-colwidth="304"><p><strong>API endpoint*</strong></p></td>
  <td data-colwidth="466"><p>The client host API endpoint. By default, it is <code>api.collaboard.app</code>. This is the API base URL for your selected environment. Update this you're using a different region or a self-hosted instance:</p>
  <ul>
  <li><p>WEB→<code>api.collaboard.app</code></p></li>
  <li><p>Switzerland→<code>ch.api.collaboard.app</code></p></li>
  <li><p>Germany→<code>de.api.collaboard.app</code></p></li>
  <li><p>On-premise → Use the API endpoint configured during the Collaboard installation</p></li>
  </ul>
  <p>Do not include https://.</p></td>
  </tr>
  <tr class="odd">
  <td data-colwidth="304"><p><strong>API key*</strong></p></td>
  <td data-colwidth="466"><p>Paste the API key you created in your Collaboard account. This key connects your Rocket.Chat workspace to your Collaboard projects.</p></td>
  </tr>
  <tr class="even">
  <td data-colwidth="304"><p><strong>Registered users</strong></p></td>
  <td data-colwidth="466"><p>Set access permissions for registered Collaboard users when they open a Collaboard project link from your workspace:</p>
  <ul>
  <li><p>No access: Registered Collaboard users can not create or acesss a project from your workspace</p></li>
  <li><p>Can view: The project is read-only for registered Collaboard users.</p></li>
  <li><p>Can edit: Registered Collaboard users can view and edit the project.</p></li>
  </ul></td>
  </tr>
  <tr class="odd">
  <td data-colwidth="304"><p><strong>Guest users</strong></p></td>
  <td data-colwidth="466"><p>Set the access permissions for guest Collaboard users when they open a Collaboard project link from your workspace:</p>
  <ul>
  <li><p>No access: Guest users will be required to sign in to view the project.</p></li>
  <li><p>Can view: The project is read-only for guest Collaboard users.</p></li>
  <li><p>Can edit: Guest users can view and edit the project.</p></li>
  </ul></td>
  </tr>
  <tr class="even">
  <td data-colwidth="304"><p><strong>Validity</strong></p></td>
  <td data-colwidth="466"><p>Define the project link validity period (in minutes). After this time, the access link to the project from Rocket.Chat will expire.</p></td>
  </tr>
  <tr class="odd">
  <td data-colwidth="304"><p><strong>Require user identification</strong></p></td>
  <td data-colwidth="466"><p>If enabled, guest users must enter their <strong>name</strong> and <strong>email</strong> before accessing the project. This adds a layer of accountability.</p></td>
  </tr>
  </tbody>
  </table>

- Click **Save Changes**.

You're now ready to start using Collaboard from within your Rocket.Chat workspace. The [next section](/docs/collaboard-app) covers how to use the Collaboard app to create and share whiteboards from Rocket.Chat.
