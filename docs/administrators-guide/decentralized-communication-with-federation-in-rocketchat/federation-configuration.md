---
title: "Configure Matrix Federation"
description: "Configure Federation in Rocket Chat. Ensure secure communications, governance, and compliance across servers."
slug: /docs/federation-configuration
sidebar_position: 2
custom_edit_url: null
---

# Configure Matrix Federation
{{snippet.Premium}}

:::warning

**Permission Model Consideration**

Federation operates across different permission models. Rocket.Chat uses a role-based permission system, while Matrix relies on power levels to define user capabilities within rooms. Due to the lack of a direct mapping between these models, changes to roles and permissions in Rocket.Chat may not be consistently reflected in federated rooms. This can result in unexpected behavior in certain scenarios, particularly when permissions are dynamically updated. It is recommended to validate permission changes carefully when operating in federated environments.

:::

This guide explains how to configure Matrix federation, including the required license validation, server identity, security controls, and governance policies that regulate how federated communication operates across Matrix-protocol servers (federated workspaces).

## Prerequisites {#prerequisites}

Before enabling Federation, ensure that your workspace meets the following technical, licensing, and network requirements.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="413"><p>Requirement</p></th>
<th data-colwidth="413"><p>Explanation</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="413"><ol>
<li><p><strong>Premium license with federation add-on enabled</strong></p></li>
</ol></td>
<td data-colwidth="413"><p>Federation is an <strong>premium feature</strong> that requires an <strong>active license on any of our</strong> <a href="/rocketchat-docs-docusaurus/docs/our-plans"><strong>premium plans</strong></a> <strong>with the Federation add-on enabled and provisioned.</strong></p>
<p>If the federation add-on is not included in your license, or if the license expires or becomes invalid, federated communication is automatically disabled. In this state, federated rooms become read-only, and no new federated activity is permitted until the license is restored.</p></td>
</tr>
<tr class="even">
<td data-colwidth="413"><ol>
<li><p><strong>Administrative access</strong></p></li>
</ol></td>
<td data-colwidth="413"><p>You must have administrator privileges in your Rocket.Chat workspace to configure federation settings and security policies.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="413"><ol>
<li><p><strong>Supported matrix protocol version</strong></p></li>
</ol></td>
<td data-colwidth="413"><p>Rocket.Chat Federation currently supports Matrix protocol <strong>v1.1</strong>. Newer protocol versions are not yet supported and may result in incompatible behavior. You don’t need to take any configuration steps here.</p></td>
</tr>
<tr class="even">
<td data-colwidth="413"><ol>
<li><p><strong>Public domain name (federation identity)</strong></p></li>
</ol></td>
<td data-colwidth="413"><p>A fully qualified domain name (FQDN) that you control is required for federation (for example, <code>acme.com</code>). It can be your workspace domain.</p>
<p>This domain defines your server’s identity in the Matrix network and is used as:</p>
<ul>
<li><p>The suffix for federated user IDs (for example, <code>@user:acme.com</code>)</p></li>
<li><p>The address other homeservers use to discover and communicate with your server</p></li>
<li><p>The cryptographic identity anchor for validating federation requests</p></li>
</ul>
<p>If this field is left empty or misconfigured, your server will be unable to participate in federation, and other homeservers will be unable to resolve or trust your identity.</p>
<p>@@ADM_OPEN warning@@</p>
<p>Your federation domain does not need to match the domain where users access the Rocket.Chat application. The federation domain defines <strong>how your server is discovered in the Matrix network</strong>, while the application domain defines <strong>where users access the web app</strong>.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
<tr class="odd">
<td data-colwidth="413"><ol>
<li><p><strong>TLS &amp; network accessibility</strong></p></li>
</ol></td>
<td data-colwidth="413"><p>Your Rocket.Chat workspace must be publicly reachable with:</p>
<ul>
<li><p>Proper TLS certificates</p></li>
<li><p>Required ports exposed</p></li>
<li><p>Any reverse proxy correctly configured</p></li>
<li><p>HTTPS enabled</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="413"><ol>
<li><p><strong>Secure signing key storage</strong></p></li>
</ol></td>
<td data-colwidth="413"><p>A secure location is required to store your federation signing key. This private key must remain confidential at all times.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="413"><ol>
<li><p><strong>Well-known discovery file (self-hosted deployments)</strong></p></li>
</ol></td>
<td data-colwidth="413"><p>For self-hosted deployments, you must publish a Matrix discovery file at</p>
<p><code>.well-known/matrix/server</code>.</p>
<p>This JSON document maps your public federation domain to the actual server and port that handles federation traffic. It allows other homeservers to discover and communicate with your workspace over federation correctly.</p></td>
</tr>
</tbody>
</table>

:::warning

The `.well-known` discovery file is required when:

- your access domain and federation domain are different, or

- your Matrix service runs on a different hostname or port.

Without this file, other homeservers may not be able to discover your federation endpoint, and federation may fail. For example, consider that the federation domain is `acme.com` and the Rocket.Chat application runs at `chat.acme.com`, then the `.well-known` file can look like this:

```
{
  "m.server": "chat.acme.com:443"
}
```

This means if your federation domain is `acme.com`, the file must be reachable at `https://acme.com/.well-known/matrix/server`, which requires a web server (nginx, Apache, or a CDN) running on `acme.com:443`. Remote servers will look for users in the format `@user:acme.com`. Without this file properly configured at the base domain, the server will effectively not be part of the Matrix network.

:::

## Configuring Federation {#configuring-federation}

Follow these steps to enable Federation in your workspace:

### Step 1: Enable Federation {#step-1-enable-federation}

To begin configuring Federation, open your workspace administration panel and navigate to **Manage** ![](/img/d360/image%28294%29.png) **→ Workspace → Settings → Federation**.

On this screen, turn **Enable native federation** toggle ON to activate cross-server communication using the Matrix protocol. Once this setting is enabled, the federation configuration fields are available so you can configure them based on your needs.

If federation is disabled, the features are no longer available. Refer to the [License & disablement behavior](/docs/federation-configuration#step-9-license-disablement-behavior) section for details.

------------------------------------------------------------------------

### Step 2: Set your federated domain (server identity) {#step-2-set-your-federated-domain-server-identity}

In the **Federated Domain** field, enter the domain name that your server will use as its identity on the Matrix network. Example: `acme.com`

This domain is used to:

- Identify your workspace to other federated servers.

- Build federated user IDs (for example: `@user:acme.com`).

- Allow remote servers to locate and verify your homeserver.

When the **Users email restrictions** setting is enabled, this domain is also used to validate user email addresses. In that case, only users with a verified email matching this domain will be allowed to perform federated actions.

:::warning

Enter only the domain name in this field, and do not include `http://`, `https://`, slashes, or any additional paths (for example, use `acme.com`, not `https://acme.com/chat`).

:::

------------------------------------------------------------------------

### Step 3: Configure signing & server trust {#step-3-configure-signing-server-trust}

:::warning

Avoid changing or replacing the current signing keys unless absolutely necessary. Updating signing keys can invalidate existing signatures and may disrupt client trust relationships. Only rotate keys when required for security or compliance reasons.

:::

#### Signing key algorithm {#signing-key-algorithm}

The signing key algorithm specifies the cryptographic method used to sign federation messages. Rocket.Chat follows the Matrix federation standard and uses **Ed25519** as the recommended and default algorithm.

Ed25519 provides strong security with high performance and is the modern standard used across the Matrix ecosystem. While other algorithms such as RSA or HMAC-based options may exist in theory, **Ed25519 should always be used**, and changing the algorithm is not recommended for production or testing environments.

#### Signing key version {#signing-key-version}

The signing key version identifies **which specific signing key your server is using** when it signs federation events. This version acts as a key ID that allows other servers to determine which public key should be used to verify a given signature.

#### Generating the signing key {#generating-the-signing-key}

The signing key must be generated **externally** using a secure cryptographic tool. For example, you can generate an Ed25519 key pair using OpenSSL:

```
openssl genpkey -algorithm Ed25519 -out signing.key
openssl pkey -in signing.key -pubout -out signing.pub
```

After generating the private key, convert it to **base64 format** and paste the encoded value in the **Signing Key** field in the **Federation** settings. Make sure to use only the base64-encoded key content. If your key is in PEM format, remove the header and footer lines and paste only the encoded value.

------------------------------------------------------------------------

### Step 4: Maximum number of members {#step-4-maximum-number-of-members}

**Maximum number of members when joining a public room in a remote server**: This setting defines the maximum number of users from your workspace who are allowed to join a public room hosted on a remote federated server.

The default value is **100**. Increasing this value allows larger groups to join external rooms but also increases server load, network traffic, and synchronization overhead. For early testing and controlled deployments, it is recommended to keep this value conservative.

------------------------------------------------------------------------

### Step 5: Domain allow list (optional) {#step-5-domain-allow-list-optional}

The **Domain Allow List** lets you explicitly control which remote domains your workspace is allowed to federate with.

When this field is populated, your server will:

- Allow federation only with domains listed here.

- Block all federation traffic from any other domains.

------------------------------------------------------------------------

### Step 6: Event synchronization controls {#step-6-event-synchronization-controls}

These settings determine which real-time user activity signals are exchanged between federated servers. Enabling additional event types can improve the user experience but may also increase server and network load.

#### Process typing events {#process-typing-events}

This setting controls whether typing indicators are synchronized across federated servers. When enabled, users in federated rooms can see when a remote participant is actively typing a message. When disabled, typing activity remains local to each workspace.

:::warning

Enabling this feature increases the number of real-time events exchanged between servers and may slightly increase network and processing overhead.

:::

#### Process presence events {#process-presence-events}

This setting controls whether user presence information (such as online, offline, or away status) is synchronized between federated servers. When enabled, presence updates are exchanged in real time across workspaces. When disabled, presence remains local to each server and is not shared with federated participants.

:::warning

Presence events generate frequent updates, especially at scale. Enabling this option may increase server load and network traffic, but it can be very useful when real-time presence visibility across organizations is needed.

:::

------------------------------------------------------------------------

### Step 7: Room Access Controls {#step-7-room-access-controls}

These settings define which users in your workspace are allowed to participate in federated activities (such as joining remote rooms, sending invites, or looking up federated users). They provide layered authorization controls to help organizations meet security and compliance requirements.

#### Allow joining encrypted federated rooms {#allow-joining-encrypted-federated-rooms}

This setting controls whether users are allowed to join end-to-end encrypted rooms hosted on remote Matrix servers.

When enabled, users can join encrypted federated rooms, but **Rocket.Chat cannot decrypt the messages exchanged in those rooms.** As a result, encrypted content cannot be indexed, moderated, audited, or retained according to Rocket.Chat policies.

:::warning

This option may affect compliance, security monitoring, and data-retention workflows. It’s best enabled when encrypted room access is an intentional part of your organization’s collaboration strategy.

:::

#### Allow joining non-private rooms {#allow-joining-nonprivate-rooms}

This setting controls whether users are allowed to join **public (non-private) rooms** hosted on remote federated servers.

When enabled, users may discover and join public rooms on other servers. When disabled, access to public federated rooms is restricted, and users can only participate in rooms they are explicitly invited to.

:::warning

During the Beta phase, it is recommended to keep this setting disabled to reduce exposure to unmoderated external spaces and to maintain tighter control over federation activity.

:::

#### Users email restrictions {#users-email-restrictions}

When enabled, this setting restricts federated access to users whose **verified email address matches the configured Federation Domain**.

The system automatically validates the user’s email domain against the value defined in [**Federated Domain.**](/docs/federation-configuration#step-2-set-your-federated-domain-server-identity)

**Behaviour:**

- If the user’s email domain matches the configured Federation Domain **and** the email is verified → federated actions are allowed.

- If the domain does not match → federated actions are blocked.

- If the email is not verified → federated actions are blocked.

**For example:**

If:

- **Federation Domain** = `open.rocket.chat`

- User email = `example@open.rocket.chat` (verified)

→ Federation access is allowed.

:::note

When this setting is disabled (default), federated access is controlled only by the `access-federation` permission.

:::

### Step 8: Save, validate, and test federation {#step-8-save-validate-and-test-federation}

After completing all required configuration fields, click **Save** to apply the federation settings to your workspace.

Once the configuration is saved, you should validate federation by performing a basic end-to-end test with a known remote federated server. This typically includes:

- Joining or creating a federated room

- Sending and receiving test messages

- Verifying that membership and message events are synchronized correctly

During testing, monitor your server logs for federation-related warnings or errors. If federation does not behave as expected, review your domain configuration, signing keys, and network accessibility.

At this stage, it is strongly recommended to test in a **controlled environment** before exposing federation to a large group of users.

### Step 9: License & disablement behavior {#step-9-license-disablement-behavior}

Federation is a licensed, premium feature. Its availability and behavior are directly tied to both license status and the federation enablement setting.

**When the license is valid and federation is enabled:**

- Federated rooms operate normally

- Users can send and receive messages

- Invitations can be accepted and processed

- Room membership and events synchronize across servers

**When the license expires or federation is disabled:**

- All existing federated rooms immediately transition to a read-only state

- Users can view historical messages but cannot send new messages

- Invitations can no longer be accepted or created

- The message composer is replaced with a system notice explaining why federation is unavailable

This behavior ensures that data remains visible but prevents any unauthorized continuation of federated communication. Once the license is restored or federation is re-enabled, normal federated communication resumes automatically.
