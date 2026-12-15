---
title: "SAML Configuration"
description: "Learn how to configure SAML in Rocket Chat. Enable secure sign-on, resilience, and compliance for critical communications."
slug: /docs/saml-configuration
sidebar_position: 1
custom_edit_url: null
---

# SAML Configuration
{{snippet.Premium}}

:::warning

From Rocket.Chat 9.0.0, SAML is available on Starter workspaces and on all premium plans (Commercial, Government, and Defense). It is not available on Community workspaces. See [Our Plans](/docs/our-plans) for details.

:::

This section walks you through the available **SAML configuration settings** in Rocket.Chat. These settings allow you to tailor the user sign-in process, map user data, and access additional premium options.

In your Rocket.Chat workspace, go to **Manage → Workspace → Settings → SAML.** On the **SAML** page, you’ll find the configuration tabs where you can input the details from your identity provider (IdP). Make sure you have an IdP set up (for example, ADFS or Keycloak) and the required credentials.

:::note

You can refer to [Active Directory Federation Services](/docs/active-directory-federation-services), [Microsoft Entra ID](/docs/microsoft-entra-id-saml-setup-example), and [Keycloak](/docs/keycloak) for provider-specific configuration guides and sample values.

:::

## Connection settings {#connection-settings}

These settings define the base connection to your SAML identity provider:

- **Enable**: Turn the SAML connection on or off.

- **Custom Provider**: The name of your SAML provider (for example, `entra`).

- **Custom Entry Point**: The login URL provided by your IdP. This is where authentication requests are sent.

- **IDP SLO Redirect URL**: The logout URL provided by your IdP. In SAML terms, this is the **Single Logout Service (SLS)** endpoint using the HTTP-Redirect binding

  (`urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect`).

- **Custom Issuer**: A unique URL that identifies your Rocket.Chat service. By convention, this is also the URL of your unedited metadata.

  Example:

  ```
  https://my-rocketchat-domain.tld/_saml/metadata/my-app
  ```

<!-- -->

- **Enable Debug**: Logs detailed information during SAML requests. Useful for troubleshooting.

:::note

Starting with Rocket.Chat 8.4.0, the **IDP SLO Redirect URL** is validated on every Single Logout request.

Requirements:

- This field is **mandatory**. If left empty, logout requests will fail.

- The value must match your IdP's SLO endpoint exactly. Even small differences will cause failures.

- If you are unsure of your IdP's SLO endpoint, check its SAML metadata or contact your IdP administrator.

Example:

If your IdP uses `https://idp.example.com/saml/slo` , then you must configure `https://idp.example.com/saml/slo`

Invalid variations include:

- Using `http://` instead of `https://`

- A different path

- A different subdomain

:::

### Certificate {#certificate}

Configure certificates used for signing and validating SAML requests and responses. The available settings are:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="365"><p>Setting</p></th>
<th data-colwidth="365"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="365"><p><strong>Custom Certificate</strong></p></td>
<td data-colwidth="365"><p>The public certificate for the identity provider, used to verify SAML requests.</p>
<ul>
<li><p>Format: PEM without <code>-----BEGIN CERTIFICATE-----</code> and <code>-----END CERTIFICATE-----</code>.</p></li>
</ul>
<p>@@ADM_OPEN warning@@</p>
<p>Starting with Rocket.Chat 8.5.0, the <strong>Custom Certificate</strong> is required when SAML is enabled. If this field is empty, Rocket.Chat refuses to register the SAML provider and SAML login will not work. Previously, an empty certificate caused SAML to accept assertions without signature verification. Paste your IdP's public certificate before enabling SAML.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Public Cert Contents</strong></p></td>
<td data-colwidth="365"><p>The public part of the self-signed certificate created for encrypting SAML transactions.</p>
<ul>
<li><p>Format: PEM with <code>-----BEGIN CERTIFICATE-----</code> and <code>-----END CERTIFICATE-----</code>.</p></li>
</ul>
<ul>
<li><p>Example: self-signed certificate (see <a href="https://simplesamlphp.org/docs/stable/simplesamlphp-sp.html#enabling-a-certificate-for-your-service-provider">SimpleSAMLphp guide</a>).</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Signature Validation Type</strong></p></td>
<td data-colwidth="365"><p>Determines how Rocket.Chat validates signatures. This setting is ignored if no Custom Certificate is provided.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Private Key Contents</strong></p></td>
<td data-colwidth="365"><p>The private key that matches the self-signed certificate.</p>
<ul>
<li><p>Format: PKCS#1 PEM with <code>-----BEGIN PRIVATE KEY-----</code> and <code>-----END PRIVATE KEY-----</code>.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Signature Algorithm</strong></p></td>
<td data-colwidth="365"><p>Algorithm used for signing requests and responses sent from Rocket.Chat to the identity provider.</p>
<ul>
<li><p>This does not affect encryption or validation of signatures received from the provider.</p></li>
<li><p>Available options: <code>SHA1</code>, <code>SHA256</code>, <code>SHA384</code>, <code>SHA512</code>.</p></li>
</ul></td>
</tr>
</tbody>
</table>

### Import IdP metadata {#import-idp-metadata}

:::warning

This feature is available since Rocket.Chat 8.8.0.

:::

Instead of copying values from your identity provider manually, you can import them from your IdP's metadata URL. Rocket.Chat fetches and parses the metadata document, then prefills the extracted values into the SAML settings form for you to review before saving.

To import IdP metadata:

1.  On the **SAML** settings page, click **Import IdP metadata** in the top-right corner.

2.  Enter your identity provider's **Metadata URL** and click **Fetch metadata**.

3.  Review the extracted values. Every field is editable, so you can adjust any value before applying. If a value is not present in the metadata, the field shows **Not found in metadata** and is left for you to fill in manually.

4.  Click **Apply**. The values are applied to the SAML settings form. Review them, then click **Save changes**.

The following values are extracted from the IdP metadata:

|                                                |                                   |
|------------------------------------------------|-----------------------------------|
| Value in the metadata                          | Pre-fills this setting            |
| **Signing certificate**                        | Custom Certificate                |
| **Single sign-on service URL (HTTP-Redirect)** | Custom Entry Point                |
| **Single logout service URL**                  | IDP SLO Redirect URL              |
| **NameID format**                              | Identifier Format (premium plans) |

Imported values are not saved automatically; nothing changes in your workspace until you click **Save changes**. Service-provider settings, such as **Custom Issuer**, your own certificates and keys, and attribute mappings, are never modified by the import.

If the URL is unreachable or the document is not valid SAML IdP metadata, an error is displayed in the dialog and no settings are changed. Correct the URL and try fetching again.

:::warning

If your identity provider is hosted on an internal network or private IP address, the metadata fetch is blocked by SSRF protection. Add the IdP host to the **SSRF allowlist** under **Manage → Workspace → Settings → General → SSRF protection** before importing.

:::

------------------------------------------------------------------------

## Premium Settings {#premium-settings}

{{snippet.Premium}}

The following premium SAML settings are exclusively available to workspaces on Rocket.Chat’s [**premium plans**](/docs/our-plans). They provide advanced options for role assignment, authorization policies, and attribute mapping.

### Advanced {#advanced}

The Advanced settings let you configure SAML request and response templates, identifier formats, and context policies. The available settings are:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="365"><p>Setting</p></th>
<th data-colwidth="365"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="365"><p><strong>Identifier Format</strong></p></td>
<td data-colwidth="365"><p>Defines the identifier format. Leave empty to omit the <code>NameIDPolicy</code> from the request.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>NameID Policy Template</strong></p></td>
<td data-colwidth="365"><p>Template for the <code>NameIDPolicy</code>. Any variable from the <strong>Authorize Request Template</strong> can be used.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Custom Authn Context</strong></p></td>
<td data-colwidth="365"><p>Sets a custom authentication context. Leave empty to omit.</p>
<p>To use multiple contexts, add them directly to the <strong>AuthnContext Template</strong>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Authn Context Comparison</strong></p></td>
<td data-colwidth="365"><p>Method for comparing authentication contexts. Options: <code>Exact</code>, <code>Minimum</code>, <code>Maximum</code>, <code>Better</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>AuthnContext Template</strong></p></td>
<td data-colwidth="365"><p>Template for the <code>&lt;AuthnContext&gt;</code> element in requests. You can use variables from the <strong>AuthnRequest Template</strong>. To add more contexts, duplicate the <code>&lt;AuthnContextClassRef&gt;</code> tag and replace the variable.</p></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>AuthnRequest Template</strong></p></td>
<td data-colwidth="365"><p>Template for the SAML AuthnRequest. Variables available include:</p>
<ul>
<li><p><code>__newId__</code>: Randomly generated ID string</p></li>
<li><p><code>__instant__</code>: Current timestamp</p></li>
<li><p><code>__callbackUrl__</code>: Rocket.Chat callback URL</p></li>
<li><p><code>__entryPoint__</code>: The value of the Custom Entry Point setting</p></li>
<li><p><code>__issuer__</code>: The value of the Custom Issuer setting</p></li>
<li><p><code>__identifierFormatTag__</code>: The contents of the NameID Policy Template if a valid <em>Identifier Format</em> is configured</p></li>
<li><p><code>__identifierFormat__</code>: The value of the <em>Identifier Format</em> setting.</p></li>
<li><p><code>__authnContextTag__</code>: The contents of the <em>AuthnContext Template</em> if a valid <em>Custom Authn Context</em> is configured.</p></li>
<li><p><code>__authnContextComparison__</code>: The value of the <em>Authn Context Comparison</em> setting.</p></li>
<li><p><code>__authnContext__</code>: The value of the <em>Custom Authn Context</em> setting.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Logout Response Template</strong></p></td>
<td data-colwidth="365"><p>Template for handling IdP logout responses. Variables include:</p>
<ul>
<li><p><code>__newId__</code>: Randomly generated id string</p></li>
<li><p><code>__inResponseToId__</code> : The ID of the Logout Request received from the IdP</p></li>
<li><p><code>__instant__</code>: Current timestamp</p></li>
<li><p><code>__idpSLORedirectURL__</code> : The IDP Single LogOut URL to redirect to.</p></li>
<li><p><code>__issuer__</code> : The value of the <em>Custom Issuer</em> setting.</p></li>
<li><p><code>__identifierFormat__</code> : The value of the <em>Identifier Format</em> setting.</p></li>
<li><p><code>__nameID__</code> : The NameID received from the IdP Logout Request.</p></li>
<li><p><code>__sessionIndex__</code>: The sessionIndex received from the IdP Logout Request.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Logout Request Template</strong></p></td>
<td data-colwidth="365"><p>Template for logout requests sent to IdP. Variables include:</p>
<ul>
<li><p><code>__newId__</code> : Randomly generated id string</p></li>
<li><p><code>__instant__</code> : Current timestamp</p></li>
<li><p><code>__idpSLORedirectURL__</code> : The IDP Single LogOut URL to redirect to.</p></li>
<li><p><code>__issuer__</code> : The value of the <em>Custom Issuer</em> setting.</p></li>
<li><p><code>__identifierFormat__</code> : The value of the <em>Identifier Format</em> setting.</p></li>
<li><p><code>__nameID__</code> : The NameID received from the IdP when the user logged in.</p></li>
<li><p><code>__sessionIndex__</code>: The sessionIndex received from the IdP when the user logged in.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="365"><p><strong>Metadata Certificate Template</strong></p></td>
<td data-colwidth="365"><p>Template for the X.509 certificate descriptor. Variables:</p>
<ul>
<li><p><code>__certificate__</code>: Private certificate for assertion encryption.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="365"><p><strong>Metadata Template</strong></p></td>
<td data-colwidth="365"><p>Template for the metadata XML. Variables include:</p>
<ul>
<li><p><code>__sloLocation__</code>: Rocket.Chat Single Logout URL</p></li>
<li><p><code>__issuer__</code>: The value of the <em>Custom Issuer</em> setting.</p></li>
<li><p><code>__identifierFormat__</code>: The value of the <em>Identifier Format</em> setting.</p></li>
<li><p><code>__certificateTag__</code>: If a private certificate is configured, this will include the <em>Metadata Certificate Template</em>, otherwise it will be ignored.</p></li>
<li><p><code>__callbackUrl__</code>: The Rocket.Chat callback URL.</p></li>
</ul></td>
</tr>
</tbody>
</table>

### Roles {#roles}

Role settings let you synchronize user roles between your SAML identity provider and Rocket.Chat. The available settings are:

- **Sync User Roles:** Enable to sync user roles during login. This overwrites any roles previously assigned locally in Rocket.Chat.

- **Role Attribute Name:** If this attribute is included in the SAML response, its values will be applied as role names for new users.

### Mapping {#mapping}

Mapping settings let you configure how user custom fields are populated from records in SAML responses. The available setting is:

- **User Data Custom Field Map:** Defines how user custom fields in Rocket.Chat should be populated from attributes in the SAML response. Once a matching attribute is found in the SAML record, its value will be mapped to the corresponding Rocket.Chat custom field.

  **Example:**

  ```
  {
    "custom1": "custom1",
    "custom2": "custom2",
    "custom3": "custom3"
  }
  ```

## General settings {#general-settings}

The General settings in SAML configuration allow you to customize how users interact with the login interface and how their data is handled during authentication. These settings control three main areas.

### User Interface {#user-interface}

The User Interface settings let you customize the appearance of the SAML login button, including its text and colors, to align with your organization’s branding while maintaining accessibility. The available settings are:

- **Button Text:** The text displayed on the SAML login button.

- **Button Text Color:** Sets the color of the button text. Ensure the chosen color meets [WCAG (Web Content Accessibility Guidelines)](https://www.w3.org/WAI/standards-guidelines/wcag/) contrast and readability standards to maintain accessibility.

- **Button Color:** Sets the background color of the SAML login button. Changing this may affect WCAG compliance; verify that the new color maintains proper contrast and accessibility for all users.

:::warning

**Accessibility note**

Any changes to button text color or button background color may result in non-compliance with WCAG accessibility requirements. Always test your color choices for contrast and readability.

:::

### Behaviour {#behaviour}

The **Behavior** settings in SAML control how user accounts are managed during sign-in, covering usernames, attributes, sessions, roles, subscriptions, and IdP timing to keep Rocket.Chat consistent with your identity provider. The available settings are:

|                                                 |                                                                                                                                                                                                                                             |
|-------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Setting                                         | Description                                                                                                                                                                                                                                 |
| **Generate Username**                           | Enable this setting to automatically generate usernames.                                                                                                                                                                                    |
| **Normalize username**                          | Select the type of normalization to apply to a username.                                                                                                                                                                                    |
| **Immutable field name**                        | Choose the field name that should remain immutable.                                                                                                                                                                                         |
| **Overwrite user fullname (use idp attribute)** | Enable this setting to overwrite the user’s full name with the attribute from the IdP.                                                                                                                                                      |
| **Overwrite user mail (use idp attribute)**     | Enable this setting to overwrite the user’s email with the attribute from the IdP.                                                                                                                                                          |
| **Logout Behaviour**                            | Define the logout behavior (e.g., terminate the SAML session).                                                                                                                                                                              |
| **Update Room Subscriptions on Each Login**     | When enabled, room memberships from the SAML assertion are refreshed at every login, ensuring the user remains subscribed to all channels provided by the IdP.                                                                              |
| **Include Private Rooms in Room Subscription**  | Adds the user to any private rooms listed in the SAML assertion.                                                                                                                                                                            |
| **Default User Role**                           | Specify the default user role by providing its role name or a unique role `_id`. To assign multiple roles, separate them with commas. Use the [Get Roles endpoint](https://docs.rocket.chat/v1-api/apidocs/get-roles) to retrieve role IDs. |
| **Allowed clock drift from Identity Provider**  | Accounts for slight clock mismatches between your server and the IdP. Enter the tolerance in milliseconds (ms). This value is added to the response validation time.                                                                        |

### Mapping {#mapping1}

Mapping defines how user account fields from the SAML response (like email, username, and name) are assigned to Rocket.Chat user fields. This ensures correct synchronization between the Identity Provider (IdP) and Rocket.Chat. The available setting is:

- **User Data Field Map:** Defines how user attributes from the SAML response are mapped to Rocket.Chat user fields. Configure attributes such as `username`, `email`, and `name` using JSON mapping.

#### Example Configuration {#example-configuration}

Here’s an example of how fields can be mapped from SAML attributes:

```
{
  "email": "mail",
  "username": {
    "fieldName": "mail",
    "regex": "(.*)@.+$",
    "template": "user-__regex__"
  },
  "name": {
   "fieldNames": [
      "firstName",
      "lastName"
    ],
    "template": "__firstName__ __lastName__"
  },
  "__identifier__": "uid"
}
```

- **Available fields in Rocket.Chat:** `name`, `email`, `username`. Any other attributes will be discarded.

  Example:

  ```
  {"name": "cn", "email": "mail"}
  ```

  This maps the user’s human-readable name from the `cn` attribute and their email from the `mail` attribute.

------------------------------------------------------------------------

### SAML sign-in from the mobile and desktop apps {#saml-signin-from-the-mobile-and-desktop-apps1}

Starting with Rocket.Chat 8.8.0, users signing in with SAML from the Rocket.Chat mobile and desktop apps complete authentication in their system browser instead of an embedded view within the app.

When a user taps the SAML login button in the app:

1.  The system browser opens with your identity provider's sign-in page. If the user already has an active session with the IdP in that browser, it is reused.

2.  After authentication, the browser hands the session back to the app automatically, and the user is signed in.

Because authentication happens in a full browser, phishing-resistant MFA methods such as passkeys and security keys work during SAML sign-in from the apps.

No additional SAML configuration is required, but this flow requires a mobile or desktop app version that supports it.

If the user closes the browser before completing sign-in, the app remains on the login screen and they can try again.

**Desktop app from Rocket.Chat 9.0.0**

The desktop app no longer shows the SAML button on the login screen. Instead:

1.  On the login screen, click **Login on web**. Your system browser opens the workspace login page.

2.  Click the SAML button and sign in with your identity provider.

3.  When the browser asks to open Rocket.Chat, allow it. You're signed in to the desktop app.

For a reliable return to the desktop app, use desktop app version **4.19.0** or later.
