---
title: "Manage Workspace Assets"
description: "Learn how to manage assets in Rocket Chat. Enable secure branding, storage, and communication."
slug: /docs/assets
sidebar_position: 3
custom_edit_url: null
---

# Manage Workspace Assets
Use the **Assets** settings to upload the logos, icons, and background images that brand your workspace in browsers and in the desktop and mobile apps.

To access these settings, go to **Manage → Workspace → Settings → Assets**. Update the following settings according to your preferences or your organization's guidelines:

|                                                   |                                                                                                                       |                                                                                    |
|---------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------|
| Field                                             | Description                                                                                                           | Recommended size                                                                   |
| **Enable SVG favicon**                            | When enabled, you can set an SVG favicon.                                                                             | Not applicable                                                                     |
| **logo (svg, png, jpg)**                          | The main branding image of the workspace. It appears in the sidebar footer and in other parts of the workspace.       | 300px × 300px, with a transparent background                                       |
| **logo - dark theme (svg, png, jpg)**             | The version of the logo used in the dark theme.                                                                       | 300px × 300px                                                                      |
| **login background (svg, png, jpg)**              | The background image of the login and sign-up screens.                                                                | 1920px × 1080px, with a 72dpi resolution                                           |
| **login background - dark theme (svg, png, jpg)** | The version of the login background used in the dark theme.                                                           | 1920px × 1080px, with a 72dpi resolution                                           |
| **favicon (ico)**                                 | The browser tab icon in `.ico` format.                                                                                | 16px × 16px                                                                        |
| **favicon (svg)**                                 | The browser tab icon in `.svg` format. In the desktop app, it also appears as the workspace logo in the servers list. | 16px × 16px                                                                        |
| **favicon 16x16 (png)**                           | The browser tab icon in PNG format.                                                                                   | 16px × 16px                                                                        |
| **favicon 32x32 (png)**                           | A larger browser tab icon in PNG format.                                                                              | 32px × 32px                                                                        |
| **android-chrome 192x192 (png)**                  | The icon shown on the Android home screen.                                                                            | 192px × 192px                                                                      |
| **android-chrome 512x512 (png)**                  | This asset refers to the icon displayed on the workspace tab when accessed via Chrome on an Android device.           | 512px × 512px                                                                      |
| **apple-touch-icon 180x180 (png)**                | The icon shown when users add the workspace to their home screen on iOS.                                              | 180px × 180px                                                                      |
| **apple-touch-icon-precomposed 180x180 (png)**    | A version of the iOS home screen icon that skips the automatic iOS icon effects.                                      | 180px × 180px                                                                      |
| **mstile 70x70 (png)**                            | Windows Start screen tile, small size.                                                                                | 70px × 70px                                                                        |
| **mstile 144x144 (png)**                          | Windows Start screen tile for higher-resolution screens.                                                              | 144px × 144px                                                                      |
| **mstile 150x150 (png)**                          | Windows Start screen tile, medium size.                                                                               | 150px × 150px                                                                      |
| **mstile 310x310 (png)**                          | Windows Start screen tile, large size.                                                                                | 310px × 310px                                                                      |
| **mstile 310x150 (png)**                          | Windows Start screen tile, wide size.                                                                                 | 310px × 150px                                                                      |
| **safari pinned tab (svg)**                       | The icon shown on pinned tabs in Safari.                                                                              | 16px × 16px, with a transparent background so it blends with the browser interface |

:::note

You can also set assets using the [Assets API](https://docs.rocket.chat/v1-api/apidocs/assets-api) endpoints.

:::

------------------------------------------------------------------------

## FAQs {#faqs}

<details>
<summary>How do I change my workspace logo in the server list of the desktop app?</summary>

1.  Go to **Manage** → **Workspace** → **Settings** → **Assets**.

2.  Upload your logo (SVG format) in the **favicon (svg)** field.

</details>

<details>
<summary>How do I change my workspace logo in the server list of the mobile app?</summary>

1.  Go to **Manage** → **Workspace** → **Settings** → **Assets**.

2.  Upload a **512×512 PNG** version of your logo in the **android-chrome 512x512 (png)** field.

</details>

------------------------------------------------------------------------

## Next steps {#next-steps}

To add your own notification sounds and emojis, see [Manage Custom Sounds and Emojis](/docs/manage-custom-sounds-and-emojis).
