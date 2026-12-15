---
title: "Deployment Guide"
description: "Follow step-by-step instructions to deploy Rocket.Chat on your preferred environment with secure, scalable, and efficient collaboration setup"
slug: /docs/deployment-guide
custom_edit_url: null
---

# Deployment Guide
Rocket.Chat offers multiple deployment options to suit different infrastructure needs, including self-managed servers, cloud-hosted setups, and secure air-gapped environments. This guide covers deployment options, scaling strategies, data migration, and directory integration to help you align Rocket.Chat with your organization’s infrastructure.

![Airgap](/img/d360/Air-gapped%281%29.svg)

#### Deploy air-gapped workspaces {#deploy-airgapped-workspaces}

Set up an [air-gapped workspace](/docs/rocketchat-air-gapped-deployment) to run Rocket.Chat without internet access, suitable for high-security or regulated environments.

![Cloud-hosted](/img/d360/Cloud%20hosted.svg)

#### Launch cloud-hosted workspaces {#launch-cloudhosted-workspaces}

Use our premium dedicated [cloud hosting service](/docs/rocketchat-cloud-hosting-service-level-agreement-sla) to launch and scale your workspace easily without handling any infrastructure.

------------------------------------------------------------------------

#### Deploy self-managed workspaces {#deploy-selfmanaged-workspaces}

Take full control over your infrastructure and data by deploying Rocket.Chat on your own server. Before you begin, visit the [System Requirements guide](/docs/system-requirements) to ensure your environment meets the specification requirements.

Then, select a recommended on-premise deployment method that fits your setup:

![](/img/d360/Docker%281%29.svg)

#### Docker {#docker}

Install and set up Rocket.Chat with [Docker & Docker Compose](/docs/deploy-with-docker-docker-compose) .

![](/img/d360/Kubernetes%281%29.svg)

#### Kubernetes {#kubernetes}

Use the official Helm chart with [Kubernetes](/docs/deploy-with-kubernetes) to deploy Rocket.Chat.

![](/img/d360/Podman.svg)

#### Podman {#podman}

Install and manage Rocket.Chat with [Podman & Podman Compose](/docs/deploy-with-podman).

#### OpenShift {#openshift}

Deploy Rocket.Chat on [Red Hat OpenShift](/docs/openshift) with the official Helm chart and OpenShift-specific pod permissions, ingress, and monitoring.

#### Lauchpad {#lauchpad}

Alternatively, you can deploy with [**Launchpad**](/docs/deploy-with-launchpad) ![](/img/d360/base64-converted-image-1788465700878.png). It is a quick CLI Kubernetes deployment method with automated setup, replacing complex configurations with guided steps. This is ideal for users who do not want to customize every part of the deployment stack.

#### Other Deployment Platforms {#other-deployment-platforms}

Explore additional methods to deploy and test your workspaces:

:::warning

Rocket.Chat provides no support for these additional deployment methods. Using them may lead to unexpected challenges or compatibility issues.

:::

- [Deploy with Snaps](/docs/deploy-with-snaps): Deploy Rocket.Chat with Snaps quickly for testing.

- [Deploy with AWS](/docs/deploy-with-aws): Quickly launch a Rocket.Chat instance using an EC2 AMI from the AWS Marketplace.

- [Deploy with Digital Ocean](/docs/deploy-with-digital-ocean): Deploy Rocket.Chat in a single click from the Digital Ocean Marketplace.

- [Deploy on Ubuntu](/docs/deploy-with-ubuntu): Set up Rocket.Chat on Ubuntu, one of the most popular Linux distributions.

- [Deploy on Debian](/docs/deploy-on-debian): Set up Rocket.Chat on all Debian-based distributions.

- [Deploy on CentOS](/docs/deploy-with-centos): Install and run Rocket.Chat on CentOS environments.

- [Deploy on Cloudron](/docs/cloudronio): Run Rocket.Chat on your Cloudron server.

> - If you're using a firewall, you may need to whitelist certain URLs to ensure Rocket.Chat can communicate with our cloud services. Refer to [Firewall Configuration](/docs/firewall-configuration) guide for the complete list.
>
> - Encountering any issues with your deployment? Check the [Deployment FAQ](/docs/deployment-faq) guide for common issues and solutions.

------------------------------------------------------------------------

![Scale](/img/d360/Scale.svg)

#### Scale Rocket.Chat {#scale-rocketchat}

[Scale](/docs/reference-architectures) your workspace to ensure optimal performance by running [multiple Docker instances](/docs/running-multiple-instances) or adopting a [microservices architecture with Kubernetes](/docs/microservices).

![Update](/img/d360/Update.svg)

#### Update Rocket.Chat {#update-rocketchat}

Follow the [guidelines for updating your Rocket.Chat workspace](/docs/guidelines-for-updating-rocketchat) to your preferred [release](https://github.com/RocketChat/Rocket.Chat/releases).

![Data migration](/img/d360/Migrate%20data.svg)

#### Migrate data {#migrate-data}

Transfer users, messages, and content from platforms like Slack and HipChat with our [migration tools](/docs/data-migration).

![Directory integration](/img/d360/Integrate%20directory.svg)

#### Integrate directory {#integrate-directory}

Integrate Rocket.Chat with your organization’s Active Directory using [LDAP](/docs/ldap) or [SAML](/docs/saml).
