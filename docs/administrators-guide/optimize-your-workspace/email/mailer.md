---
title: "Send Emails to Users"
description: "Learn how to configure the mailer in Rocket Chat. Enable secure communications and reliable email delivery."
slug: /docs/mailer
sidebar_position: 2
custom_edit_url: null
---

# Send Emails to Users
The **Mailer** lets you send custom broadcast emails to users in your workspace, for example, announcements, policy updates, or onboarding follow-ups. It uses your workspace's existing SMTP configuration to deliver the messages, and supports targeting specific users with a query and personalizing content with placeholders.

:::note

The Mailer is for one-off broadcast emails you compose yourself. Transactional emails (password resets, verification, login notifications) are handled separately through [email templates](/docs/customize-email-content#define-email-templates).

:::

## Before you begin {#before-you-begin}

Make sure your workspace's [SMTP settings](/docs/configure-email) are configured. The Mailer relies on SMTP to deliver every email it sends.

## Send a broadcast email {#send-a-broadcast-email}

To open the Mailer, go to **Manage → Workspace → Mailer**.

Fill in the following fields. Required fields are marked with an asterisk (\*).

|                  |                                                                                                                                                                                                                                                                   |
|------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Field            | Description                                                                                                                                                                                                                                                       |
| **From\***       | The sender address shown in the recipient's inbox, for example, `team@example.com`.                                                                                                                                                                               |
| **Dry run**      | When enabled, the email is sent only to the **From** address (which must belong to a valid user) so you can preview how it looks. Disable this to send the email to all targeted users.                                                                           |
| **Query**        | Optional MongoDB-style filter to target specific users. When empty, all workspace users receive the email. Unsubscribed users are automatically excluded. The value must be valid JSON. For details, see [Target users with a query](#target-users-with-a-query). |
| **Subject\***    | The email subject line.                                                                                                                                                                                                                                           |
| **Email body\*** | The HTML body of the email. It must include the `[unsubscribe]` placeholder. For details, see [Email body placeholders](#email-body-placeholders).                                                                                                                |

Click **Send email** to deliver the message.

### Target users with a query {#target-users-with-a-query}

By default, every workspace user receives the email. Use **Query** to narrow the recipient list with a MongoDB-style JSON filter against the user collection.

For example, to email only users created after January 1, 2015:

```
{"createdAt":{"$gt":{"$date":"2015-01-01T00:00:00.000Z"}}}
```

Unsubscribed users are automatically removed from any query result.

### Email body placeholders {#email-body-placeholders}

The body accepts HTML and the following placeholders:

|                 |                                                                          |
|-----------------|--------------------------------------------------------------------------|
| Placeholder     | Description                                                              |
| `[unsubscribe]` | **Required.** Renders the unsubscribe link. Every email must include it. |
| `[name]`        | The recipient's full name.                                               |
| `[fname]`       | The recipient's first name.                                              |
| `[lname]`       | The recipient's last name.                                               |
| `[email]`       | The recipient's email address.                                           |

**Example body:**

```
<p>Dear [name],</p>

<p>The workspace will be updated on Saturday at 10:00 UTC. Expect a short downtime.</p>

<p><a href="[Site_URL]">[unsubscribe]</a></p>
```

The following image shows an example email:

![Example email sent with the Mailer](/img/d360/image-1741331565535.png)

## Next steps {#next-steps}

To change the home page, login page, and room header of your workspace, see [Customize Workspace Layout](/docs/customize-workspace-layout).
