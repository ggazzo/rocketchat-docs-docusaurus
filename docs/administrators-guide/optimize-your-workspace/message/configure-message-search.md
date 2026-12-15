---
title: "Configure Message Search"
description: "Learn how to use settings search in Rocket Chat. Quickly configure secure communications and collaboration tools."
slug: /docs/configure-message-search
sidebar_position: 1
custom_edit_url: null
---

# Configure Message Search
Configure how users search for messages in workspace rooms. These settings apply only to searching for messages within rooms. They do not affect the global spotlight search, which searches for users, channels, and rooms by name from the search bar at the top of the workspace. For details on searching messages, see [Room Options](/docs/room-options#search-messages).

To access this setting, go to **Manage → Workspace → Settings → Search**.

- **Search Provider**: Select the backend provider used for message search. `Default provider` is the only option and it uses MongoDB's text index to search messages.

To use regular expressions for all searches, enable **Always Search Using RegExp** in [Message Settings](/docs/message).

## Default provider {#default-provider}

- **Global search** ![](/img/d360/Beta%281%29.svg): When enabled, global search extends an in-room message search to cover every room the user is a member of, instead of limiting results to the current room. Users can turn it on while searching for text in any room, and the results include matches from all rooms they are a member of.

- **Page Size**: The number of search results displayed per page.

:::warning

The global search feature is currently in beta and may not function as expected.

:::

## Next steps {#next-steps}

To change the style and templates of workspace emails, see [Customize Email Content](/docs/customize-email-content).
