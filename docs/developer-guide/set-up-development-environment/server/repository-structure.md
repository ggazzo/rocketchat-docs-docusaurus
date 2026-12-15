---
title: "Repository Structure"
description: "Explore Rocket Chat\u2019s repository structure. Understand folders, code organisation, and secure collaboration for developers."
slug: /docs/repository-structure
sidebar_position: 1
custom_edit_url: null
---

# Repository Structure
This guide outlines the structure of the Rocket.Chat server repository to help developers navigate the codebase.

**Key characteristics**

- The repository follows a modular architecture that separates functionality across packages and services. See [Architecture and Components](/docs/architecture-and-components) for details.

- Rocket.Chat uses a monorepo to manage the server and the packages shared across projects, including [Apps-Engine](https://github.com/RocketChat/Rocket.Chat/tree/develop/packages/apps-engine) and [Livechat](https://github.com/RocketChat/Rocket.Chat/tree/develop/packages/livechat).

- Core components are built using [Meteor](https://www.meteor.com/) and [React](https://reactjs.org/). Familiarity with these frameworks is recommended.

:::warning

**Planned change:**

Rocket.Chat is transitioning away from Meteor toward a more manual structure to support increased flexibility and scalability.

:::

## Directory structure {#directory-structure}

```
Rocket.Chat
├── README.md
├── apps/
│   ├── meteor/
│   │   ├── client/         # Frontend code
│   │   ├── definition/
│   │   ├── ee/             # Enterprise related code
│   │   ├── imports/
│   │   ├── install.sh*
│   │   ├── lib/            # Helper functions, classes, and methods
│   │   ├── package.json
│   │   ├── packages/       # Meteor packages used by the application
│   │   ├── private/        # Private files and assets only available within the project
│   │   ├── public/         # Publicly available files served directly from the project root
│   │   ├── server/         # Server side only code
│   │   └── tests/          # Tests
│   └── uikit-playground/
├── ee/
│   ├── apps/               # Enterprise microservices
│   └── packages/
├── package.json
├── packages/               # Houses sharable code that can be used by different projects
│   ├── agenda/
│   ├── api-client/
│   ├── apps-engine/        # Apps-Engine framework
│   ├── cas-validate/
│   ├── core-typings/       # Type definitions used for core Rocket.Chat
│   │   ├── src/
│   ├── eslint-config/      # Config files and rules for code and unit tests
│   ├── i18n/               # Translations
│   ├── livechat/           # Livechat widget
│   ├── model-typings/
│   ├── models/
│   ├── rest-typings/       # Signatures of endpoints
│   ├── ui-client/
│   ├── ui-contexts/
│   └── ui-video-conf/
```

### Key directories {#key-directories}

The following directories provide the foundation for Rocket.Chat’s application structure.

|                                      |                                                                                                                      |
|--------------------------------------|----------------------------------------------------------------------------------------------------------------------|
| Directory                            | Description                                                                                                          |
| `apps/meteor/client/views/`          | Holds the UI views rendered on the client. The application root file is located at `client/views/root/AppRoot.tsx`.  |
| `apps/meteor/client/lib/`            | Provides shared client-side utilities and reusable logic to support application features.                            |
| `apps/meteor/packages/`              | Includes Meteor packages used by the application, such as `rocketchat-i18n` and `rocketchat-livechat`.               |
| `apps/meteor/server/services/`       | Contains server-side services, organized in one folder per domain, such as `messages`, `calendar`, and `federation`. |
| `apps/meteor/server/meteor-methods/` | Defines server-side Meteor methods that handle application logic, grouped by domain.                                 |
| `apps/meteor/server/lib/`            | Contains shared server utilities and supporting logic used across backend components.                                |

:::note

For more information about Meteor, see the [Meteor documentation](https://guide.meteor.com/structure.html).

:::

:::warning

**Architecture note**

New features are being developed outside the legacy Meteor structure within the `apps/` directory, while existing Meteor-based components continue to be maintained.

:::
