---
title: "Configure Meta Tags"
description: "Configure meta settings in Rocket Chat. Ensure secure collaboration and tailored workspace setup."
slug: /docs/configure-meta-tags
sidebar_position: 5
custom_edit_url: null
---

# Configure Meta Tags
Use the **Meta** settings to add meta tags to your workspace's web pages. Meta tags give search engines and other services information about your workspace, such as its language and whether it should be indexed.

To access these settings, go to **Manage → Workspace → Settings → Meta**. Update the following fields:

- **Language**: The language of your workspace's pages. For example, `en`.

- **Facebook App Id**: Your Facebook app ID. When provided, Facebook can link shared workspace pages to your app through Open Graph.

- **Robots**: Tells search engines which pages to index and which links to follow.

- **Google Site Verification**: The verification code from Google Search Console, to prove that you own the workspace URL.

- **MSValidate.01**: The verification code from Bing Webmaster Tools, to prove that you own the workspace URL.

- **Custom Meta Tags**: Any other meta tags you want to add to the page header. For example:

```
<meta name="description" content="Team chat for Example Inc." />
<meta name="theme-color" content="#004744" />
```

Click **Save changes** to apply your changes.

## Next steps {#next-steps}

To choose where uploaded files are stored, see [File Storage](/docs/file-storage). On cloud-hosted workspaces, file storage is already configured, so you can continue with [Feature Preview](/docs/feature-preview).
