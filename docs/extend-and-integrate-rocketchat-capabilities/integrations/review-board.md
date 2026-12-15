---
title: "Review Board"
slug: /docs/review-board
sidebar_position: 14
custom_edit_url: null
---

# Review Board
Add ReviewBoard notifications via a new WebHook in Rocket.Chat

1.  In Rocket.Chat go to **Manage** ![Screenshot 2025-12-23 130522.png](/img/d360/Screenshot%202025-12-23%20130522.png) **\> Workspace \> Integrations** and create **New Integration**.

2.  Select **Incoming WebHook**.

3.  Follow all instructions like Enable, give it a name, link to channel etc. Set **Enable** **Script** to true and enter the contents of [this script](https://github.com/almonteb/rocketchat-hook-reviewboard/blob/master/src/plugin.js).

4.  Click **Save changes** and copy the *WebHook URL* (added just below the script box).

5.  In ReviewBoard, configure a new WebHook per [these instructions](https://www.reviewboard.org/docs/manual/dev/admin/configuration/webhooks/).
