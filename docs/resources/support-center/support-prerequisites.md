---
title: "Support Prerequisites"
description: "Learn the prerequisites for Rocket Chat support to ensure smooth setup, troubleshooting, and secure communication across your organisation."
slug: /docs/support-prerequisites
sidebar_position: 1
custom_edit_url: null
---

# Support Prerequisites
This guide is a vital resource for understanding the conditions and criteria required to maintain full support eligibility. It provides essential guidance for users and administrators to effectively manage and sustain their Rocket.Chat installations, ensuring they stay updated, secure, and fully operational. By following the guidelines outlined here, you can make informed decisions that enhance the security, efficiency, and longevity of your Rocket.Chat workspace.

## Support window {#support-window}

Ensure that your workspaces are updated to the latest stable versions.

Rocket.Chat provides two support windows depending on the release type: standard releases are supported for six months after their release date, while Long-Term Support (LTS) releases (starting with 7.10.x) are supported for 12 months. Once this period expires, hosted services such as the Push Gateway and Marketplace will cease to function for that particular version. During the support window, Rocket.Chat focuses on delivering security patches and responding to support queries concerning configuration and usage for the versions specified. Any bugs that are not security-related will be addressed solely in future releases.

**Important references**:

- [Supported versions and end-of-life schedule](/docs/version-durability): Verify the final support date of each release version.

- [Release Lifecycle](/docs/releaselifecycle): Learn about Rocket.Chat’s release types and lifecycle.

- [Guidelines for Updating Rocket.Chat](/docs/guidelines-for-updating-rocketchat)

## Workspace requirements for support {#workspace-requirements-for-support}

To obtain official support, your workspace must meet certain requirements to ensure the support request pertains to the Rocket.Chat application and not external factors.

### Installation requirements {#installation-requirements}

- The installation should run the [Docker image](https://github.com/RocketChat/rocketchat-compose) or [Kubernetes helm chart](https://github.com/RocketChat/helm-charts) provided by Rocket.Chat to isolate external factors. This approach ensures efficient support by avoiding issues like missing or outdated dependencies and using non-official versions. If you are not using the official deployment artifact, the support team will do their best to assist and may use their acquired knowledge to provide resolutions whenever possible. Keep in mind that the assistance will mostly be limited to Rocket.Chat and not to deployment errors.

- Additionally, installations must meet the [system requirements](/docs/system-requirements) for a stable Rocket.Chat environment.

### MongoDB version requirements {#mongodb-version-requirements}

Each Rocket.Chat release supports different MongoDB versions. Make sure that your workspaces use a supported version. To update your MongoDB version, see [Review and update MongoDB](/docs/guidelines-for-updating-rocketchat#3-review-and-update-mongodb).

The following table shows the Rocket.Chat releases and their corresponding MongoDB versions:

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="494"><p>Rocket.Chat release</p></th>
<th data-colwidth="494"><p>Supported MongoDB versions</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="494"><p>8.x</p></td>
<td data-colwidth="494"><p><a href="https://www.mongodb.com/docs/manual/release-notes/8.0/">8.0</a> and above (verified with 8.2)</p></td>
</tr>
<tr class="even">
<td data-colwidth="494"><p>7.x</p></td>
<td data-colwidth="494"><p><a href="https://www.mongodb.com/docs/manual/release-notes/6.0-upgrade-replica-set/">6.0</a>, <a href="https://www.mongodb.com/docs/manual/release-notes/7.0-upgrade-replica-set/">7.0</a></p>
<p><a href="https://www.mongodb.com/docs/manual/release-notes/5.0-upgrade-replica-set/">5.0</a> (deprecated)</p></td>
</tr>
<tr class="odd">
<td data-colwidth="494"><p>6.x</p></td>
<td data-colwidth="494"><p><a href="https://www.mongodb.com/docs/manual/release-notes/5.0-upgrade-replica-set/">5.0</a>, <a href="https://www.mongodb.com/docs/manual/release-notes/6.0-upgrade-replica-set/">6.0</a></p>
<p><a href="https://www.mongodb.com/docs/v4.4/release-notes/4.4-upgrade-replica-set/">4.4</a> (deprecated)</p></td>
</tr>
<tr class="even">
<td data-colwidth="494"><p>5.x</p></td>
<td data-colwidth="494"><p>4.4, 5.0<br />
4.2 (deprecated)</p></td>
</tr>
<tr class="odd">
<td data-colwidth="494"><p>4.x</p></td>
<td data-colwidth="494"><p>4.2, 4.4, 5.0</p>
<p>3.6, 4.0 (deprecated)</p></td>
</tr>
<tr class="even">
<td data-colwidth="494"><p>3.x</p></td>
<td data-colwidth="494"><p>3.6, 4.0</p>
<p>3.4 (deprecated)</p></td>
</tr>
<tr class="odd">
<td data-colwidth="494"><p>2.x</p></td>
<td data-colwidth="494"><p>3.6, 4.0</p>
<p>3.4 (deprecated)</p></td>
</tr>
<tr class="even">
<td data-colwidth="494"><p>1.x</p></td>
<td data-colwidth="494"><p>3.4, 3.6, 4.0</p>
<p>3.2 (deprecated)</p></td>
</tr>
</tbody>
</table>

:::note

The supported versions in this table refer to official MongoDB releases. Third-party distributions that are compatible with MongoDB, such as Percona Server for MongoDB, are not officially certified. Using one doesn't affect your eligibility for support, but assistance is mostly limited to Rocket.Chat and doesn't cover issues caused by the database distribution.

:::

:::warning

You can bypass the MongoDB version check by using the environment variable `BYPASS_MONGO_VALIDATION=true`. Use this workaround only when necessary, because it may stop some features from working properly or even prevent the server from starting.

:::

### Client app requirements {#client-app-requirements}

Before the Rocket.Chat mobile app version reaches its end-of-life (EOL), it's crucial to upgrade to ensure you continue to receive official support and have the latest security features. This is particularly important for white-label app users, as they might not receive automatic updates. Ensure you follow the version support dates to maintain optimum app performance and security standards.

For the list of supported browsers, desktop apps, and mobile apps, see [Minimum Requirements for Client Apps](/docs/minimum-requirements-for-client-apps).

### Workspace monitoring and logs {#workspace-monitoring-and-logs}

- Monitoring is required for all supported installations. Refer to [Monitor Workspace Logs and Metrics](/docs/access-workspace-logs) to learn more about the recommended observability stack, which uses Prometheus, Grafana, and Loki.

- While Rocket.Chat doesn't require server or database access, we might request access to logs to identify issues. Potential logs include server logs, web browser logs, and mobile logs.

- If part of the Rocket.Chat interface crashes and the error screen shows a **Copy error details** button, click it to copy the error and environment details. You can paste the copied text into your support ticket.

- If a workspace doesn't load in the desktop app and the **Server Failed to Load** screen shows a **Copy error details** button, click it to copy an error report. The report includes the cause, your app and operating system versions, and the folder that holds the app's log files. You can paste the report into your support ticket. For details, see [Manage Your Desktop App](/docs/manage-your-desktop-app).

## What to do before deprecation {#what-to-do-before-deprecation}

Before the end of the deprecation period for a Rocket.Chat version, we strongly recommend all the workspaces on Rocket.Chat plans to update to a supported version for continued access to cloud services, mobile, and desktop apps.

If you do not wish to update, Rocket.Chat provides workspace owners with a variety of options for managing their workspaces in the manner of their choosing. You must implement the following alternatives to our cloud services and published apps:

- **Mobile and desktop apps**: You must compile each app from our open-source code and publish your own builds to relevant app stores.

- **Push notifications**: You will need to deploy your own push notification server.

- **Apps**: You must develop and sideload your own applications instead of installing them through our Marketplace.

If you have any further questions or require additional clarification, we encourage you to contact our support team for expert assistance.
