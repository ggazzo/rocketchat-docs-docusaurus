---
title: "System Requirements"
description: "Check Rocket.Chat system requirements to ensure smooth deployment. Learn supported platforms, hardware, and software needs for reliable performance."
slug: /docs/system-requirements
sidebar_position: 1
custom_edit_url: null
---

# System Requirements
This document covers the system requirements for each Rocket.Chat deployment scenario. Use it to choose the hardware, storage, and database configuration your workspace needs, and to check what changes as the workspace grows.

Requirements vary with your organization's size, usage patterns, and deployment method. Review your specifications as the workspace grows.

:::note

For premium workspaces ([Commercial](/docs/our-plans#commercial-plan), [Government](/docs/our-plans#government-plan), [Defense](/docs/our-plans#defense-plan)) or specialized setups like Chat Engine, consult [Rocket.Chat Sales](https://www.rocket.chat/sales-contact) for tailored recommendations.

:::

------------------------------------------------------------------------

## Software requirements {#software-requirements}

Rocket.Chat requires specific software components for the server runtime and database. The required versions change from release to release. The table below lists the versions for [Rocket.Chat 9.1](https://github.com/RocketChat/Rocket.Chat/releases/tag/9.1.0). For any other release, [check the dependency requirements for your version](/docs/check-your-supported-nodejs-and-mongodb-versions).

:::note

If you deploy using the official [Docker image](/docs/deploy-with-docker-docker-compose) or [Helm chart](/docs/deploy-with-kubernetes), Node.js is bundled and managed automatically. However, MongoDB must be installed and maintained separately to be compatible with your Rocket.Chat release.

:::

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="317"><p>Component</p></th>
<th data-colwidth="317"><p>Supported version</p></th>
<th data-colwidth="317"><p>Comments</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="317"><p><strong>MongoDB</strong></p></td>
<td data-colwidth="317"><p>8.0 or later</p></td>
<td data-colwidth="317"><p>Required for Rocket.Chat 9.x. See <a href="/rocketchat-docs-docusaurus/docs/support-prerequisites#mongodb-version-requirements">MongoDB version requirements</a> for the full compatibility table.</p></td>
</tr>
<tr class="even">
<td data-colwidth="317"><p><strong>Node.js</strong></p></td>
<td data-colwidth="317"><ul>
<li><p>22.22.3 or later in the 22.x release</p></li>
</ul>
<ul>
<li><p>24.15.0 or later in the 24.x release</p></li>
</ul></td>
<td data-colwidth="317"><p>Included in the official Docker image and Helm chart. Manual installs must match the version bundled with your Rocket.Chat release.</p></td>
</tr>
</tbody>
</table>

:::note

To confirm the versions for any release, open the **Engine versions** section of that release on the [Rocket.Chat releases page](https://github.com/RocketChat/Rocket.Chat/releases), or run `curl -s https://releases.rocket.chat/<VERSION>/info`.

:::

------------------------------------------------------------------------

## Hardware specifications {#hardware-specifications}

Hardware requirements vary with the expected user load and the workspace [plan](/docs/our-plans). For per-tier deployment topology and scaling guidance, see [Reference architectures by workspace size](/docs/reference-architectures).

|                                                                                                             |                |                           |                  |                   |                                |
|-------------------------------------------------------------------------------------------------------------|----------------|---------------------------|------------------|-------------------|--------------------------------|
| Scenario: [Starter](/docs/our-plans#starter-workspaces) - No high availability - Up to 500 concurrent users |                |                           |                  |                   |                                |
| **Hardware resources**                                                                                      | **vCPU/Cores** | **CPU Clock Speed (GHz)** | **Memory (GiB)** | **Storage (GiB)** | **Number of MongoDB replicas** |
| **Rocket.Chat**                                                                                             | 2              | 3.5 - 5.0                 | 4                | 20                | N/A                            |
| **MongoDB**                                                                                                 | 2              | 3.0                       | 4                | 10                | 3                              |

MongoDB Atlas equivalent (AWS): **M30**.

|                                                                                                                                                                                                          |                |                           |                  |                   |                                |
|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------|---------------------------|------------------|-------------------|--------------------------------|
| Scenario: [Commercial](/docs/our-plans#commercial-plan) \| [Government](/docs/our-plans#government-plan) \| [Defense](/docs/our-plans#defense-plan) - High availability - More than 500 concurrent users |                |                           |                  |                   |                                |
| **Hardware resources**                                                                                                                                                                                   | **vCPU/Cores** | **CPU Clock Speed (GHz)** | **Memory (GiB)** | **Storage (GiB)** | **Number of MongoDB replicas** |
| **Rocket.Chat**                                                                                                                                                                                          | 4              | 4.0 - 5.0                 | 8-12             | 20                | N/A                            |
| **MongoDB**                                                                                                                                                                                              | 2              | 3.0                       | 8-16             | 20-80             | 3                              |

MongoDB Atlas equivalent (AWS): **M30**.

For deployments above **5,000 concurrent users**, run Rocket.Chat as microservices on Kubernetes and size each component as follows:

- **Rocket.Chat**: 16 vCPU, 12 GiB Memory, 40 GB Storage

- **MongoDB (per replica**): 4 vCPU, 16 GiB Memory, 80 GB Storage

:::note

The specifications above are minimum requirements. Exact specifications depend on your expected concurrent users and workload. More accurate recommendations can be provided during negotiation when purchasing a [plan](/docs/our-plans).

:::

------------------------------------------------------------------------

## Database recommendations {#database-recommendations}

For high availability, a **MongoDB replica set of 3 members** is strongly recommended. This setup ensures that if one server fails, the others can take over, preventing downtime. You can either self-manage this or use a managed service like **MongoDB Atlas** to monitor and adjust storage regularly based on usage.

:::note

Always verify that your deployment uses a [supported MongoDB version](/docs/support-prerequisites#mongodb-version-requirements).

:::

------------------------------------------------------------------------

## File storage recommendations {#file-storage-recommendations}

Rocket.Chat recommends using object storage services like Amazon S3, Google Cloud Storage (GCS), or MinIO for file uploads. GridFS is **not** recommended.

To estimate your storage needs, consider the average file size and upload frequency of your users. For example:

If you have 100 concurrent users, and each user uploads an average of 5 MB of attachments per month, your minimum yearly storage would be:

- 100 users × 5 MB/user/month × 12 months = 6,000 MB or 6 GB

For more details, see [recommendations for file uploads](https://docs.rocket.chat/docs/recommendations-for-file-upload).

------------------------------------------------------------------------

## Network ports requirements {#network-ports-requirements}

Rocket.Chat deployments expose a minimal set of ports externally. These ports are reachable by users or the public internet, unless the workspace is air-gapped. Components also use internal ports to reach each other, which are covered below the table.

|      |          |                                                                                              |
|------|----------|----------------------------------------------------------------------------------------------|
| Port | Protocol | Purpose                                                                                      |
| 443  | TCP      | The primary entry point. It handles all HTTPS traffic from web, desktop, and mobile clients. |
| 80   | TCP      | Used for initial HTTP connection. It redirects immediately to 443 (SSL).                     |

Internal ports are not exposed to users. If MongoDB runs on a separate host, port `27017` must be open between Rocket.Chat and the database. See [Configure external MongoDB for Rocket.Chat](/docs/configure-external-mongodb-for-rocket-chat). Microservices and monitoring setups need further internal ports; check the deployment guide for your setup.

:::note

For desktop and mobile apps software requirements, refer to [Requirements for Client Apps](/docs/minimum-requirements-for-client-apps).

:::

------------------------------------------------------------------------

## Related topics {#related-topics}

- [Reference architectures by workspace size](/docs/reference-architectures)

- [Check your supported Node.js and MongoDB versions](/docs/check-your-supported-nodejs-and-mongodb-versions)

- [Guidelines for updating Rocket.Chat](/docs/guidelines-for-updating-rocketchat)

- [Recommendations for file uploads](https://docs.rocket.chat/docs/recommendations-for-file-upload)

- [Minimum requirements for client apps](/docs/minimum-requirements-for-client-apps)
