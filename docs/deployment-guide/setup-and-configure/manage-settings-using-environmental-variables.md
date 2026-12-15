---
title: "Manage Settings Using Environment Variables"
description: "Learn to manage Rocket Chat settings using environment variables. Enable secure messaging, scalability, and reliable collaboration with flexible configuration."
slug: /docs/manage-settings-using-environmental-variables
sidebar_position: 3
custom_edit_url: null
---

# Manage Settings Using Environment Variables
Rocket.Chat allows you to manage workspace settings using environment variables instead of updating them through the admin UI or database. This approach is useful for automating deployments and maintaining consistent configurations across environments.

This guide explains how to configure settings with environment variables and outlines the supported data types.

------------------------------------------------------------------------

## Get a setting ID {#get-a-setting-id}

To manage a setting using an environment variable, you need its **setting ID**.

Hover over a setting name in **Administration \> Workspace \> Settings** to view its ID in the tooltip.

![](/img/d360/Manage%20Settings%20Using%20Environmental%20Variables.avif)

------------------------------------------------------------------------

## Set environment variables {#set-environment-variables}

Each [deployment method](/docs/deployment-guide) provides its own way to define environment variables. Refer to the appropriate guide:

1.  **Docker**: Refer to [Set Rocket.Chat deployment environment variable on Docker](/docs/deploy-with-docker-docker-compose#set-rocketchat-deployment-environment-variable-on-docker).

2.  **Kubernetes**: Visit the [Set Rocket.Chat deployment environment variable on Kubernetes](/docs/deploy-with-kubernetes#set-rocketchat-deployment-environment-variable-on-kubernetes) guide.

3.  **Podman**: Go to [Set Rocket.Chat deployment environment variable on Podman](/docs/deploy-with-podman#set-rocketchat-deployment-environment-variable-on-podman).

:::note

The examples in this guide follow the [Docker](/docs/deploy-with-docker-docker-compose#set-rocketchat-deployment-environment-variable-on-docker) setup.

:::

------------------------------------------------------------------------

## Configure settings with environment variables {#configuring-settings-with-environment-variables}

Using environment variables in Rocket.Chat, you can:

- Set initial values for settings

- Override existing values

- Block settings from being changed

- Hide settings

The following sections describe each option.

### Set the initial value for a setting {#set-the-initial-value-for-a-setting}

To define a setting value when the server starts for the first time, use:

```
SETTING_ID=VALUE
```

For example:

```
FileUpload_Storage_Type: GoogleCloudStorage
```

:::warning

This applies only if the setting has not been configured previously in the UI or database. If the setting already has a value, use [Overwrite the setting value](/docs/manage-settings-using-environmental-variables#overwrite-the-setting-value).

:::

### Overwrite the setting value {#overwrite-the-setting-value}

To overwrite an existing setting value, prefix the setting ID with `OVERWRITE_SETTING_`. For example:

```
OVERWRITE_SETTING_FileUpload_Storage_Type: GoogleCloudStorage
```

:::note

Settings defined with `OVERWRITE_SETTING_` environment variables take precedence over changes made in the workspace UI. If you change a setting in the UI, its value will revert to the environment-defined value when the workspace restarts. To make a persistent change, update or remove the environment variable.

:::

### Block settings {#block-settings}

To prevent a setting from being changed through the UI or API, use `SETTINGS_BLOCKED` with a comma-separated list of setting IDs. For example:

```
SETTINGS_BLOCKED: FileUpload_Storage_Type,FileUpload_GoogleStorage_AccessId,FileUpload_GoogleStorage_Secret
```

To unblock any setting, remove it from the list and restart your Rocket.Chat server.

### Hide settings {#hide-settings}

To hide sensitive settings from appearing in the workspace UI, use the `SETTINGS_HIDDEN` variable with a comma-separated list of setting IDs you want to hide. For example:

```
SETTINGS_HIDDEN: FileUpload_GoogleStorage_AccessId,FileUpload_GoogleStorage_Secret
```

:::note

Use this command with extreme caution. Avoid hiding settings required by the Rocket.Chat client, such as `FileUpload_Storage_Type`, as this can break functionality.

:::

## Setting metadata and data types {#setting-metadata-and-data-types}

To use environment variables effectively, it helps to understand the structure of each setting. Each setting includes metadata like its ID, type, default value, and visibility. When setting values via environment variables, you must use the correct data type—e.g., string, boolean, number, etc.

### Basic settings {#basic-settings}

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="730"><p>Name</p></th>
<th data-colwidth="730"><p>Data Type</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="730"><p><code>_id</code></p></td>
<td data-colwidth="730"><p><code>SettingId</code> = string</p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>type</code></p></td>
<td data-colwidth="730"><ul>
<li><p>boolean</p></li>
<li><p>timezone</p></li>
<li><p>string</p></li>
<li><p>relativeUrl</p></li>
<li><p>password</p></li>
<li><p>int</p></li>
<li><p>select</p></li>
<li><p>multiSelect</p></li>
<li><p>language</p></li>
<li><p>color</p></li>
<li><p>font</p></li>
<li><p>code</p></li>
<li><p>action</p></li>
<li><p>asset</p></li>
<li><p>roomPick</p></li>
<li><p>group</p></li>
<li><p>date</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>public</code></p></td>
<td data-colwidth="730"><p>boolean</p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>env</code></p></td>
<td data-colwidth="730"><p>boolean</p></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>group</code> (Optional)</p></td>
<td data-colwidth="730"><p><code>GroupId</code> = <code>SettingId</code></p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>section</code> (Optional)</p></td>
<td data-colwidth="730"><p><code>SectionName</code> = string</p></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>tab</code> (Optional)</p></td>
<td data-colwidth="730"><p><code>TabId</code> = <code>SettingId</code></p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>i18nLabel</code></p></td>
<td data-colwidth="730"><p>string</p></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>value</code></p></td>
<td data-colwidth="730"><p><code>SettingValue</code> can be one of the following types:</p>
<ul>
<li><p>string</p></li>
<li><p>boolean</p></li>
<li><p>number</p></li>
<li><p>SettingValueMultiSelect</p></li>
<li><p>Date</p></li>
<li><p>AssetValue</p></li>
<li><p>undefined</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>packageValue</code></p></td>
<td data-colwidth="730"><p><code>SettingValue</code> can be one of the following types:</p>
<ul>
<li><p>string</p></li>
<li><p>boolean</p></li>
<li><p>number</p></li>
<li><p>SettingValueMultiSelect</p></li>
<li><p>Date</p></li>
<li><p>AssetValue</p></li>
<li><p>undefined</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>blocked</code></p></td>
<td data-colwidth="730"><p>boolean</p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>enableQuery</code> (Optional)</p></td>
<td data-colwidth="730"><p>string</p></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>displayQuery</code> (Optional)</p></td>
<td data-colwidth="730"><p>string</p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>sorter</code></p></td>
<td data-colwidth="730"><p>number</p></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>properties</code> (Optional)</p></td>
<td data-colwidth="730"><p>unknown</p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>enterprise</code> (Optional)</p></td>
<td data-colwidth="730"><p>boolean</p></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>requiredOnWizard</code> (Optional)</p></td>
<td data-colwidth="730"><p>boolean</p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>hidden</code> (Optional)</p></td>
<td data-colwidth="730"><p>boolean</p></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>modules</code> (Optional)</p></td>
<td data-colwidth="730"><p>Array</p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>invalidValue</code> (Optional)</p></td>
<td data-colwidth="730"><p><code>SettingValue</code> can be one of the following values:</p>
<ul>
<li><p>string</p></li>
<li><p>boolean</p></li>
<li><p>number</p></li>
<li><p>SettingValueMultiSelect</p></li>
<li><p>Date</p></li>
<li><p>AssetValue</p></li>
<li><p>undefined</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>valueSource</code> (Optional)</p></td>
<td data-colwidth="730"><p>string</p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>secret</code> (Optional)</p></td>
<td data-colwidth="730"><p>boolean</p></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>i18nDescription</code> (Optional)</p></td>
<td data-colwidth="730"><p>string</p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>autocomplete</code> (Optional)</p></td>
<td data-colwidth="730"><p>boolean</p></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>processEnvValue</code> (Optional)</p></td>
<td data-colwidth="730"><p><code>SettingValue</code> can be one of the following values:</p>
<ul>
<li><p>string</p></li>
<li><p>boolean</p></li>
<li><p>number</p></li>
<li><p>SettingValueMultiSelect</p></li>
<li><p>Date</p></li>
<li><p>AssetValue</p></li>
<li><p>undefined</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>meteorSettingsValue</code> (Optional)</p></td>
<td data-colwidth="730"><p><code>SettingValue</code> can be one of the following values:</p>
<ul>
<li><p>string</p></li>
<li><p>boolean</p></li>
<li><p>number</p></li>
<li><p>SettingValueMultiSelect</p></li>
<li><p>Date</p></li>
<li><p>AssetValue</p></li>
<li><p>undefined</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>ts</code></p></td>
<td data-colwidth="730"><p>Date</p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>createdAt</code></p></td>
<td data-colwidth="730"><p>Date</p></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>_updatedAt</code> (Optional)</p></td>
<td data-colwidth="730"><p>Date</p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>multiline</code> (Optional)</p></td>
<td data-colwidth="730"><p>boolean</p></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>values</code> (Optional)</p></td>
<td data-colwidth="730"><p>Array</p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>placeholder</code> (Optional)</p></td>
<td data-colwidth="730"><p>string</p></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>wizard</code> (Optional)</p></td>
<td data-colwidth="730"><ul>
<li><p><code>step</code>: number</p></li>
<li><p><code>order</code>: number</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>persistent</code> (Optional)</p></td>
<td data-colwidth="730"><p>boolean</p></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>readonly</code> (Optional)</p></td>
<td data-colwidth="730"><p>boolean</p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>alert</code> (Optional)</p></td>
<td data-colwidth="730"><p>string</p></td>
</tr>
<tr class="odd">
<td data-colwidth="730"><p><code>private</code> (Optional)</p></td>
<td data-colwidth="730"><p>boolean</p></td>
</tr>
</tbody>
</table>

### Group settings {#group-settings}

|                   |           |
|-------------------|-----------|
| Name              | Data Type |
| `_id`             | string    |
| `hidden`          | boolean   |
| `blocked`         | boolean   |
| `ts`              | Date      |
| `sorter`          | number    |
| `i18nLabel`       | string    |
| `displayQuery`    | string    |
| `i18nDescription` | string    |
| `value`           | undefined |
| `type`            | group     |
| `alert`           | string    |

### Enterprise settings {#enterprise-settings}

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="730"><p>Name</p></th>
<th data-colwidth="730"><p>Data Type</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="730"><p><code>enterprise</code></p></td>
<td data-colwidth="730"><p>true</p></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>invalidValue</code></p></td>
<td data-colwidth="730"><p><code>SettingValue</code> can be one of the following values:</p>
<ul>
<li><p>string</p></li>
<li><p>boolean</p></li>
<li><p>number</p></li>
<li><p>SettingValueMultiSelect</p></li>
<li><p>Date</p></li>
<li><p>AssetValue</p></li>
<li><p>undefined</p></li>
</ul></td>
</tr>
</tbody>
</table>

### Color settings {#color-settings}

|                            |               |
|----------------------------|---------------|
| Name                       | Data Type     |
| `type`                     | color         |
| `editor`                   | SettingEditor |
| `packageEditor` (Optional) | SettingEditor |

### Action settings {#action-settings}

|                         |           |
|-------------------------|-----------|
| Name                    | Data Type |
| `type`                  | action    |
| `value`                 | string    |
| `actionText` (Optional) | string    |

### Code settings {#code-settings}

|                         |           |
|-------------------------|-----------|
| Name                    | Data Type |
| `type`                  | action    |
| `value`                 | string    |
| `actionText` (Optional) | string    |

### Asset settings {#asset-settings}

|                   |                            |
|-------------------|----------------------------|
| Name              | Data Type                  |
| `type`            | asset                      |
| `value`           | AssetValue                 |
| `fileConstraints` | IRocketChatAssetConstraint |
| `asset`           | string                     |

### SelectOption settings {#selectoption-settings}

<table data-bordercollapse="collapse" data-borderstyle="Solid" width="100%">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="730"><p>Name</p></th>
<th data-colwidth="730"><p>Data Type</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="730"><p><code>key</code></p></td>
<td data-colwidth="730"><p>The type can be:</p>
<ul>
<li><p>string</p></li>
<li><p>number</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="730"><p><code>i18nLabel</code></p></td>
<td data-colwidth="730"><p>string</p></td>
</tr>
</tbody>
</table>

### Editor settings {#editor-settings}

|              |            |
|--------------|------------|
| Name         | Data Type  |
| `COLOR`      | color      |
| `EXPRESSION` | expression |

### Date settings {#date-settings}

|         |           |
|---------|-----------|
| Name    | Data Type |
| `type`  | Date      |
| `value` | Date      |

### Statistics settings {#statistics-settings}

|                                            |           |
|--------------------------------------------|-----------|
| Name                                       | Data Type |
| `account2fa` (Optional)                    | boolean   |
| `cannedResponsesEnabled` (Optional)        | boolean   |
| `e2e` (Optional)                           | boolean   |
| `e2eDefaultDirectRoom` (Optional)          | boolean   |
| `e2eDefaultPrivateRoom` (Optional)         | boolean   |
| `smtpHost` (Optional)                      | string    |
| `smtpPort` (Optional)                      | string    |
| `fromEmail` (Optional)                     | string    |
| `fileUploadEnable` (Optional)              | boolean   |
| `frameworkDevMode` (Optional)              | boolean   |
| `frameworkEnable` (Optional)               | boolean   |
| `surveyEnabled` (Optional)                 | boolean   |
| `updateChecker` (Optional)                 | boolean   |
| `liveStream` (Optional)                    | boolean   |
| `broadcasting` (Optional)                  | boolean   |
| `allowEditing` (Optional)                  | boolean   |
| `allowDeleting` (Optional)                 | boolean   |
| `allowUnrecognizedSlashCommand` (Optional) | boolean   |
| `allowBadWordsFilter` (Optional)           | boolean   |
| `readReceiptEnabled` (Optional)            | boolean   |
| `readReceiptStoreUsers` (Optional)         | boolean   |
| `pushEnable` (Optional)                    | boolean   |
| `globalSearchEnabled` (Optional)           | boolean   |
| `threadsEnabled` (Optional)                | boolean   |
| `bigBlueButton` (Optional)                 | boolean   |
| `jitsiEnabled` (Optional)                  | boolean   |

Environment variables provide a controlled way to manage workspace settings during deployment. Use them to define initial values, enforce overrides, and restrict or hide settings where necessary. Always ensure that values match the expected data type.
