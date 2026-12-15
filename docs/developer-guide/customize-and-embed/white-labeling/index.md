---
title: "White Labeling"
description: "Discover how to white-label Rocket Chat. Customise branding, design secure messaging apps, and adapt collaboration tools."
slug: /docs/white-labeling
custom_edit_url: null
---

# White Labeling
As a robust open-source communication platform, Rocket.Chat offers extensive customization options, including white-labeling. This enhances user experience, promotes brand consistency, and adds a unique, personalized touch to your communication platform.

## Customize Rocket.Chat from code

We recommend cloning the [Rocket.Chat GitHub repository](https://github.com/RocketChat/Rocket.Chat) to customize Rocket.Chat. This allows building on the existing codebase and making necessary changes based on requirements to the following:

- Add new packages

- Build custom UIs

- Extend logic, etc.

- Customize [colors](/docs/customizing-colors)

This approach ensures that the core functionality remains intact while allowing individualized adjustments.

:::note

Due to the unique needs of each user, it is difficult to provide detailed information on the specific customizations that can be made with the Rocket.Chat codebase. The extent and nature of these customizations will depend on individual requirements and preferences.

:::

## Deploy a customized version of Rocket.Chat

If you're planning to build a custom deployment option, such as a Docker image or snap package, you can refer to the Rocket.Chat [Dockerfile](https://github.com/RocketChat/Rocket.Chat/tree/develop/apps/meteor/.docker) and [build script](https://github.com/RocketChat/Rocket.Chat/actions/workflows/build_and_test.yml). These resources provide everything you need to kickstart your customization journey.

Additionally, you can personalize your workspace's layout using [custom CSS](/docs/customize-workspace-layout#custom-css) and JavaScript and create [email templates](/docs/customize-email-content) for outgoing emails. For basic customization without altering the source code, explore the available [white-labeling](/docs/white-labeling-and-customizing-workspace) options.

By leveraging the white-labeling features, you can tailor your workspace’s appearance and functionality to match your brand identity and specific needs, with or without altering the source code.
