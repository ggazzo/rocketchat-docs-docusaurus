---
title: "Bitbucket Cloud App"
slug: /docs/bitbucket-cloud-app
sidebar_position: 3
custom_edit_url: null
---

# Bitbucket Cloud App
{{snippet.Premium}}

The Rocket.Chat Bitbucket Cloud app streamlines collaboration by connecting your Bitbucket Cloud repositories directly with your Rocket.Chat workspace. With this app, development teams can receive real-time notifications about commits, pull requests, and other repository events, without leaving Rocket.Chat.

This guide walks you through setting up the integration so your team can stay informed and take action faster, all within your existing workflows.

:::note

Admin access on Bitbucket is required to set up this integration.

:::

## Installing the Bitbucket Cloud app {#installing-the-bitbucket-cloud-app}

To install the Bitbucket Cloud app in Rocket.Chat:

1.  Navigate to **Marketplace** ![](/img/d360/Screenshot%202025-12-23%20130453.png) \> **Explore**.

2.  Search for the **Bitbucket Cloud**.

3.  Click **Install**, then review and accept the required permissions.

## Configuring a Bitbucket repository to use the Rocket.Chat Bitbucket app {#configuring-a-bitbucket-repository-to-use-the-rocketchat-bitbucket-app}

### Step 1. Set up your Bitbucket repository {#step-1-set-up-your-bitbucket-repository}

1.  Login to your Bitbucket account.

2.  Create a new repository, or select an existing one you wish to integrate with Rocket.Chat.

3.  Copy the repository URL. You will need this URL for the subsequent configuration steps.

### Step 2. Connect Rocket.Chat to your Bitbucket repository {#step-2-connect-rocketchat-to-your-bitbucket-repository}

1.  In Rocket.Chat, navigate to the channel where you want to receive Bitbucket notifications.

2.  In the message input field of the channel, run the following slash command, replacing `[YOUR_REPO_URL]` with the URL you copied in Step 1:

    ```
    /bitbucket connect [YOUR_REPO_URL]
    ```

    **Example:** If your repository URL is `git clone https://bitbucket.org/your-team/your-repo`, the command would be:

    ```
    /bitbucket connect https://bitbucket.org/your-team/your-repo
    ```

3.  Press `Enter`. You will receive a confirmation message that includes a unique URL. This URL is crucial for setting up your webhook in Bitbucket in the next step.

### Step 3. Configure a Webhook in Bitbucket {#step-3-configure-a-webhook-in-bitbucket}

Now, you need to set up a webhook in Bitbucket to send event data to Rocket.Chat:

1.  In your Bitbucket repository, navigate to **Repository settings**.

2.  In the left sidebar, under "Workflow," click **Webhooks**.

3.  Click the **Add webhook** button.

4.  Fill out the following details for your new webhook:

    a\. **Title:** Enter a descriptive name for the webhook (e.g., `Rocket.Chat Notifications`).

    b\. **URL:** Paste the unique URL you received in Rocket.Chat after running the `/bitbucket connect` command (from Step 2).

    c\. **Triggers:** Select the specific events for which you want to receive notifications in Rocket.Chat.

5.  Click **Save** to finalize the webhook configuration.

:::note

To learn more about how webhooks work in general, you can check out the [Bitbucket documentation on webhooks](https://support.atlassian.com/bitbucket-cloud/docs/manage-webhooks/).

:::

**Note:**

- After saving, you will see your newly configured webhook listed under "Repository hooks." From here, you can view, edit, or delete the webhook if needed.

- To monitor events and troubleshoot, ensure that "Request history collection" is enabled for the webhook. This allows you to view the delivery logs and responses from Rocket.Chat.

### Step 4. Test the integration {#step-4-test-the-integration}

To confirm your integration is working correctly:

1.  In your Bitbucket repository, perform a change that triggers one of the events you selected for the webhook (e.g., create a new pull request, push a commit, or merge a branch).

2.  Navigate back to your Rocket.Chat channel. If the integration is configured correctly, you should now see a notification showing the details of the change, including the contributor and a summary of the event.

:::note

For notifications to appear in Rocket.Chat, ensure the channel you connected (in Step 2) is a **public channel**. Some integrations may require additional configuration or may not fully support private channels for real-time notifications. If you are not receiving notifications, confirm your channel's visibility settings.

:::

## Troubleshooting {#troubleshooting}

If you encounter issues or need further assistance:

- **View available commands:** For a comprehensive list of all available Bitbucket commands within Rocket.Chat, type `/bitbucket help` in your designated Rocket.Chat channel and press `Enter`.

- **Adjust webhook settings:** To modify your webhook configuration, including the URL, triggers, or to review delivery history, revisit the **Webhooks** section within your Bitbucket repository settings.

You have now successfully set up and tested the Bitbucket integration with Rocket.Chat. With this configuration, your team will receive real-time notifications directly in your designated channel, ensuring everyone stays informed about important updates and changes within your Bitbucket repository.
