---
title: "Contributing to Fuselage"
description: "Learn how to contribute to Rocket Chat Fuselage. Build secure, scalable UI components for collaboration."
slug: /docs/contributing-to-fuselage
sidebar_position: 8
custom_edit_url: null
---

# Contributing to Fuselage
This section describes how to set up the Fuselage repository locally and contribute changes. Fuselage is a monorepo containing multiple UI packages used across Rocket.Chat applications.

## Setup {#setup}

1.  Clone the [repository](https://github.com/RocketChat/fuselage/):

```
git clone https://github.com/RocketChat/fuselage.git
```

1.  Inspect available packages. Packages are located under:

```
cd fuselage/packages/
ls
```

Each folder represents a separate Fuselage package.

1.  Install dependencies and build. From the repository root:

```
yarn && yarn build
```

This installs dependencies and builds all packages.

## Running storybook {#running-storybook}

Some packages include [Storybook](https://storybook.js.org/) for local component development.

To run Storybook for a specific package:

```
cd packages/fuselage   # or another package
yarn storybook
```

Storybook runs on port `6006`.

:::warning

If you create a new component, you must provide a Storybook story. Pull requests without stories will not be approved.

:::

## Snapshots {#snapshots}

If you modify a component, you must update Jest snapshots before opening a pull request.

```
yarn jest --updateSnapshot
```

This generates or updates snapshot files named:

```
<ComponentName>.spec.tsx.snap
```

These files must be committed. If they are missing or outdated, CI will fail. For additional details, refer to [Jest snapshot documentation.](https://jestjs.io/docs/snapshot-testing)

## After merge {#after-merge}

Once a pull request is merged:

- The changes become part of the Fuselage repository.

- Updated Fuselage packages are published during the Rocket.Chat release cycle.

## Testing changes in Rocket.Chat {#testing-changes-in-rocketchat}

If you need to test local Fuselage changes inside the Rocket.Chat repository, follow the instructions in the [Fuselage components documentation.](/docs/testing-fuselage-components)
