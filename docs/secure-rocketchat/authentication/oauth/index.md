---
title: "OAuth"
slug: /docs/oauth
custom_edit_url: null
---

# OAuth
Open Authorization (OAuth) is an authorization protocol that acts as an intermediary and facilitates secure access to third-party applications without sharing user credentials, thereby protecting specific resources. Instead of usernames and passwords, OAuth uses tokens, serving as temporary access keys. Rocket.Chat offers integrations with various providers such as Google, Apple, and GitHub. This provides flexibility and security so users can log in with any of these credentials. You can also configure custom OAuth methods.

This section guides you through the required configuration details of each supported method.

## Key features of OAuth integration {#key-features-of-oauth-integration}

- **Controlled access**: With the authentication methods, you can decide which user data the workspace can access.

- **Single Sign-On (SSO)**: Users can sign in to the workspace without creating new usernames and passwords.

- **Flexibility**: You can choose the authentication methods you want to implement in your workspace from the list of available options. Furthermore, you can also set up your own custom OAuth methods in your Rocket.Chat workspace.

## Set up your OAuth method {#set-up-your-oauth-method}

Go to **Manage** → **Workspace** → **Settings** → **OAuth**. The built-in OAuth methods are Apple, GitHub, GitLab, Google, and Nextcloud. Any custom OAuth methods you add appear after them. Expand the method you want and enter its configuration values. See the documents in this section for the details of each method.

:::warning

Rocket.Chat does not include built-in OAuth methods for Drupal, Facebook, GitHub Enterprise, LinkedIn, Meteor, X (formerly Twitter), WordPress, or Dolphin, and their settings are not available. To keep using one of these providers, set it up as a [custom OAuth](/docs/oauth#add-custom-oauth) method or move users to another login method.

:::

## Refresh OAuth services {#refresh-oauth-services}

To update the options shown on your workspace login screen based on your saved settings, click **Refresh OAuth services**.

:::note

OAuth apps will have full access to user accounts, including the ability to perform any action on behalf of the user. You must proceed carefully while logging in and refuse access if you don’t trust the OAuth app.

:::

## Add custom OAuth {#add-custom-oauth}

{{snippet.Premium}}

:::warning

From Rocket.Chat 9.0.0, Custom OAuth is available on Starter workspaces and on all premium plans (Commercial, Government, and Defense). It is not available on Community workspaces. See [Our Plans](/docs/our-plans) for details.

Custom OAuth works only if your workspace license includes the Custom OAuth module (`oauth-enterprise`). If your workspace is on a legacy plan, such as Pro, contact Rocket.Chat Support to confirm that your license includes it.

:::

Click **Add custom OAuth** to set up a custom OAuth integration with an identity provider that is not in the list of supported OAuth methods, for example, Auth0. See the [Custom OAuth Setup](/docs/custom-oauth-setup) guide for setup steps.

:::note

You can also create and manage OAuth apps using the REST API endpoints. See the [Create OAuth App](https://docs.rocket.chat/v1-api/apidocs/create-oauth-app) endpoint for details.

:::

## Server-side OAuth flow {#use-modern-oauth-flow}

Rocket.Chat completes OAuth sign-in on the server, with CSRF protection, state validation, and Proof Key for Code Exchange (PKCE). This applies to all configured OAuth methods, including custom ones.

## Session expiration {#session-expiration}

Rocket.Chat keeps its own login session, separate from the user's session with the identity provider. When a user's Rocket.Chat session expires, for example after the period set in **Login Expiration in Days** under **Manage → Workspace → Settings → Accounts**, Rocket.Chat shows the login screen. It doesn't start the OAuth or OpenID Connect sign-in again automatically. Users must click the login button for your OAuth method to sign in again.

This applies to all OAuth methods, including custom OAuth. See [Accounts Settings](/docs/accounts).
