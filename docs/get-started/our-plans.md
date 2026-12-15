---
title: "Our Plans"
description: "Compare Rocket Chat plans. Choose the right secure communications platform with cloud or on-prem deployment, zero-trust security, and advanced collaboration tools."
slug: /docs/our-plans
sidebar_position: 2
custom_edit_url: null
---

# Our Plans
Rocket.Chat offers three paid plans built around deployment postures: [Commercial](/docs/our-plans#commercial-plan), [Government](/docs/our-plans#government-plan), and [Defense](/docs/our-plans#defense-plan). Two free entry points, [Starter](/docs/our-plans#starter-workspaces) and [Community](/docs/our-plans#community-workspaces), cover evaluation and small or non-production use.

The Commercial, Government, and Defense plans are collectively called the premium plans. Where other documentation refers to a premium plan or a premium feature, it means any of these three.

## Plan overview {#plan-overview}

This table compares the three premium plans. For Starter and Community, see [Free options at a glance](/docs/our-plans#free-options-at-a-glance).

|                                                                       |                                                                              |                                                                              |                                                                              |
|-----------------------------------------------------------------------|------------------------------------------------------------------------------|------------------------------------------------------------------------------|------------------------------------------------------------------------------|
| Feature                                                               | Commercial                                                                   | Government                                                                   | Defense                                                                      |
| Users                                                                 | Custom                                                                       | Custom                                                                       | Custom                                                                       |
| [Hosting](/docs/rocketchat-cloud-hosting-service-level-agreement-sla) | Premium and dedicated                                                        | Premium and dedicated                                                        | Premium and dedicated                                                        |
| Deployment posture                                                    | On-premises, private cloud, or fully isolated                                | On-premises and sovereign cloud                                              | Air-gapped, SCIF-ready; DoD ATO up to IL6 (NIPR, SIPR, JWICS)                |
| [FIPS 140-3](/docs/fips-compliance-guide)                             | Not available                                                                | Available with the FIPS license add-on                                       | Available with the FIPS license add-on                                       |
| [Support](/docs/support-center)                                       | Standard, Mission Critical (add-on), Professional Services (add-on)          | Standard, Mission Critical (add-on), Professional Services (add-on)          | Standard, Mission Critical (add-on), Professional Services (add-on)          |
| Add-ons available                                                     | Sovereign AI (Rocket.Chat AI), VoIP, Mission Critical, Professional Services | Sovereign AI (Rocket.Chat AI), VoIP, Mission Critical, Professional Services | Sovereign AI (Rocket.Chat AI), VoIP, Mission Critical, Professional Services |

:::note

For the full feature breakdown across all plans, including capability comparisons and how plans map to deployment requirements, visit our [plans page](https://www.rocket.chat/plans). Request a [guided evaluation](https://www.rocket.chat/guided-evaluation) to explore fit, validate requirements, and get support for an official PoC.

:::

## Free options at a glance {#free-options-at-a-glance}

|                              |                                                                            |                                             |
|------------------------------|----------------------------------------------------------------------------|---------------------------------------------|
| Feature                      | Starter                                                                    | Community                                   |
| Users                        | Up to 50 users                                                             | Up to 100 concurrent users                  |
| Hosting                      | Self-managed and self-hosted                                               | Self-hosted only                            |
| Capability scope             | Many premium capabilities, with usage limits                               | Core messaging only                         |
| LDAP, SAML, and Custom OAuth | Available                                                                  | Not available                               |
| Air-gapped deployment        | Evaluation only, with offline license renewal every 90 days                | Not available                               |
| Push notifications           | Unlimited                                                                  | Up to 10,000 per month                      |
| Video calls                  | Pexip, Jitsi, BigBlueButton, Google Meet, and Zoom                         | Jitsi and BigBlueButton only                |
| Support                      | Community knowledge and self-serve documentation. No paid support add-ons. | Community documentation, forums, and guides |

:::note

The two user limits are measured differently. Starter limits how many users you can add to the workspace. Community limits how many users can be connected at the same time.

:::

------------------------------------------------------------------------

## Commercial plan {#commercial-plan}

The Commercial plan is built for commercial organizations and operators of critical infrastructure that need secure, scalable collaboration with the controls required for strictly regulated industries. You run the workspace in your own infrastructure, with no shared resources and no external dependencies, so your data stays within your jurisdiction.

- **Who it's for**: Commercial organizations, critical infrastructure operators, and highly regulated industries such as finance and healthcare.

- **Deployment posture**: On-premises, private cloud, or fully isolated deployments. A multi-instance microservices architecture supports high availability, disaster recovery, and large-scale workloads.

- **Regulatory frameworks supported**: HIPAA, with a Business Associate Agreement available, for protected health information; financial services obligations for compliant messaging, trade communication capture, and record-keeping; EU operational resilience and incident reporting requirements under NIS2 and DORA; GDPR controls and granular retention policies.

- **Capability highlights**:

  - **Access control**: Zero-trust access model.

  - **Governance**: Granular retention policies and audit.

  - **Encryption**: End-to-end encryption.

  - **Audit**: Tamper-evident audit logs with message export.

  - **Monitoring**: Workspace logs and metrics through Grafana and Prometheus.

  - **Scaling**: Multi-instance scaling for resilience.

- **Add-ons**:

  - [Rocket.Chat AI](/docs/rocketchat-ai-app) (Sovereign AI) for privacy-first AI inside your environment.

  - [VoIP](/docs/rocketchat-voice) for SIP-based voice calling through FreeSWITCH.

  - Mission Critical support, with a 30-minute SLA and direct Level 2 access.

  - Professional Services for deployment, integration, and migration engagements.

------------------------------------------------------------------------

## Government plan {#government-plan}

The Government plan lets public sector agencies operate with full data sovereignty. You keep communications compliant, auditable, and within jurisdictional control, and you can collaborate across agencies and partner organizations without giving up ownership of your infrastructure, identities, or policies.

- **Who it's for**: National, federal, state, and local government agencies; EU institutions and member-state governments; UK public sector; and other public sector organizations with sovereignty and cross-agency collaboration requirements.

- **Deployment posture**: On-premises and sovereign cloud deployments that keep data within jurisdictional boundaries. Native Matrix federation enables controlled, cross-organization collaboration without shared infrastructure or a common authorization boundary, so each participant's data stays within its own sovereign environment.

- **Regulatory frameworks supported**: GDPR, national data-protection regimes, and public sector record-keeping and retention requirements. Built-in controls for data handling, consent management, and privacy compliance across EU and US frameworks.

- **Capability highlights**:

  - **Sovereignty**: Sovereign deployment with no foreign jurisdictional exposure.

  - **Federation**: Matrix federation for cross-agency and partner-nation collaboration.

  - **Governance**: Granular retention and tamper-evident audit logs with message export.

  - **Identity**: Identity integration with national and agency identity providers.

  - **FIPS 140-3**: Run the workspace in a FIPS 140-3 compliant configuration with the FIPS license add-on. See the [FIPS Compliance Guide](/docs/fips-compliance-guide).

- **Add-ons**:

  - [Rocket.Chat AI](/docs/rocketchat-ai-app) (Sovereign AI) for on-premises intelligence with classification-aware access.

  - [VoIP](/docs/rocketchat-voice) for SIP-based voice calling.

  - [FIPS](/docs/fips-compliance-guide) for FIPS 140-3 compliant deployment.

  - Mission Critical support.

  - Professional Services for accreditation, deployment, and migration support, including migrations from Skype for Business Server and other legacy platforms.

------------------------------------------------------------------------

## Defense plan {#defense-plan}

The Defense plan is built for defense and intelligence environments that require operational isolation, security assurance, and classified data handling. It supports sovereign, air-gapped, and classified deployment, and coalition collaboration without shared infrastructure.

- **Who it's for**: Armed forces, defense ministries, intelligence agencies, federal system integrators, and coalition or multi-domain operations.

- **Deployment posture**: Air-gapped and fully isolated environments; SCIF-ready; DoD ATO up to IL6, with confirmed production deployments on NIPR, SIPR, and JWICS across the full DoD Impact Level spectrum.

- **Regulatory frameworks supported**: DoD security and accreditation requirements through IL6; FIPS 140-3 compliant deployment with the FIPS license add-on, available since Rocket.Chat 8.7.0; CJIS-aligned and ITAR-aligned controls; classification-aware records handling.

- **Capability highlights**:

  - **Classified deployments**: SCIF-ready, fully isolated, and air-gapped environments.

  - **Encryption**: End-to-end encryption with post-quantum options and FIPS-compliant cryptography.

  - **Access control**: [Attribute-based access control](/docs/attribute-based-access-control-abac) (ABAC) with clearance-level permissions.

  - **Federation**: Cross-domain collaboration across independent Rocket.Chat deployments without shared infrastructure, including Matrix federation and XMPP bridge support for interoperability with legacy systems.

- **Add-ons**:

  - [Rocket.Chat AI](/docs/rocketchat-ai-app) (Sovereign AI) running fully inside classified enclaves, with provenance and classification-aware access.

  - [VoIP](/docs/rocketchat-voice) for sovereign SIP voice.

  - [FIPS](/docs/fips-compliance-guide) for FIPS 140-3 compliant deployment. See the guide for the known limitations, including password hashing.

  - Mission Critical support with the highest-priority SLA.

  - Professional Services for ATO support, accreditation engagements, and bespoke integrations.

------------------------------------------------------------------------

## Starter workspaces {#starter-workspaces}

Every workspace you deploy is provisioned as a Starter workspace. Starter is self-managed and self-hosted, includes many premium capabilities with usage limits, and is intended for technical evaluation or small teams.

- **Who it's for**: Technical evaluations and small teams exploring Rocket.Chat's premium capabilities.

- **Deployment and limits**: Self-managed and self-hosted, for up to 50 users. Starter supports air-gapped deployment for evaluation only. To get a Starter offline license, you must first register the workspace with Rocket.Chat Cloud, and you must renew the license every 90 days. After 90 days without renewal, the workspace becomes read-only until you renew. Sustained air-gapped operation requires a premium plan. See [Apply License in an Air-gapped Workspace](/docs/air-gapped-license).

- **Security and identity**: Active Directory and LDAP authentication, single sign-on, multi-factor authentication, and role-based access control, along with end-to-end encryption, retention, data loss prevention, and content moderation.

- **Communication**: Channels, groups, direct messages, threaded discussions, multimedia and file sharing, searchable history, read receipts, and unlimited push notifications, with a localized interface in 64 languages and video integrations for Pexip, Jitsi, BigBlueButton, Google Meet, and Zoom.

- **Extensibility**: Marketplace apps, the Apps-Engine, and visual customization.

- **Support**: Community knowledge and self-serve documentation, with no paid support add-ons.

- **When you reach the limit**: Your workspace is restricted from adding new users. Existing users and data remain accessible. From there, [contact our sales team](https://www.rocket.chat/sales-contact) to discuss an upgrade to Commercial, Government, or Defense, which does not require data migration. You can also [downgrade to a Community workspace](https://docs.rocket.chat/docs/change-your-workspace-plan) if you need only very basic capabilities for non-production use.

------------------------------------------------------------------------

## Community workspaces {#community-workspaces}

Rocket.Chat Community is the open-source (MIT) edition of the platform, for teams that have exceeded Starter's user limit and need only very basic capabilities.

:::warning

Community is not suitable for production deployment by organizations that depend on Rocket.Chat for business-critical operations, compliance, or reliability. If you need sovereignty, regulated-industry compliance, premium support, advanced governance, or large-scale or classified deployment, choose a paid plan instead.

:::

- **Who it's for**: Hobbyist, educational, or small non-production deployments where the limitations below are acceptable.

- **Deployment and limits**: Self-hosted only, for up to 100 concurrent users. Push notifications are capped at 10,000 per month. A new Community workspace deployed in an air-gapped environment becomes read-only after a 10-day grace period. A workspace that is downgraded to Community because its premium license was removed or expired becomes read-only immediately. To keep an air-gapped workspace fully functional, upgrade to a premium plan, or to Starter for evaluation.

- **Capability scope**: Core messaging with basic channels and direct messages, basic identity management, video calls through Jitsi and BigBlueButton only, and limited app integrations.

- **Support**: Maintained by an active user and developer community. See [Community Resources](/docs/community-resources) for documentation, forums, and guides.

------------------------------------------------------------------------

## Proof of Concept (PoC) for scoped engagements {#proof-of-concept-poc-for-scoped-engagements}

For most organizations, Starter is the evaluation path. It is free, self-managed, and exposes most premium capabilities, so your technical evaluators can validate Rocket.Chat against your use case directly.

A separate, scoped Proof of Concept (PoC) is available for engagements where Starter cannot represent the target deployment, for example:

- Classified or air-gapped environments, including Defense and IL-tier deployments.

- Sovereign cloud or jurisdiction-bound deployments, where evaluation must happen inside a specific environment.

- Federation, cross-domain, or coalition scenarios that require multiple coordinated deployments.

- Large-scale or multi-instance architectures that exceed Starter's user and feature limits.

A PoC is a guided, time-bound evaluation aligned with your goals and success criteria. PoCs are approved based on use-case fit, alignment with the product, agreed success criteria, and active engagement from your team. If yours is approved, expect a structured process covering scope and timeline alignment, platform access in the target environment, and joint evaluation of outcomes with our team. Request a [guided evaluation](https://www.rocket.chat/guided-evaluation) to get started.

------------------------------------------------------------------------

## Pro plan (legacy) {#pro-plan-legacy}

:::note

Effective April 29, 2026, the Pro plan moved to legacy status and is no longer available for new purchases.

:::

If you hold a legacy self-service paid subscription, see [Change Your Workspace Plan](https://docs.rocket.chat/docs/change-your-workspace-plan) for the options available to you. For help choosing a current plan, contact the [support team](/docs/support-center).

## Choosing the right plan {#choosing-the-right-plan}

- Choose **Commercial** if you are a commercial organization that needs secure collaboration, regulatory support, deployment flexibility, and high availability.

- Choose **Government** if you are a public sector organization that needs sovereignty, jurisdictional control, auditability, and secure collaboration across agencies or government bodies.

- Choose **Defense** if you operate in classified, air-gapped, SCIF-ready, IL6, NIPR, SIPR, JWICS, or mission-critical environments that require controls such as ABAC, FIPS 140-3, post-quantum encryption, and controlled federation.

- Choose **Starter** if you are running a small, self-managed, non-critical workspace with up to 50 users.

- Choose **Community** if you have exceeded Starter's user limit and need only very basic open-source capabilities, with no production-grade compliance, support, or reliability requirements.

## Related topics {#related-topics}

- [Subscribe Your Workspace](/docs/apply-workspace-license): subscribe to a premium plan and apply your license.

- [Change Your Workspace Plan](https://docs.rocket.chat/docs/change-your-workspace-plan): upgrade, downgrade, and legacy subscription options.

- [Nonprofit Program](/docs/nonprofit-program): eligibility, program terms, and how to apply.

- [Plan Downgrade Behavior FAQ](https://docs.rocket.chat/docs/downgrade-behavior): what happens to your data and features on a downgrade.

- [Fair Use Allowance FAQ](https://docs.rocket.chat/docs/fair-use-allowance-faqs): how usage limits are applied.

- [Security Overview](/docs/security-overview): security and compliance capabilities, and the plan each one requires.
