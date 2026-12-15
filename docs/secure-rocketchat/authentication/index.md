---
title: "Authentication & SSO"
description: "Explore Rocket Chat authentication methods. Enable secure login, identity controls, and resilience across cloud, on-prem, or hybrid deployments."
slug: /docs/authentication
custom_edit_url: null
---

# Authentication & SSO
:::warning

From Rocket.Chat 9.0.0, LDAP is available on Starter workspaces and on all premium plans (Commercial, Government, and Defense). It is not available on Community workspaces. See [Our Plans](/docs/our-plans) for details.

:::

Rocket.Chat supports multiple authentication methods to help you manage user access securely and efficiently. This section provides an overview of the available options.

### Basic authentication {#basic-authentication}

Users can sign up with an email and password, which is the default authentication method in Rocket.Chat. For additional security, you can enable [two-factor authentication (2FA).](/docs/two-factor-authentication-user-guide)

### Advanced authentication protocols {#advanced-authentication-protocols}

The following options let you integrate with external identity providers and manage user access through single sign-on (SSO) or federated authentication:

- [**Lightweight Directory Access Protocol (LDAP)**](/docs/ldap): Stores user information and access levels, acting as a digital directory. Rocket.Chat supports LDAP configuration, user search, and data synchronization.

- [**Security Assertion Markup Language (SAML)**](/docs/saml)**:** An open standard that enables SSO across multiple web applications using a single set of credentials. Rocket.Chat supports interface configuration, behavior settings, and data mapping for SAML.

- [**Open Authorization (OAuth)**](/docs/oauth)**:** An open protocol that uses tokens to grant access to third-party services without exposing user credentials. Rocket.Chat supports providers such as Google, Apple, GitHub, and custom OAuth setups.

- [**OpenID Connect**](/docs/openid-connect): An identity layer built on OAuth 2.0 that enables SSO for web applications. Rocket.Chat is compatible with providers like Keycloak and Okta Identity Cloud Service.

- [**External authentication**](/docs/iframe-based-single-sign-on): Allows direct sign-in from a website or third-party application using iframe-based integration.

- [**Central Authentication Service (CAS)**](/docs/cas): An open SSO protocol for user authentication and authorization.

Rocket.Chat’s authentication framework is flexible and provides robust access control to meet diverse business needs. You can enable one or more authentication methods to fit your organization’s security requirements.
