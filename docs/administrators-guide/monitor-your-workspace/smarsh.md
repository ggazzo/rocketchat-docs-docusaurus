---
title: "Archive Messages with Smarsh"
description: "Integrate Smarsh with Rocket Chat. Enable secure archiving, compliance, and resilient communications."
slug: /docs/smarsh
sidebar_position: 9
custom_edit_url: null
---

# Archive Messages with Smarsh
Smarsh is an archiving service for email communications. When the Smarsh connector is enabled, Rocket.Chat sends your workspace chats to a Smarsh email address as `.eml` files at a set interval.

Before you enable Smarsh, fill in the **From email** setting under **Manage** → **Workspace** → **Settings** → **Email** → **SMTP**. The Smarsh connector doesn't work without it.

To configure Smarsh, go to **Manage** → **Workspace** → **Settings** → **Smarsh** and update the following settings:

- **Smarsh enabled**: Enable this option to turn on the Smarsh `.eml` connector.

- **Smarsh email**: The Smarsh email address to send the `.eml` files to.

- **Missing email**: The email to show for a user account when its email address is missing. This generally happens with bot accounts. The default is `no-email@example.com`.

- **Smarsh timezone**: The time zone used for the messages sent to Smarsh. The default is `America/Los_Angeles`.

- **Smarsh interval**: How often Rocket.Chat sends the chats to Smarsh. The options are **Once every 30 seconds**, **Once every 30 minutes** (default), **Once every hour**, and **Once every six hours**.

Click **Save changes**.

## Next steps {#next-steps}

To review messages and users reported in your workspace, see [Moderation](/docs/moderation).
