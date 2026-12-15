---
title: "CDN"
description: "Configure a CDN for Rocket Chat to deliver faster, secure messaging. Improve resilience, performance, and mission-critical collaboration across global deployments."
slug: /docs/cdn
sidebar_position: 9
custom_edit_url: null
---

# CDN
Content Delivery Networks (CDNs) are an essential tool for efficiently delivering static assets such as JavaScript, CSS, and images to users. Rocket.Chat supports CDN to serve static assets to its workspace. This guide will provide a detailed overview of how to set up a CDN in Rocket.Chat and troubleshoot any issues that may arise.

:::warning

If an incorrect or non-functional CDN prefix is configured, your Rocket.Chat workspace may become inaccessible because required frontend assets will fail to load.

:::

## Configure CDN settings {#cdn-settings}

To configure CDN in Rocket.Chat:

1.  Go to **Manage** ![Screenshot 2025-12-23 130522.png](/img/d360/Screenshot%202025-12-23%20130522.png) **\> Workspace \> Settings \> General.**

2.  Update these settings as required:

    <table data-borderstyle="solid" width="877">
    <colgroup>
    <col style="width: 50%" />
    <col style="width: 50%" />
    </colgroup>
    <tbody>
    <tr class="header">
    <th data-colwidth="232"><p>Settings</p></th>
    <th data-colwidth="645"><p>Description</p></th>
    </tr>
    &#10;<tr class="odd">
    <td data-colwidth="232"><p>CDN prefix</p></td>
    <td data-colwidth="645"><p>The CDN prefix defines the base path used to load static assets. The value you set will determine how asset URLs are generated. For example:</p>
    <ul>
    <li><p><strong>cdn</strong>: /cdn/example-asset.js</p></li>
    <li><p><strong>http://cdn.domain.com</strong>: http://cdn.domain.com/example-asset.js</p></li>
    <li><p><strong>https://cdn.domain.com</strong>: https://cdn.domain.com/example-asset.js</p></li>
    </ul></td>
    </tr>
    <tr class="even">
    <td data-colwidth="232"><p>Use CDN prefix for all assets</p></td>
    <td data-colwidth="645"><p>Enable this setting to serve all static assets (including JS, CSS, and images) through the configured CDN.</p></td>
    </tr>
    <tr class="odd">
    <td data-colwidth="232"><p>CDN Prefix for JS/CSS</p></td>
    <td data-colwidth="645"><p>Apply a CDN prefix only to JavaScript and CSS assets. It uses the same format as the <strong>CDN Prefix setting</strong> but is limited to JS and CSS files.</p></td>
    </tr>
    </tbody>
    </table>

## Troubleshooting {#troubleshooting}

If an incorrect CDN configuration prevents your workspace from loading, you may lose access to the Administration UI. In such cases, you can recover access using one of the following methods.

### Option 1: Reset via database {#1}

You can directly update the MongoDB database to clear the CDN configuration and restore default values. Run the following commands:

```
db.rocketchat_settings.update({_id:"CDN_PREFIX"},{$set:{"value":""}})
db.rocketchat_settings.update({_id:"CDN_JSCSS_PREFIX"},{$set:{"value":""}})
```

This resets both the CDN prefix and the JS/CSS prefix to their default empty values, restoring normal asset delivery.

### Option 2: Use a URL rewrite browser extension {#option-2-use-a-url-rewrite-browser-extension}

If database access is not immediately possible, a browser extension can be used to rewrite CDN URLs back to the original Rocket.Chat server URL. Use this approach with caution and ensure the extension is trusted and secure.
