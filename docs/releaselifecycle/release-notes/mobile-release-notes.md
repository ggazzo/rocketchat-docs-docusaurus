---
title: "Mobile"
description: "Explore Rocket.Chat mobile release notes. Ensure secure messaging, app stability, and collaboration enhancements."
slug: /docs/mobile-release-notes
sidebar_position: 3
custom_edit_url: null
---

# Mobile
## [Release 4.79.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.79.0) {#release-4790}

**Release Date:** November 30, 2026

## **New feature** {#new-feature4}

- Added a system message for ABAC-managed rooms when a change to the room attributes removes members, for example "changed the room attributes, and 3 members were removed by ABAC".

- Improved how unread rooms stand out in the rooms list. Unread rooms now show the room icon and last message preview in a stronger color, and the timestamp in an accent color.

## **Bug fixes** {#bug-fixes41}

- Fixed a regression introduced in 4.78.0 where rooms disappeared from the rooms list while the app was connecting to the workspace.

- Fixed the app staying on **Connecting...** when opened without a network connection. The app now keeps trying and connects once the network is back.

- Fixed push notifications not being registered on every workspace when you're signed in to more than one.

- Fixed Android push notifications showing a letter instead of the sender's avatar.

- Fixed answering incoming voice calls from the device's call screen failing on workspaces that don't use a microservices deployment.

- Fixed messages in end-to-end encrypted rooms getting stuck while sending when the room's encryption key isn't available. They're now marked as failed, and the app never sends them unencrypted.

- Fixed sending a file again after its upload failed showing an **Upload in progress** error. Failed uploads of some Android files now also show **Error uploading** instead of staying on **Uploading**.

- Fixed the message composer being empty when editing a thread message after using **Clear local workspace cache**.

- Fixed the quote being lost when using **Reply in direct message** on a thread message.

- Fixed toast messages not appearing after the two-factor authentication prompt closed.

- Fixed the keyboard not opening for the code field in the two-factor authentication prompt on Android.

- Fixed tapping **Connect** again for a workspace you haven't signed in to not opening the workspace screen.

- Fixed room messages staying hidden on iOS until the keyboard opened.

- Fixed sharing a page from Firefox on iOS sharing only the page title instead of the link.

- Improved performance when starting the app, signing in, and opening a room's actions.

For more details, check out our [GitHub release page.](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.79.0)

------------------------------------------------------------------------

## [Release 4.78.1](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.78.1) {#release-4781}

**Release Date:** November 9, 2026

## Bug fixes {#bug-fixes42}

- Fixed a regression introduced in 4.78.0 where PDFs and other non-image attachments failed to open on Android.

- Fixed saving room changes failing on Rocket.Chat 9.0 and later. This affected editing a room's information, changing the room avatar, and turning end-to-end encryption on or off for a room.

- Fixed the language list in **Auto-translate** being empty on Rocket.Chat 9.0 and later.

- Fixed nested list items missing from messages on Rocket.Chat 9.0 and later. Indented items in bulleted, numbered, and task lists now appear under their parent item.

- Fixed the **Name** field showing no error text when you save an invalid room name. The field now shows "\[room name\] is not a valid room name".

- Fixed system messages hidden by the workspace's **Hide system messages** setting still appearing in rooms that have their own hidden system messages. Rooms now hide the message types selected in both places.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.78.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.78.0) {#release-4780}

**Release Date:** November 4, 2026

## New feature {#new-feature3}

- Added full support for custom sidebar categories on workspaces running Rocket.Chat 8.9.0 or later with a valid Enterprise license, when **Categories** is enabled in the display preferences. You can create a category from **Create new** → **Category**, move rooms with the **Move to category** swipe action or the **Category** option in room actions, and open a category to manage its rooms, rename it, choose how unread rooms are displayed, change its display and sort options, or delete it. Categories can be reordered from **Display** → **Category order**.

- Added collapsible sections to the rooms list. Collapsed sections show the unread and mention counts of their rooms and stay collapsed after the app restarts.

- Renamed the **Unread on top** option under **Group by** in the display preferences to **Unread**, and added a **Display** button to the rooms list header.

- Moved the button for creating a channel, team, direct message, or discussion from the rooms list header to a floating button at the bottom of the rooms list.

- Added Liquid Glass support on iOS 26, including native navigation bars, the system search bar, updated settings screens, and a new app icon.

- Added in-app video conferences for workspaces that use LiveKit. Calls open inside the app and can be minimized while you keep chatting. Screen sharing isn't available yet.

- Added Apps-Engine action buttons, including AI app actions, to the message composer **+** menu.

- Improved room swipe actions so only one room can be swiped open at a time.

- Improved the message shown for encrypted messages that can't be decrypted. Messages, thread previews, and screen readers now show "This message is end-to-end encrypted and cannot be decrypted due to incorrect encryption key", matching the web client.

## Bug fixes {#bug-fixes40}

- Fixed end-to-end encrypted rooms not appearing in the share extension. Rooms that can't receive shared content yet are shown as disabled with the reason, such as "Enter your E2EE password to share here" or "Waiting for encryption keys".

- Fixed captions being lost when sending files in end-to-end encrypted rooms.

- Fixed the room **Members** list showing real names when the workspace's **Use real name** setting is disabled.

- Fixed the message composer keeping the height of a long message after it was sent, and not growing while typing on iOS until the first message was sent.

- Fixed several emoji picker issues: the keyboard not reopening after visiting a thread, the emoji search field being hidden behind the keyboard, and the Android back button leaving the room instead of closing the picker.

- Fixed file names with Cyrillic or other non-Latin characters being uploaded with encoded names on iOS.

- Fixed long room names wrapping in the message composer placeholder. The placeholder now fits the input width.

- Fixed the **Directory** list showing duplicate rooms or results from a previous search while scrolling.

- Fixed **Voice call** and other licensed features missing on workspaces where the deprecated license methods are disabled.

- Fixed a second shared file opening the rooms list instead of the share screen on Android when the app was recently started.

- Fixed link previews shifting messages while a room loads.

- Fixed user search in **New call** returning no results on Rocket.Chat 9.0 and later.

- Fixed the Omnichannel switch and queue appearing when Omnichannel is disabled on the workspace.

- Fixed older files appearing broken in the **Files** list on Rocket.Chat 9.0 and later.

- Fixed unclosed code blocks displaying as plain text on Rocket.Chat 9.0 and later. The app now closes them before sending or editing a message.

- Fixed the two-factor authentication and join code prompts being hidden behind the keyboard on iOS.

- Fixed a regression introduced in 4.77.0 where the app could crash on iOS when a room's unread count changed.

- Fixed a regression introduced in 4.77.2 where adding more than 10 users to a channel could fail due to rate limiting.

- Improved performance when opening rooms and loading avatars and app messages.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.77.1](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.77.1) {#release-4771}

**Release Date:** October 13, 2026

### New feature {#new-feature1}

- Renamed the **Types** option under **Group by** in the rooms list display preferences to **Categories**. Custom sidebar categories now appear in the rooms list only when this option is enabled.

### Bug fixes {#bug-fixes38}

- Fixed workspace credentials being added to attachment URLs hosted outside the workspace. Credentials are now only sent to files served from the workspace, its CDN, or its site URL, including reply thumbnails and link previews.

- Hardened workspace authentication so Basic authentication credentials are only sent to the workspace they belong to. Opening a link to a workspace that hasn't been added to the app now requires confirmation, and connecting to an unresponsive workspace now times out after 30 seconds with a "Connection timed out" message.

- Fixed a regression on iOS where the edit option was missing when previewing files. Edits are now saved as a copy of the file.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.77.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.77.0) {#release-4770}

**Release Date**: September 30, 2026

### New feature {#new-feature2}

- Improved date separators with a new pill-style design and added a floating version that appears while scrolling through messages as you move between days.

- Added support for custom sidebar categories in the rooms list, matching the categories and order configured on web. Rooms now appear under their assigned categories and move between categories and default groups as their assignments change.

### Bug fixes {#bug-fixes39}

- Fixed a security issue that allowed a newly enrolled biometric to unlock the app after the device's biometric enrollment changed. The app now requires the passcode and disables biometric unlock until it is re-enabled.

- Fixed extra header spacing on the Android **Add workspace** screen to match the other screens.

- Hardened authentication and deep-link login to prevent sessions from being shared between servers and require confirmation before logging in through a deep link. Android notification receivers are also no longer accessible to other apps.

- Fixed room list message previews showing a wrong built-in emoji instead of the custom emoji when both use the same shortcode. Previews now match the emoji shown in the message.

- Fixed video attachments on iOS getting stuck loading instead of playing after they were downloaded.

- Fixed room changes being lost when several updates arrived for the same room at once.

- Fixed incoming calls being blocked on Android 12 and earlier after ending a previous call.

- Fixed the app crashing when sharing audio, HTML, or ZIP files, or a file that can't be found. The app now shows “The shared file could not be found” and returns you to the rooms list.

- Fixed emojis sent from web displaying as raw text on mobile instead of the corresponding emoji.

- Fixed resolved link previews disappearing from messages.

- Fixed an issue where the list of users who reacted to a message was cut off behind the navigation bar on Android.

- Fixed reactions and edits on a thread's main message not appearing.

- Fixed the reaction list appearing blank when the server does not provide users' real names. The list now displays their usernames instead.

- Fixed thread names not rendering when multiple messages in a room referenced the same thread simultaneously.

- Fixed rooms that stopped updating after a failed sync.

- Fixed the app crashing on the Connect to server screen when no server had been configured.

- Fixed the admin panel falling back to the workspace login screen for authenticated users in the app.

- Fixed rooms showing an error screen instead of stored messages when the initial load fails, such as when the device is offline.

- Fixed custom emojis appearing as text codes instead of images in the reaction bar and the Frequently Used section of the emoji picker when they share a name with a built-in emoji.

- Fixed channel, user, and emoji autocomplete not opening when typing `#`, `@`, or `:` after a slash command in the message composer.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.76.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.76.0) {#release-4760}

**Release Date**: August 31, 2026

### New feature {#new-feature}

- Added tabular numbers across the app. Numbers now use a consistent width in messages, the composer, and timestamps, keeping numeric values aligned as they change.

### Bug fixes {#bug-fixes34}

- Fixed mentions, emojis, and other inline elements in formatted text**.** Mentions and channels inside bold, italic, and strikethrough text are now interactive, and headings correctly render inline elements such as bold, italic, strikethrough, code, emojis, mentions, channels, and links.

- Fixed ISO-format timestamps rendering as plain text in the Markdown component.

- Fixed deep links to channels and groups using room IDs. Deep links now open the room when the path contains either its name or ID.

- Resolved the photo crop screen being hidden by the navigation bar on iOS 26.

- Fixed UIKit block messages from apps rendering with a smaller font size than regular messages.

- Fixed room item swipe actions not working after scrolling on iOS.

- Fixed invisible and unresponsive Accept and Decline buttons in Android video conference notifications.

- Resolved an issue where older thread replies could not be quoted.

- Removed the red background appearing below the last workspace row in the workspace list.

- Resolved a layout issue that caused the device navigation bar to overlap the bottom of the admin panel.

- Fixed the E2E encryption toggle showing an incorrect state after a canceled or failed update. The toggle now reverts to its previous state when the change is canceled or cannot be saved.

- Fixed an issue where thread names could fail to load when messages were being synced.

- Fixed Google OAuth login skipping the account chooser. The chooser now appears on every login, allowing users to select a different Google account.

- Fixed UIKit buttons not responding to taps on some Android devices.

- Fixed messages deleted from another device or client remaining visible in the room.

- Fixed messages getting stuck in the sending state when other message updates occur at the same time.

- Fixed encrypted messages remaining encrypted when other message updates occur during decryption.

- Fixed an issue where downloaded attachments did not appear in messages until they were tapped again, particularly when other message updates occurred while the download was in progress.

- Fixed an issue where deleting a failed message in a thread could leave the message visible and the thread count unchanged.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.75.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.75.0) {#release-4750}

**Release Date**: August 3, 2026

### Bug fixes {#bug-fixes36}

- Fixed inconsistent list separators in message actions that could appear uneven or disappear between rows.

- Fixed hardware keyboard navigation on the rooms list so keyboard focus remains on the list when returning from a room, preventing unintended navigation.

- Fixed the ignore and block user actions in direct messages so they no longer fail intermittently when opening a user profile from a conversation.

- Fixed an issue where room updates could stop syncing after reconnecting, causing new messages, edits, and reactions to stop appearing until the cache was cleared.

- Fixed an issue where concurrent updates to the same message could be dropped, causing edits or thread updates to fail to appear.

- Fixed an issue where failed or interrupted file uploads could incorrectly remain marked as in progress, preventing the same file from being uploaded again.

- Restored the Away status option in the default status picker .

- Fixed an issue that could cause unexpected phone vibrations when no action sheet was open.

- Fixed an issue where the “Vibrate from new messages” setting could be ignored after reconnecting.

- Fixed an issue where accepting a VoIP call from the lock screen after the app had been in the background could fail or disconnect shortly after connecting.

- Fixed an issue where messages could fail to sync after reconnecting, causing messages received while offline to be missing when reopening a room.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.74.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.74.0) {#release-4740}

**Release Date**: July 1, 2026

### New feature {#bug-fixes37}

- Hid the OAuth login buttons and added a new **Login on web** button.

- Added support for temporary custom status messages, allowing users to set a status that automatically clears after a selected duration or a specific date and time. Expiring statuses now display their expiry time in the room header.

- Added support for passkey (WebAuthn) authentication in browser-based login providers by opening authentication flows in the device's system browser session.

### Bug fixes {#bug-fixes35}

- Improved Jump to Message performance and reliability to ensure target messages are correctly loaded and centered, even in large conversation histories and deep-link scenarios.

- Resolved an intermittent Android crash that could occur during screen transitions, particularly when navigating away from screens with pull-to-refresh.

- Fixed media auto-download settings to correctly display available options.

- Fixed forwarded messages to correctly display file attachments.

- Resolved an issue where audio message playback duration was not updated correctly in real-time.

- Updated external avatar provider requests to route through the workspace server, improving privacy and enabling server-side caching.

- Fixed case-sensitive channel and conversation search in the share extension for non-Latin characters, including Cyrillic.

- Fixed a crash affecting emoji pickers, reactions, and composer search when frequently used custom emojis contained non-ASCII characters.

- Improved message composer performance by loading emoji search features on demand.

- Improved mobile app responsiveness when opening conversations from the chat list.

- Fixed an issue where updated avatars were not reflected immediately in the profile and sidebar views.

- Resolved an issue where open conversations could stop receiving live updates after the app reconnected.

- Fixed an issue that could prevent Android builds from launching.

- Improved rooms performance by fixing upload error handling, reducing Omnichannel room action loading time, and optimizing encrypted room components.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.73.1](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.73.1) {#release-4731}

**Release Date**: June 9, 2026

### Bug fixes {#bug-fixes33}

- Resolved an issue where channels display very few messages when recent history contained mostly hidden system messages.

- Fixed an issue where deeplink authentication fails when opening a workspace that was already connected in the mobile app.

- Resolved an issue where room updates and new messages stopped syncing in real time after the app reconnected network interruption or extended time in the background.

- Fixed incorrect network status during deeplink login caused by duplicate WebSocket connections.

- Improved room performance by reducing markdown parsing and header call button render overhead.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.73.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.73.0) {#release-4730}

**Release Date**: June 1, 2026

### What’s new {#whats-new20}

- Introduced alt text support for image attachments, alongside several accessibility enhancements to screen reader and keyboard navigation when opening chat rooms or closing menus.

### Bug fixes {#bug-fixes32}

- Resolved an issue where thread replies sent to channels appeared empty if they contained attachments but no text body. The preview now displays the attachment's file name, caption, or description.

- Fixed an issue where changing the Enable Mobile Ringing setting in Preferences unintentionally reset the Convert ASCII to Emoji setting.

- Fixed an issue where messages could remain stuck in the sending state when end-to-end encryption was disabled at the workspace level but still enabled on a room subscription.

- Resolved an issue in the emoji picker that prevented users on devices with smaller screen heights from scrolling to the bottom or tapping the last row of emojis.

- Fixed an issue on smaller devices without a home indicator where the bottom of certain pop-up menus was cut off.

- Fixed an issue on Android where avatars in push notifications failed to load for workspaces behind certain firewalls.

- Resolved an issue where logging in on a fresh install or over a slow network connection could fail on the first attempt, leaving users stranded on the login screen.

- Fixed an issue where the app could crash on Android devices that do not support telecom features during startup.

- Resolved an issue where hanging up a voice call while your network connection was unstable could cause the call to remain stuck active on the server.

- Fixed an issue where logging in via SAML SSO could fail.

- Fixed an issue on Android where outgoing VoIP calls could lose microphone audio when the app was sent to the background.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.72.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.72.0) {#release-4720}

**Release Date**: May 11, 2026

### What’s new {#whats-new19}

- Introduced Rocket.Chat Voice in the mobile app. Users can now make and receive voice calls directly from the app.

- Added physical keyboard navigation support for interacting with the app using an external keyboard. Users can now navigate between interface elements using keyboard input, aligning the mobile experience more closely with desktop accessibility standards.

- Added keyboard long press support for messages, allowing users with physical keyboards to trigger the message action menu.

- Enhanced the accessibility experience for room swipe actions, ensuring that screen readers and other accessibility tools can interact with swipe actions more reliably.

### Bug fixes {#bug-fixes31}

- Fixed an issue where long usernames caused the message timestamp and action icons to be pushed out of view. The message row layout now accommodates longer usernames without affecting the visibility of other elements.

- Fixed an alignment issue on iOS 26 where icons inside header buttons were not centered. Icons now display correctly in all header button contexts on iOS 26.

- Fixed an issue on Android where icons were not rendering on older OS versions. Icons now display correctly across all supported Android versions.

- Fixed an issue where the Hide System Messages toggle was not working on mobile. Additionally, resolved a related loading issue that occurred when connecting to older server versions.

- Fixed an issue where user presence status was not updating correctly after the app resumed from the background. Presence indicators now reflect the correct state when the app is reopened.

- Fixed an issue where image previews were not displayed in the share view. Images shared to the app now display their preview correctly before sending.

- Fixed an issue where notification preference options were not displayed in the notification settings screen.

- Fixed an issue where authentication via deep link caused the app to lose room navigation context. Users navigating to a room through a deep link are now correctly directed to the intended room.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.71.1](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.71.1) {#release-4711}

**Release Date**: April 6, 2026

### Bug fixes {#bug-fixes}

- Fixed a regression introduced in 4.71.0 where the image picker did not respond on iOS.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.71.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.71.0) {#release-4710}

**Release Date**: March 31, 2026

### Bug fixes {#bug-fixes1}

- Addressed an issue where E2EE files containing non-ASCII characters failed to open. This fix ensures safer file handling and successful decrypts.

- Fixed an issue with the Android app where blank notifications were displayed for new messages when the app was being used.

- Resolved an issue where users could not interact with older messages.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.70.1](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.70.1) {#release-4701}

**Release Date**: March 9, 2026

### Bug fixes {#bug-fixes2}

- Fixed a regression introduced in 4.70.0 where users couldn’t interact with older messages.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.70.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.70.0) {#release-4700}

**Release Date**: March 2, 2026

### Bug fixes {#bug-fixes3}

- Fixed an issue where messages containing complex KaTeX structures failed to display on mobile. Now KaTex blocks are displayed correctly with proper formatting.

- Addressed an issue where replying to messages with file attachments did not display the attachments in the reply. Nested attachments are now displayed correctly.

- Removed the deprecated `getAvatarSuggestion` method. Replaced by the `/users.getAvatarSuggestion` endpoint.

- Resolved a UI issue on the federation invitation screen where the long username text would overflow.

- Fixed an issue with the search functionality where the room members list failed to return results for users who haven’t been loaded into the local state. Now the room member search uses the server data instead of local data and searched users are returned correctly.

- Fixed an issue where changing room descriptions caused reactions to be disabled. Now room descriptions can be updated without unexpected changes to other settings.

- Fixed an accessibility issue in the Android app so that the screen reader follows the visual order.

- Addressed app state handling for background and foreground events, updated presence handling so authentication and connection logic also run in the background.

- Resolved an issue where messages with collapsible attachment blocks were duplicated. Now collapsed attachments are displayed correctly.

- Fixed an issue with handling SVG files. This update ensures consistent and stable behavior by preventing crashes on iOS and enabling proper SVG rendering on Android.

- Fixed an issue where modals failed to accept user input.

- Resolved an issue where PDF files were not downloaded correctly. Now PDF files are downloaded and previewed as expected.

- Fixed an issue with the Android app where older notifications were displayed with new ones. Now notification processing is enhanced to properly clear previous messages, improving notification stack management, and preventing duplicate or stale notifications from persisting.

- Resolved an issue with the Android app where the image edit action buttons overlapped with the system bar. Now all image action buttons are accessible.

- Fixed mixed language translation issue in Indian locale files by correcting incorrect translations in Tamil `ta-IN.json`) and Telugu `te-IN.json`). ![](/img/d360/Community%20contributed%281%29.svg)

- Addressed a UI issue in tablets where the 2FA modal was not aligned correctly. Now the modal remains properly centered on tablets while preserving existing behavior on phones. ![](/img/d360/Community%20contributed%281%29.svg)

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.69.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.69.0) {#release-4690}

**Release Date**: February 4, 2026

### What’s new {#whats-new}

- Added enhancements for avatars displayed on push notifications, including call notifications.

- Timestamps are now rendered in the mobile app. Previously, the timestamp was missing on mobile, resulting in a blank message. This update ensures users see the timestamp message correctly on both web and mobile.

### Bug fixes {#bug-fixes4}

- Fixed an issue with the default browser setting where the app did not follow the selected option. Links now open correctly based on the selected default browser option.

- Fixed an issue with the “Show more” UI component that caused the app to crash.

- Addressed a UI issue with the review button on the voice recording screen due to inconsistent color styling.

- Addressed an issue with rooms failing to load older messages. Older messages now load correctly with consistent pagination.

- Addressed an issue with typing events, which did not include the thread ID in the user activity, causing the typing indicator to appear in the parent room instead of the thread on web clients. By passing the tmid, the typing status is now correctly scoped to the active thread, ensuring the indicator is displayed in the thread view.

- Fixed several inconsistencies in push notification display for discussions and threads on both Android and iOS, ensuring that the human-readable room name in the notification payload is displayed correctly as the title, rather than falling back to technical room IDs or sender names.

- Resolved an issue with the missing ellipsis on thread previews.

- Fixed an issue with the Android app where users were not able to send attachments in E2EE rooms.

- Fixed an issue where the Android app was being killed when handling E2EE push notifications, and enhanced the notification processing pipeline to handle both regular and E2E notifications more reliably, with better error handling and logging.

- Resolved an issue with the iOS app crashing when using avatars encoded in Base64.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.68.2](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.68.2) {#release-4682}

**Release Date**: January 9, 2026

### What’s new {#whats-new1}

- Added a function to render timestamp messages in the mobile app, aligning it with the web version. Previously, the timestamp was missing on mobile, causing it to render a blank message. This update ensures that users can view timestamp messages correctly across both web and mobile.

### Bug fixes {#bug-fixes5}

- Fixed notification issues with Android, where the app was being killed when handling E2EE push notifications. Now notifications are more responsive and reliable with better error handling and logging.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.68.1](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.68.1) {#release-4681}

**Release Date**: January 7, 2026

### Bug fixes {#bug-fixes6}

- Fixed a UI issue with the preview of thread messages. Now, longer thread messages are displayed correctly with ellipses.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.68.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.68.0) {#release-4680}

**Release Date**: January 5, 2026

### What’s new {#whats-new2}

- Introduced ABAC (Attribute-Based Access Control) support in the app. It adds UI components and functionality to display ABAC-managed room information, including room attributes, visual indicators, and appropriate restrictions for ABAC-managed rooms.

- Added federation license validation. It adds support for displaying appropriate system messages when federation features are disabled or unavailable.

- Read receipts are now automatically disabled in federated rooms when the read receipts feature is enabled in the workspace.

- Introduced support for handling room invitations in federated rooms, including displaying invitation details to users and allowing them to accept or reject invites.

- Room mentions (`@all` and `@here`) can now be used only by those users who have the necessary permissions.

- Added enhancements to accessibility and UI, including announcing the directory search result count when the user stops typing, adding radio buttons to select options from lists, and streamlining user-selection flows for discussions and channels.

- Migrated storage implementation from [react-native-mmkv-storage](https://github.com/ammarahm-ed/react-native-mmkv-storage) to [react-native-mmkv](https://github.com/mrousavy/react-native-mmkv) to improve stability and performance.

### Bug fixes {#bug-fixes7}

- Fixed an issue where attachments in E2EE rooms were locked after user interactions.

- Addressed a UI issue where emojis were not aligned with the text. Emojis are now appropriately aligned with text messages.

- Fixed a UI issue where the custom status text in the sidebar would overflow or wrap into multiple lines, causing layout misalignment. Now status messages are truncated with ellipses (...) if they exceed a single line, maintaining a clean and consistent sidebar layout across all devices and themes.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.67.1](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.67.1) {#release-4671}

**Release Date**: December 2, 2025

### Bug fixes {#bug-fixes8}

- Fixed an intermittent issue with E2EE rooms where quoting messages with media files caused the chat to be empty.

- Fixed bugs with the Android app’s push notifications, where the notifications displayed placeholder text instead of the message content. Added comprehensive production-safe diagnostic logging for improved troubleshooting.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.67.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.67.0) {#release-4670}

**Release Date**: November 27, 2025

### What’s new {#whats-new3}

- Introduced key improvements to the E2EE security feature by using stronger parameters and algorithms, providing richer encrypted-content handling across messages, uploads, notifications, pinned attachments, and improved passphrase management and password recovery flows. Additionally, maintains backward compatibility and introduces facilities for easier upgrades in the future.

- Added accessibility enhancements to the iOS app, improving labeling and navigation, which enables screen readers to read translated messages with the right accent.

- Improvements to the UI layout for the list of workspaces and workspace history. You can now swipe on a workspace name to delete it, history items now show icons, and the selection UI has been improved.

- Added support to search and mention teams in rooms using the `@` symbol.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.66.1](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.66.1) {#release-4661}

**Release Date**: November 7, 2025

### Bug fixes {#bug-fixes9}

- Fixed an issue with loading image previews of large PDF files. Now previews in messages load reliably.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.66.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.66.0) {#release-4660}

**Release Date**: November 5, 2025

### What’s new {#whats-new4}

- Added the SSO authentication URL to the login page instead of a generic SSO label, making it easier to verify the authenticity of the login page.

- Improved accessibility labels for camera/mic and call actions, and spoken announcements for incoming calls and in‑app notifications.

### Bug fixes {#bug-fixes10}

- Fixed an issue where sending Katex messages caused runtime errors.

- Addressed an issue with the Android app where an empty space was sometimes displayed in the app.

- Resolved an issue where files were rendered as URLs.

- Improved loading of thread chat history. Backfilled messages now load in batches with limits and termination when enough main messages are collected, reducing gaps in large rooms.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.65.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.65.0) {#release-4650}

**Release Date**: October 9, 2025

### What’s new {#whats-new5}

- Added a new option to display alerts as toasts or dialogs. Toasts are dismissed automatically, and dialogs require manual dismissal.

- Reordered placement of buttons on user profile page to improve user experience.

### Bug fixes {#bug-fixes11}

- Fixed issue with iOS app handling certificates during login.

- Addressed an issue with the iOS app where swiping back from rooms created unwanted UI padding.

- Fixed edge case issues on Android with push notifications.

- Fixed an issue where channel input was disabled once a channel was selected.

- Addressed an issue with the UI in the app’s **Directory** section.

- Resolved an issue with the **Save changes** button being disabled when editing a room.

- Addressed an issue with the **Reset** button not being clearly visible when editing a room.

- Fixed an issue where media failed to download in some cases.

- Fixed an issue with the Android app where the text input was displayed behind the keyboard when focusing on 'Search User' in the Create Discussion screen.

- Addressed an issue with the toast messages displayed when starring and un-starring a message.

- Resolved an issue where profile changes weren’t immediately displayed.

- Fixed an issue where the error message was displayed only once if the user entered a wrong E2EE password.

- Fixed an issue with quoted messages where messages with images were not displayed correctly.

- Improved the font size for message actions menu items.

- Fixed a regression issue where collapsible quote messages were not rendering.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.64.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.64.0) {#release-4640}

**Release Date**: September 15, 2025

### What’s new {#whats-new6}

- Added the certificate auto-complete feature to iOS apps when logging back into the workspace. Now, there’s no need to manually re-enter the certificate when logging in, as the certificate credentials are saved and automatically filled in for the workspace.

- Quoted messages are now displayed above the replies, conforming to industry standards and improving clarity.

- Enable React Native’s New Architecture for the app.

- Added accessibility improvements when displaying inline errors for the following cases:

  - Incorrect information is entered when updating the user profile.

  - An incorrect password is entered while deleting a user account.

  - An incorrect password is entered while changing the password, and when the entered password doesn’t match the password policy..

  - An incorrect or no name is entered when creating and editing a room.

  - When the characters entered for user status exceeds the limit of 120 characters.

  - Incorrect E2EE key and 2FA values are entered.

  - Incorrect information is entered on account registration.

### Bug fixes {#bug-fixes12}

- Fixed an issue when joining Jitsi meeting rooms from custom Jitsi servers with a non-standard HTTPS port.

- Fixed an issue with E2EE where the copy button was not displayed when saving the E2E key.

- Fixed an issue with read receipts.

- Addressed an issue with loading message history when the internet connection is poor.

- Resolved an issue with push notifications in Android.

- Fixed an issue with resetting the E2E key when 2FA is enabled.

- Fixed issues with larger font and spaces in rooms.

- Resolved an issue with edited E2EE messages not being displayed correctly.

- Fixed an issue with emojis not being rendered as avatars.

- Addressed keyboard issues with the toolbar on iOS and text input on Android when sending emojis.

- Fixed an intermittent issue that occurred when editing messages.

- Improved the display of link previews in rooms.

- Addressed an issue with slash commands that caused the autocomplete menu to be displayed even after sending the command.

- Resolved an issue when quoting or linking to messages and channels containing non-ASCII characters.

- Resolved a screen reader accessibility issue with the order of input password and show/hide password.

- Fixed an issue on Android that occurred when switching workspaces.

- Resolved an issue on Android when entering password that caused the input field to be hidden behind the keyboard.

- Fixed issues on Android with the notification system, ensuring robust notification handling across different device states and Android versions.

- Addressed build and version issues with iOS.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.63.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.63.0) {#release-4630}

**Release Date**: July 30, 2025

### What’s new {#whats-new7}

- Added accessibility for large text—adjusted visual components to display the complete text instead of shortening it.

- Added a new setting called **Autoplay GIFs** in the **Accessibility and Appearance** settings. If this setting is enabled, GIFs will be played automatically without user interaction. When this setting is disabled, user interaction will be required to play and pause GIFs.

- Added new error display content when an incorrect E2EE key is entered.

- Added new error display content when an incorrect workspace URL is entered while adding a workspace.

- Added a new error display when a description is not provided while reporting a user in rooms.

- Enabled edge-to-edge display on Android.

### Bug fixes {#bug-fixes13}

- Fixed an issue that caused the login button to not be rendered.

- Addressed the toggle button behavior when editing a channel to make it public or private.

- Fixed the padding elements for the screen when creating a new discussion.

- Fixed keyboard issues on iOS.

- Addressed an issue where spaces in comma-separated lists caused the allowed file upload types to not work on iOS.

- Addressed the issue where the **Avatar** toggle button in the **Display** settings was not visible due to the color.

- Resolved an issue where entering an asterisk (\*) in a channel’s member list search bar caused the app to crash.

- Improved performance by avoiding unnecessary avatar re-renders.

- Addressed some navigation issues that were caused after upgrading to React Navigation 7.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.62.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.62.0) {#release-4620}

**Release Date**: June 30, 2025

### What’s new {#whats-new8}

- Added an inline error to be displayed when the profile avatar URL is incorrect.

- Improved screen reader accessibility, focusing on the message composer when you enter `@`, `/`, `#`, and `:` symbols.

- Added screen reader accessibility labels for app icons and form text input fields.

- Enhanced the security protocol to open links from other protocols apart from `https://`, such as `twitter://`, `tg://`, and `twitter://`.

- Added internationalization for Norwegian (`no`) and Norwegian Nynorsk (`nn`) languages.

- Upgraded React Native version to `0.79.4`.

- Upgraded Storybook version to `9.0.9`.

### Bug fixes {#bug-fixes14}

- Fixed the issue where the search title box was cut off in display for smaller font sizes.

- Fixed error when removing non-existent keys from MMKV storage.

- Fixed date picker modal component to display the correctly formatted date value.

- Addressed error when the subscription record was not found in the message reading functionality.

- Resolved an issue where deactivated users were displayed in the room members list.

- Fixed navigation menu at the bottom of the screen in landscape mode.

- Resolved regressions involving Markdown lists without style, inline error in room edit view, and accessibility error in announcing labels.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.61.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.61.0) {#release-4610}

**Release Date**: June 9, 2025

### What’s new {#whats-new9}

- Added auto-complete support for account registration, passwords, and E2EE keys depending on your OS settings.

- Improved iOS search experience by removing auto-complete, auto-correct, and auto-capitalization from Spotlight and message composer.

- Upgraded React Native version to `0.77.2`.

### Bug fixes {#bug-fixes15}

- Fixed the issue where E2EE messages were marked as read when the room was not decrypted. Now, the messages are marked as read only when the user decrypts the room to view the messages.

- Corrected an issue with federated rooms where the room names were displayed incorrectly.

- Fixed Markdown formatting in messages to correctly display bold, italic, and other supported formats.

- Addressed localization issues in Finnish and German translations.

- Resolved accessibility issues involving close buttons, and header sizes for large text sizes.

- Improved video recording function for Android.

- Fixed a regression where the bottom menu was not properly accessible in iOS.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.60.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.60.0) {#release-4600}

**Release Date**: May 5, 2025

### What’s new {#whats-new10}

- Added a new Convert ASCII to Emoji setting to enable or disable automatic emoji conversion.

- Improved thread button UI with distinct styles for read and unread threads across different themes.

- Improved accessibility with updated labels for avatars, messages, and rooms, along with clearer read receipt icons. Added a server history button to the login screen for adding workspaces.

### Bug fixes {#bug-fixes16}

- Resolved issues with reactions not rendering properly in rooms.

- Addressed an issue where users were repeatedly prompted to re-enter their E2EE password after switching between workspaces.

- Fixed the Choose from Library option to support video selection when adding media in chat.

- Corrected an issue where the mobile app would join a direct call automatically without user interaction after the call was accepted on the desktop app or browser.

- Resolved regressions involving low upload quality, bold styling on the Apply Certificate button, and layout issues on the Enter E2EE Password screen for Android and iOS.

- Fixed an issue where link previews were fetched even when API_Embed was disabled. Now, URLs are only fetched when the setting is enabled.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.59.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.59.0) {#release-4590}

**Release Date**: April 2, 2025

### What’s new {#whats-new11}

- Improved accessibility across multiple screens, including dynamic text sizing, enhanced focus management on iOS, and updates to the Register, Mentions Preferences, and Profile views.

- OAuth signup process now automatically fills in the name field when available.

- Added support for base64 image previews.

- Introduced a visual indicator for filtered threads to improve clarity.

- Enhanced security for passcode setup by requiring the existing PIN before setting a new one.

- Migrated to `expo-image-picker` for improved image selection and consistency.

### Bug fixes {#bug-fixes17}

- Resolved issues affecting message updates and push notification loading behavior.

- Corrected multiple UI inconsistencies, such as image preview spacing, emoji sizing, attachment layout, and reaction animations on iOS.

- Addressed issues with pinned messages displaying edit history and filtered thread indicators not appearing on screen mount.

- Fixed regressions involving image URL rendering and opacity animation behavior.

- Improved encryption handling for message decryption and refined native theme color settings on Android.

- Optimized URL handling in the iOS share extension.

- Various additional improvements to stability, UI consistency, and code maintenance.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.58.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.58.0) {#release-4580}

**Release Date**: March 6 28, 2025

### What’s new {#whats-new12}

- Migrated to `expo-image` for improved image performance and reliability.

- Accessibility enhancements: Improved contrast for busy statuses, mentions, and links. Screen readers now recognize External links properly, and menu titles are marked as headings for better navigation.

### Bug fixes {#bug-fixes18}

- Resolved OAuth URL separator issue to prevent authentication errors.

- Corrected profile form change detection logic for better accuracy.

- Fixed crashes related to undefined objects and markdown errors.

- Restored iOS Share Extension functionality for sharing screenshots.

- Fixed infinite loading issue on login after canceling TOTP authentication.

### Maintenance updates {#maintenance-updates}

- **Android:** Disabled v1 signing for improved security and compliance.

- **Dependencies:** Removed unused `ts-node` package.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.57.2](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.57.2) {#release-4572}

**Release Date**: February 18, 2025

### **Bug fixes** {#bug-fixes19}

- Resolved regression causing auto-translate to malfunction.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.57.1](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.57.1) {#release-4571}

**Release Date**: February 8, 2025

### **Bug fixes** {#bug-fixes20}

- Resolved an issue where some attachments could not be opened when using an SSL Client Certificate. This fix ensures that all supported attachments now open correctly in secure environments.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.57.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.57.0) {#release-4570}

**Release Date**: January 24, 2025

### **Bug fixes** {#bug-fixes21}

- Resolved an issue where the navigation bar color was not displaying correctly.

- Fixed an issue where the autocomplete menu remained open after pressing the send button.

- Fixed issues with closing and visibility in hidden thread channels.

- Resolved failing discussion-related tests.

### **Improvements** {#improvements}

- improved accessibility for the following multiple components.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.56.1](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.56.1) {#release-4561}

**Release Date**: January 8, 2025

### **Bug fixes** {#bug-fixes22}

- Fixed an issue that caused the Apple Watch app to malfunction when using an SSL Client Certificate in certain scenarios.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.56.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.56.0) {#release-4560}

**Release Date**: December 23, 2024

### **What’s new** {#whats-new13}

- Introduced asynchronous end-to-end encryption (E2EE) key exchange to improve security and reduce delays.

- Support for the `API_Embed` settings was added to enhance customization options.

### **Improvements** {#improvements1}

- Improved the process for resending two-factor authentication emails, with a toast notification confirming the email was sent.

- A legal button was added to the settings view to ensure compliance.

- Enhanced accessibility in the ReportUserView for better usability.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.55.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.55.0) {#release-4550}

**Release Date**: December 02, 2024

### **Improvements** {#improvements2}

- Enhanced image previews for URLs, ensuring consistent display of images.

- Adjusted toast notification text contrast to better align with themes for improved readability.

- Introduced pagination support for message synchronization, optimizing performance.

- Upgraded WatermelonDB to version 0.27.1 for improved database stability and performance.

- Added a new stars icon for a consistent and modern design.

- Updated the members list to display usernames when a member name is missing.

### **Bug fixes** {#bug-fixes23}

- Fixed the positioning of the keyboard emoji selector to ensure proper functionality.

- Corrected an issue requiring an extra tap to connect to a workspace.

- Prevented editing of direct message names on mobile where it was not intended.

- Resolved an issue where logging in returned a 401 error and failed to fetch old messages.

- Modified logout behavior to only occur when receiving a 401 error.

- Restored the delete channel permission for team channels.

- Fixed an issue where the “Apply your certificate” option was not visible when adding a new workspace.

- Corrected the usage of database batch operations to address a regression.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.54.1](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.54.1) {#release-4541}

**Release Date**: November 11, 2024

### **Bug fixes** {#bug-fixes24}

- Resolved an issue that prevented some Android users from logging in due to encryption keychain errors, making access smoother and more reliable.

- Added extra checks to ensure all settings load as expected, even when opening the app from a push notification.

- Enforced stricter server version requirements, allowing connections only with supported servers for enhanced compatibility.

- Fixed a crash occurring in the Directory on tablets, enabling stable navigation across devices.

- Corrected an issue where some emails appeared as “undefined” in rooms, ensuring an accurate display of all user information.

- Updated the attachment screen to remove the light status bar, providing a consistent look and feel across screens.

- Improved background process handling to minimize unexpected errors and improve app stability.

- Removed video thumbnails in the app’s display for better overall performance in video content areas.

- Updated Directory parameters and refreshed the LiveChat API endpoints to keep everything running smoothly behind the scenes.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.54.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.54.0) {#release-4540}

**Release Date**: November 7, 2024

### **What's New** {#whats-new14}

- Message composer now indicates read-only mode in air-gapped environments.

- Video messages now feature custom thumbnails, enhancing visual appeal.

- New permissions for teams give admins finer control over access and roles.

- Switched to a new navigation stack for faster, smoother in-app transitions.

- Moved the edit action to the top of message options for quicker access.

- Added support for the "livechat/room.saveInfo" endpoint, expanding LiveChat capabilities.

- Implemented KeyID generation logic to improve user authentication security.

- Enhanced link readability for better clarity across the app.

- Made workspace selection more intuitive and user-friendly.

- Updated query parameters for select routes, keeping navigation efficient.

### **Bug fixes** {#bug-fixes25}

- Fixed custom emoji alignment to match the new line heights.

- Draft messages now save and update correctly, preventing content loss.

- Corrected a translation error in German for preview mode messaging.

- Resolved an issue where the pinned menu displayed a blank screen in certain rooms.

- Large emojis now display fully without being cut off, ensuring they appear as intended.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.53.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.53.0) {#release-4530}

**Release Date**: October 7, 2024

### **Bug fixes** {#bug-fixes26}

- Resolved a scrolling issue when trying to view older posts, making it easier to browse long conversations.

- Made file format attachments less restrictive, ensuring smoother uploads and downloads.

- Fixed an issue with Google OAuth, restoring seamless login for Google users.

- Action sheets now close properly after editing a message, improving workflow consistency.

- Adjusted letter-spacing to fix a line break issue with the Inter Regular font for cleaner text formatting.

- Introduced a new `buttonFontPrimary` color in the light theme for better button visibility.

- Fixed the unread message separator, ensuring it appears correctly in chats.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.52.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.52.0) {#release-4520}

**Release Date**: September 26, 2024

### **What's New** {#whats-new15}

- Introduced the ability to mention users within E2EE messages.

- Added a dedicated Help page for improved user support.

- Enhanced color and contrast for better accessibility.

### **Bug fixes** {#bug-fixes27}

- Resolved memory issues related to the share extension on iOS.

- Fixed an issue where message details were not shown in push notifications in certain cases.

- Fixed flickering issues in the last message preview.

- Addressed the problem of the image viewer losing quality.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.51.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.51.0) {#release-4510}

**Release Date**: September 9, 2024

### **What's New** {#whats-new16}

- Improved markdown readability with better line height for cleaner formatting.

- Introduced a setting to enable file encryption, adding an extra layer of security for your files.

- Collapsible quotes now display additional text, giving more context at a glance.

- Enhanced accessibility with new labels and improved color usage in menus for better navigation.

### **Bug fixes** {#bug-fixes28}

- Image previews now display correctly without size distortions.

- Resolved an issue where draft content was being retained incorrectly in some cases.

- Increased security for randomly generated E2EE passwords.

- Small images in link previews will no longer appear enlarged.

- Fixed media auto-download issues to ensure smoother functionality.

- Corrected encryption behavior in rooms where the E2E_Enabled setting was disabled.

- The action sheet will no longer close unexpectedly when focusing on an input field.

- Changing E2EE passwords is now more reliable and straightforward.

- Restored backward compatibility for the E2E file encryption setting.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.50.1](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.50.1) {#release-4501}

**Release Date**: July 11, 2024

### **Bug fixes** {#bug-fixes29}

- No more sending empty messages by accident.

- E2EE PDFs now open without a hitch.

- Fixed message composer placeholder breaking lines, keeping your text tidy.

- Updated the minimum iOS supported version in the README for clarity.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.50.0](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.50.0) {#release-4500}

**Release Date**: July 11, 2024

### What’s new {#whats-new17}

- File encryption support keeps your files super secure.

- Unencrypted messages? Not in E2EE rooms!

- Messages are now automatically marked as read when you close a room, so you won’t fetch already-seen messages.

- Need a password change? Users can now request it.

- A new sleek 'slide' drawer gives you a better UI experience.

- Upgraded to bluesky-social/react-native-bottom-sheet for top-notch performance.

### **Bug fixes** {#bug-fixes30}

- PDFs now open without a hitch on Android 11+.

- Russian localization strings for user role updates are spot on.

- The save button stays disabled until the status value actually changes.

- Server time now properly synced.

- Added a function to keep your subscription's last open date up to date.

- Message labels on SelectListView now display correctly.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).

------------------------------------------------------------------------

## [Release 4.49.2](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases/tag/4.49.2) {#release-4492}

**Release Date**: June 13, 2024

### What’s new {#whats-new18}

- **Fixes:**

  - You can now open PDFs on Android 11+ without any hassle.

  - The `updateLastOpen` function is back to keep your subscription dates accurate.

- **Improvements:**

  - Circular dependency in sharedStyles import? Resolved!

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.ReactNative/releases).
