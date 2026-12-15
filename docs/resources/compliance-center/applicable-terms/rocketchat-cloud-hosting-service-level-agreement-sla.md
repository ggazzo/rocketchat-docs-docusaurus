---
title: "Rocket.Chat Cloud Hosting Service Level Agreement (SLA)"
description: "Explore Rocket.Chat\u2019s Cloud Hosting SLA: uptime commitments, support levels, incident management & cloud service guarantees for enterprise reliability."
slug: /docs/rocketchat-cloud-hosting-service-level-agreement-sla
sidebar_position: 7
custom_edit_url: null
---

# Rocket.Chat Cloud Hosting Service Level Agreement (SLA)
Cloud-hosted workspaces are deployed on Rocket.Chat’s Cloud Hosting Service, where the infrastructure is managed by Rocket.Chat for optimal security, reliability, and performance. This option is ideal for organizations seeking expert-managed infrastructure, while retaining control over their workspace configuration and data.

This document outlines the Service Level Agreement (SLA) for Rocket.Chat's Cloud Hosting Services. It is designed to provide comprehensive information on the hosting options, support, and service levels offered to our customers. This SLA is applicable to each account utilizing Rocket.Chat's Cloud Hosting Services. Terms not defined in this document are as per the meanings set forth in the Rocket.Chat Agreement.

## **Hosting tiers overview** {#hosting-tiers-overview}

Rocket.Chat offers three distinct Cloud Hosting tiers:

1.  **Standard cloud**: ![](/img/d360/Deprecated%20%281%29.png) This option features a single-tenant workspace within a shared resource cluster. Standard Cloud includes self-service environment management tools and limited cloud support services. The [Cloud hosting comparison](/docs/rocketchat-cloud-hosting-service-level-agreement-sla#cloud-hosting-comparison) table below provides detailed information.

2.  **Premium cloud**: This tier is accessible through explicit purchase and contract. It offers isolated workspaces with pre-allocated resources in a shared environment. Premium Cloud subscribers benefit from enhanced support services, as detailed in the [Cloud hosting comparison](/docs/rocketchat-cloud-hosting-service-level-agreement-sla#cloud-hosting-comparison) table below.

3.  **Dedicated private cloud**: Also requiring explicit purchase and contract, this option provides a dedicated environment with custom regional hosting and usage limits, dedicated hardware, Kubernetes nodes, and MongoDB Atlas with a high-availability load balancer. Additionally, it offers custom integration support (including private apps built with the Rocket.Chat Apps-Engine), SSL certificates, and SMTP configuration. You also have the option to freeze your Rocket.Chat workspace versions within the supported version window. It includes all services under Premium hosting, with additional support/services available on a quoted basis.

:::note

Contact our [Sales team](https://www.rocket.chat/sales-contact) for cloud-hosted workspace services.

:::

## Cloud hosting comparison {#cloud-hosting-comparison}

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="381"><p><strong>Services</strong></p></th>
<th data-colwidth="381"><p><strong>Standard cloud</strong> <img src="/rocketchat-docs-docusaurus/img/d360/Deprecated%20%281%29.png" /></p></th>
<th data-colwidth="381"><p><strong>Premium cloud</strong></p></th>
<th data-colwidth="381"><p><strong>Dedicated private cloud</strong></p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="381"><p><strong>Infrastructure</strong></p></td>
<td data-colwidth="381"><p>Shared infrastructure</p></td>
<td data-colwidth="381"><p>Shared infrastructure</p></td>
<td data-colwidth="381"><p>Dedicated Infrastructure:</p>
<ul>
<li><p>Kubernetes</p></li>
<li><p>EC2 instances</p></li>
<li><p>Mongo Atlas</p></li>
<li><p>Network</p></li>
<li><p>Monitoring stack</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="381"><p><strong>Supported regions</strong></p></td>
<td data-colwidth="381"><p>Default region</p></td>
<td data-colwidth="381"><p>Available in select regions (rate adjustments apply)</p></td>
<td data-colwidth="381"><p>Customer selection of regions (rate adjustments apply)</p></td>
</tr>
<tr class="odd">
<td data-colwidth="381"><p><strong>Version upgrades</strong></p></td>
<td data-colwidth="381"><p>Continuous version upgrades and patches</p></td>
<td data-colwidth="381"><p>Scheduled version upgrades with a 30-day postponement option for major releases. Continuous patch application with no opt-out.</p></td>
<td data-colwidth="381"><p>Workspace owners can freeze software versions within the supported version window. Continuous patch application with no opt-out.</p></td>
</tr>
<tr class="even">
<td data-colwidth="381"><p><strong>Availability</strong></p></td>
<td data-colwidth="381"><p>Best efforts</p></td>
<td data-colwidth="381"><p>Availability: 99.9%</p>
<p>(ex scheduled downtime)</p></td>
<td data-colwidth="381"><p>Availability: 99.9%</p>
<p>(ex scheduled downtime)</p></td>
</tr>
<tr class="odd">
<td data-colwidth="381"><p><strong>Add-on deployments</strong></p></td>
<td data-colwidth="381"><ul>
<li><p>Matrix homeserver: None</p></li>
<li><p>Asterisk server: None</p></li>
</ul></td>
<td data-colwidth="381"><ul>
<li><p>Matrix homeserver: Available</p></li>
<li><p>Asterisk server: Available</p></li>
</ul></td>
<td data-colwidth="381"><ul>
<li><p>Matrix homeserver: Available</p></li>
<li><p>Asterisk server: Available</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="381"><p><strong>Workspace provisioning</strong></p></td>
<td data-colwidth="381"><p>On-demand</p></td>
<td data-colwidth="381"><p>3 business days</p></td>
<td data-colwidth="381"><p>Quoted delivery</p></td>
</tr>
<tr class="odd">
<td data-colwidth="381"><p><strong>Usage limits</strong></p></td>
<td data-colwidth="381"><ul>
<li><p>Users: 500</p></li>
<li><p>API rate limit: Default rate limit</p></li>
<li><p>File storage: 50 GB</p></li>
<li><p>Custom integrations (including private apps): None</p></li>
<li><p>Omnichannel conversations: 5,000/month</p></li>
</ul></td>
<td data-colwidth="381"><ul>
<li><p>Users: 3000</p></li>
<li><p>API rate limit: Configurable</p></li>
<li><p>File storage: 250 GB</p></li>
<li><p>Custom integrations (including private apps): None</p></li>
<li><p>Omnichannel conversations: No limit</p></li>
</ul></td>
<td data-colwidth="381"><ul>
<li><p>Users: Quoted to size</p></li>
<li><p>API rate limit: Configurable</p></li>
<li><p>File storage: Quoted to size</p></li>
<li><p>Custom integrations (including private apps): Quoted to size</p></li>
<li><p>Omnichannel conversations: Quoted to size</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="381"><p><strong>Cloud support</strong></p></td>
<td data-colwidth="381"><ul>
<li><p>Scheduled backups</p></li>
<li><p>24x7 resource pool monitoring</p></li>
<li><p>Exports on request</p></li>
<li><p>Custom domains</p></li>
</ul></td>
<td data-colwidth="381"><ul>
<li><p>Scheduled backups</p></li>
<li><p>24x7 resource pool monitoring</p></li>
<li><p>Exports on request</p></li>
<li><p>Custom domains</p></li>
<li><p>Automated scaling</p></li>
<li><p>Custom network configuration</p></li>
<li><p>Custom firewall rules</p></li>
<li><p>Routing rules</p></li>
<li><p>Static Outbound IPs Static Load balancer IPs</p></li>
<li><p>IP isolation</p></li>
</ul></td>
<td data-colwidth="381"><ul>
<li><p>Scheduled backups</p></li>
<li><p>24x7 resource pool monitoring</p></li>
<li><p>Exports on request</p></li>
<li><p>Custom domains</p></li>
<li><p>Automated scaling</p></li>
<li><p>Custom network configuration</p></li>
<li><p>Custom firewall rules</p></li>
<li><p>Routing rules</p></li>
<li><p>Dedicated Outbound IPs Dedicated Load balancer IPs</p></li>
<li><p>IP isolation</p></li>
<li><p>Custom SSL certificates</p></li>
<li><p>Custom integrations support</p></li>
<li><p>Custom SMTP configuration</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="381"><p><strong>Support summary</strong></p></td>
<td data-colwidth="381"><ul>
<li><p>Outage notification: Status dashboard</p></li>
<li><p>Support: 24x7</p></li>
<li><p>Response: See support matrix</p></li>
</ul></td>
<td data-colwidth="381"><ul>
<li><p>Outage notification: Status dashboard</p></li>
<li><p>Support: 24x7</p></li>
<li><p>Response: See support matrix</p></li>
</ul></td>
<td data-colwidth="381"><ul>
<li><p>Outage notification: Status dashboard</p></li>
<li><p>Support: 24x7</p></li>
<li><p>Response: See support matrix</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="381"><p><strong>Support matrix</strong></p></td>
<td data-colwidth="381"><ul>
<li><p>Support coverage: 12x5</p></li>
<li><p>RTO: Best efforts</p></li>
</ul></td>
<td data-colwidth="381"><ul>
<li><p>Support coverage: 24x7</p></li>
<li><p>RTO:</p>
<ul>
<li><p>High severity</p></li>
<li><p>Mid severity</p></li>
<li><p>Low severity</p></li>
</ul></li>
</ul></td>
<td data-colwidth="381"><ul>
<li><p>Support coverage: 24x7</p></li>
<li><p>RTO:</p>
<ul>
<li><p>High severity</p></li>
<li><p>Mid severity</p></li>
<li><p>Low severity</p></li>
</ul></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="381"><p><strong>Data encryption</strong> (all cloud tiers)</p></td>
<td colspan="3" data-colwidth="381,381,381"><p>In transit: Data will always be encrypted in transit as we use protocols such as TLS.</p>
<p>At rest: We encrypt data at rest by enabling S3 encryption and database encryption.</p></td>
</tr>
</tbody>
</table>

:::note

Custom integrations include private apps that you build with the Rocket.Chat Apps-Engine. You can install private apps only on a Dedicated private cloud workspace. Standard cloud and Premium cloud workspaces run on shared infrastructure and do not support private app installation. See [Manage Private Apps](/docs/rocketchat-private-apps) for details.

:::

## **Cloud support and SLA** {#cloud-support-and-sla}

Rocket.Chat's Cloud Support varies based on the chosen hosting tier. The cloud hosting comparison table above outlines the differences in support available for each tier. It's important to note that the SLA for Cloud Hosting is distinct from SLAs applicable to other Rocket.Chat Services.

### **Key SLA components:** {#key-sla-components}

- **Uptime target SLA**: Deviations from the reference architecture void the uptime target SLA unless an alternate solution is approved in writing to ensure that the uptime target SLA is still maintained. Please note that there is no SLA guarantee for Standard Cloud and any customer-requested deviations from the reference architecture.

- **Deployment schedule**: Premium and Dedicated Hosting deployments must be scheduled and documented in the Customer’s Ordering Document.

- **Service scope**: Includes specific services provided, with limitations and restrictions detailed for each tier.

**Additional Services**

- **Microservices architecture**: All workspaces deployed under Premium and Dedicated Private Cloud Services are built on the microservices architecture.

- **Version updates and upgrades**: Updates to our Cloud Services occur periodically, and the policies governing these updates vary based on the selected Cloud Hosting type. It is essential to understand that certain hosting options provide the flexibility for customers to reschedule updates. However, this is not the case for some services such as the Standard Cloud, where rescheduling updates is not an available option.

- **Usage limits**: As stated in the Hosting Comparison Table, usage limits in Cloud Hosting differ based on the tier you have contracted. You can view your current usage details by accessing the administrator control panel, and following the [instructions](/docs/workspace). Please be aware that surpassing these established usage limits could impact the availability of the Cloud Services we offer.

## **Definitions** {#definitions}

- **Shared infrastructure**: Multiple users or tenants utilize the same computing resources in a shared environment.

- **Dedicated infrastructure**: A model where computing resources, such as servers, storage, and networking infrastructure, are exclusively allocated to a single customer or tenant. This approach provides increased security, performance, and flexibility for customers with high security or performance requirements or those who need to meet specific regulatory or compliance standards. Unlike shared infrastructure, dedicated infrastructure is not shared with other customers.

- **Kubernetes**: An open-source platform for automating deployment, scaling, and management of containerized applications.

- **EC2 instances**: Virtual machines provided by AWS for running applications in the cloud. They provide scalable computing resources that can be customized to meet specific requirements.

- **MongoDB atlas**: A cloud database service by MongoDB that manages and scales MongoDB databases.

- **Virtual Private Cloud (VPC)**: A virtual network infrastructure for creating and managing a private network in the cloud.

- **Service scope**: refers to the range of services included in Rocket.Chat Cloud Services offered to the customer. It encompasses the features, functionalities, and capabilities that come with the customer's subscription, along with any applicable limitations or restrictions.

- **Updates**: refer to small modifications made to the Rocket.Chat software primarily aimed at rectifying bugs, introducing minor features, or enhancing performance. Generally offered at no extra cost, these updates do not majorly alter the software's version or its core functionalities. An example of such an update could be a web browser version upgrade that incorporates minor bug fixes and security enhancements.

- **Upgrades** refer to substantial changes to software that typically involve a significant overhaul of the software's functionality or architecture. Upgrades may require additional payment or subscription fees and introduce new features or capabilities. They may also require additional fees or a different subscription plan.

------------------------------------------------------------------------

## FAQs {#faqs}

### Hosting tiers {#hosting-tiers}

<details>
<summary>What’s the difference between self-managed and cloud-hosted workspaces in Rocket.Chat?</summary>

The fundamental difference lies in who manages the infrastructure and where the data resides. A self-managed workspace is hosted on your infrastructure, giving you full control, while a cloud-hosted workspace is hosted entirely by Rocket.Chat for a hassle-free experience.

|                                                                                                                                                                                             |                                                                                                                                                                              |
|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Self-managed workspace                                                                                                                                                                      | Cloud-hosted workspace                                                                                                                                                       |
| You deploy and host Rocket.Chat on your own servers or preferred infrastructure.                                                                                                            | Your workspace is deployed and hosted on Rocket.Chat’s managed cloud infrastructure using our hosting service.                                                               |
| You have full control and ownership of your data.                                                                                                                                           | Your data is maintained by Rocket.Chat on our secure cloud infrastructure.                                                                                                   |
| Available on all [Rocket.Chat plans](/docs/our-plans).                                                                                                                                      | Available only on the premium plans ([Commercial](/docs/our-plans#commercial-plan), [Government](/docs/our-plans#government-plan), [Defense](/docs/our-plans#defense-plan)). |
| Ideal for organizations with strict compliance, security, or data sovereignty requirements.                                                                                                 | Ideal for teams that prefer zero infrastructure overhead and optimized performance.                                                                                          |
| To get started, visit [Deploy a Self-Managed Workspace](https://docs.rocket.chat/docs/deploy-rocketchat#deploy-selfmanaged-workspaces) and choose a deployment method that fits your setup. | To get started, see the [Hosting tiers overview](#hosting-tiers-overview) and contact our [Sales team](https://www.rocket.chat/sales-contact).                               |

</details>

<details>
<summary>How do I migrate between Premium cloud and Dedicated private cloud?</summary>

To request a migration between hosting tiers, [contact our Sales team](https://www.rocket.chat/sales-contact) for assistance.

</details>

<details>
<summary>Will my data be preserved when migrating between hosting tiers?</summary>

Yes. During the migration, we perform a complete backup of your data and restore it in the new environment, ensuring no data loss.

</details>

<details>
<summary>Which hosting tier includes custom DevOps services?</summary>

Custom DevOps services are available exclusively on the Dedicated private cloud tier.

</details>

### Cloud-hosted workspaces {#cloud-hosted-workspaces}

<details>
<summary>Do I need to manually register and apply a license to my newly created cloud-hosted workspace?</summary>

No. Since Rocket.Chat handles the provisioning, your workspace will be automatically registered and the appropriate license corresponding to your purchased plan will be applied before it is handed over to you.

</details>

<details>
<summary>Can I access Grafana or other infrastructure metrics for my cloud-hosted workspace?</summary>

No. Since Rocket.Chat manages and monitors the underlying infrastructure, direct access to Grafana or similar monitoring tools is restricted to our internal team to ensure optimal service and stability.

</details>

<details>
<summary>Can I have direct access to the database of my cloud-hosted workspace?</summary>

No. While you own your database, direct access is restricted as it can impact our regular maintenance and workflow processes. If you have specific data requirements, please discuss them with the Sales team while purchasing your hosting plan.

</details>

<details>
<summary>If I decide to discontinue my Cloud Hosting service, can I get an export of my workspace data?</summary>

Yes. You retain ownership of your data, and we can provide a complete export of your workspace contents.

**To request your data export**, [contact Rocket.Chat Support](/docs/support-center) and request a MongoDB export for your cloud-hosted workspace. The export includes all your messages, users, channels, and associated metadata.

If you plan to use this data to set up a new workspace later, you must disable Two-Factor Authentication (2FA) on your workspace before the export process begins.

**To disable 2FA**:

1.  Go to **Manage → Workspace → Settings → Accounts → Two Factor Authentication**.

2.  Toggle off **Enable Two Factor Authentication**.

</details>

<details>
<summary>Can I migrate my existing cloud-hosted workspace to a self-managed workspace?</summary>

Yes. Migrating your workspace involves transferring your data (including messages, channels, and uploaded files) to the new infrastructure. If you're planning to move from a cloud-hosted Rocket.Chat workspace to a self-managed workspace, refer to [Migrate from Cloud-Hosted to Self-Managed Workspace](/docs/migrate-from-cloud-hosted-to-self-managed-workspace).

</details>
