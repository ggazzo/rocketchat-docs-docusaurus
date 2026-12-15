---
title: "Security Guide"
description: "Learn how to secure Rocket Chat with zero-trust security, encrypted messaging, and compliance-ready features for mission-critical communications."
slug: /docs/secure-rocketchat
custom_edit_url: null
---

# Security Guide
Rocket.Chat is secure by design. This document provides an overview of key security options to help you configure your workspace according to your data privacy requirements. Each section explains configuration details so you can safeguard your communications.

![](/img/d360/fingerprint.svg)

#### Authentication {#authentication}

Configure [password policies](/docs/set-password-policy-and-history) and [Two-factor authentication (2FA/MFA)](/docs/two-factor-authentication-configuration). To simplify [identity management](/docs/authentication), enable secure single sign-on (SSO) with providers such as SAML, LDAP, OAuth, or OpenID.

![](/img/d360/key.svg)

#### End-to-end encryption {#endtoend-encryption}

Enable [end-to-end encryption (E2EE)](/docs/configure-e2e-encryption) to add an extra layer of security. This feature ensures that sensitive information is accessible only to authorized users.

![](/img/d360/abac.svg)

#### ABAC {#abac}

Configure [Attribute-Based Access Control (ABAC)](/docs/attribute-based-access-control-abac) to define granular access policies based on attributes that align with your organization's security requirements.

![](/img/d360/fips-compliance.svg)

#### FIPS Complaince {#fips-complaince}

Secure your workspace with [FIPS 140-3 compliance](/docs/fips-compliance-guide) to ensure your cryptographic modules strictly align with federal information processing standards.

![](/img/d360/%5BLocal%5D%20devices.svg)

#### Devices and rate limiting {#devices-and-rate-limiting}

[Manage devices](/docs/device-management) that access your workspace remotely. Use [rate limiter settings](/docs/rate-limiter) to control the number of requests your workspace can handle.

![](/img/d360/mobile-check.svg)

#### Secure push notifications and data sharing {#secure-push-notifications-and-data-sharing}

Configure [mobile push notifications](/docs/push) and adjust privacy settings. To prevent data leaks, install the [Data Loss Prevention (DLP)](/docs/data-loss-prevention-dlp-app) app, which restricts the sharing of sensitive information in channels.

## Security and compliance resources {#security-and-compliance-resources}

- [Security fixes and updates](/docs/rocketchat-security-fixes-updates-and-advisories): Recently fixed vulnerabilities and the versions they affect.

- [End-to-end encryption specifications](/docs/end-to-end-encryption-specifications): Encryption algorithms and how they work.

- [Security features overview](https://www.rocket.chat/enterprise/security-compliance): Rocket.Chat security features and use cases.

- [Privacy policy](/docs/privacy-policy) and [Terms of use](/docs/terms-of-use): How Rocket.Chat processes personal data and the terms for using the service.

- [GDPR compliance](/docs/gdpr): How Rocket.Chat meets GDPR requirements.

- [Company security policy](https://rocketchat.atlassian.net/wiki/x/QAVqB): How Rocket.Chat manages security internally.

- [White hat hall of fame](https://rocketchat.atlassian.net/wiki/x/EoB5B): Researchers who helped improve Rocket.Chat security.

To report a vulnerability or ask a security question, email <security@rocket.chat>.
