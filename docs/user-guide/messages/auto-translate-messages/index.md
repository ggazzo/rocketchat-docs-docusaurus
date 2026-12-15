---
title: "Auto-Translate Messages"
description: "Configure auto-translation in Rocket Chat. Enable secure, multilingual communications and inclusive collaboration."
slug: /docs/auto-translate-messages
custom_edit_url: null
---

# Auto-Translate Messages
Auto-Translate automatically translates messages in a room into each user’s selected language. This feature is useful for multilingual teams and global workspaces.

:::warning

Before you begin:

Auto-Translate must be configured by a workspace administrator before users can enable it in rooms. To access Auto-Translate settings, go to **Manage → Workspace → Settings → Message → Auto-Translate.**

:::

## Configure auto-translate {#configure-autotranslate}

### Step 1: Enable Auto-Translate {#step-1-enable-autotranslate}

Enable **Auto-Translate** to allow users with the `auto-translate` permission to use automatic message translation in rooms. Administrators can assign this permission in **Manage → Workspace →** [**Permissions**](/docs/permissions)**.**

### Step 2: Auto-Translate for non-default language members {#step-2-autotranslate-for-nondefault-language-members}

If enabled, users whose language preference differs from the workspace default will automatically receive translated messages when joining a room.

### Step 3: Select a translation service provider {#step-3-select-a-translation-service-provider}

Choose one of the supported providers and configure the required API credentials.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="100%">
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="317"><p>Provider</p></th>
<th data-colwidth="317"><p>Required Configuration</p></th>
<th data-colwidth="317"><p>Notes</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="317"><p><strong>DeepL</strong></p></td>
<td data-colwidth="317"><p>API Key</p></td>
<td data-colwidth="317"><p>Free <a href="https://developers.deepl.com/docs/getting-started/auth">DeepL API plans</a> are not supported.</p></td>
</tr>
<tr class="even">
<td data-colwidth="317"><p><strong>Google Translate</strong></p></td>
<td data-colwidth="317"><p>Google Translate API Key</p></td>
<td data-colwidth="317"><p>Requires a configured <a href="https://docs.cloud.google.com/translate/docs/setup">Google Cloud project.</a></p></td>
</tr>
<tr class="odd">
<td data-colwidth="317"><p><strong>Microsoft Translator</strong></p></td>
<td data-colwidth="317"><p>Microsoft Ocp-Apim-Subscription-Key</p></td>
<td data-colwidth="317"><p>Requires an <a href="https://learn.microsoft.com/en-us/azure/ai-services/translator/how-to/create-translator-resource?tabs=foundry#get-your-authentication-keys-and-endpoint">Azure Translator</a> resource.</p></td>
</tr>
<tr class="even">
<td data-colwidth="317"><p><strong>LibreTranslate</strong></p></td>
<td data-colwidth="317"><ul>
<li><p>LibreTranslate API URL</p></li>
<li><p>API key (if required by the server)</p></li>
</ul></td>
<td data-colwidth="317"><p>Requires a reachable <a href="https://docs.libretranslate.com/">LibreTranslate server</a>, either self-hosted or managed-hosted. Rocket.Chat waits up to 10 seconds for the LibreTranslate server to respond. If it takes longer, the message isn't translated and an error is added to the server logs. This limit can't be changed, and the <strong>Embed request default timeout</strong> setting doesn't affect it.</p>
<p>@@ADM_OPEN note@@</p>
<p>Available since: Rocket.Chat 8.6.0.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
</tbody>
</table>

### Step 4: Configure the selected provider {#step-4-configure-the-selected-provider}

After selecting a provider:

1.  Scroll to the corresponding provider tab.

2.  Enter the required configuration for that provider.

3.  Save your changes.

Refer to the provider’s official documentation for key generation and setup instructions.

------------------------------------------------------------------------

# Enable auto-translate in a room {#enable-autotranslate-in-a-room}

Once enabled by an administrator:

1.  Open the room and click the kebab menu **(⋮)** in the room header.

2.  Select **Auto-Translate**.

3.  Enable **Automatic Translation**.

4.  Choose your preferred language.

Messages you receive in that room will be automatically translated into your selected language.

:::warning

Important notes:

- Translation preferences are user-specific. Your settings do not affect other users.

- Each user receives translations based on their own selected language.

- If you do not see the Auto-Translate option, contact your workspace administrator.

:::

## For developers {#for-developers}

Auto-Translate functionality is also available via the [Auto-Translate API](https://docs.rocket.chat/v1-api/apidocs/translate-message) endpoints.
