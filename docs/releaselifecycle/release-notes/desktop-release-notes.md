---
title: "Desktop"
description: "Learn about Rocket Chat desktop release notes. Ensure secure updates and improved collaboration performance."
slug: /docs/desktop-release-notes
sidebar_position: 2
custom_edit_url: null
---

# Desktop
## [Release 4.20.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.20.0) {#release-4200}

**Release Date**: December 14, 2026

### What's new {#whats-new29}

- Restored the Transparent window effect setting on macOS, so app windows are transparent only when it's turned on. Changing the setting now asks you to restart the app. ([\#3528](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3528)) (Community Contributed)

- Added the reason a workspace failed to load to the Server Failed to Load screen, with buttons to copy or show the error details for a support ticket. ([\#3645](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3645))

- Added automatic update checks every 24 hours while the app stays open, when Check for updates on start is turned on. An update check that gets no answer now stops after 45 seconds instead of showing Checking for updates… indefinitely. These changes don't apply to Mac App Store, Microsoft Store, Snap and Flatpak builds. ([\#3677](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3677))

- Updated the log viewer to show Verbose and Silly entries with the same badge color as Debug entries. ([\#3710](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3710))

### Bug fixes {#bug-fixes33}

- Fixed the app showing English instead of its Norwegian translation when the system language is Norwegian. Improved the translation of the unread message count in workspace tab tooltips in Polish, Russian, Ukrainian and other languages. Fixed the reply button of Windows notifications always showing Reply in English instead of the app language. ([\#3664](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3664), [\#3704](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3704))

- Fixed screen sharing not working in a video call after the video call window closed or crashed while the screen sharing picker was open. ([\#3675](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3675))

- Fixed the app not quitting when you closed all its windows after an update failed to install. On Windows and Linux, the app no longer closes without updating when the installer doesn't start. ([\#3678](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3678))

- Improved security on Windows by refusing update installers that aren't signed by Rocket.Chat Technologies Corp. ([\#3679](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3679))

- Fixed error reports still being sent after you turned off Report errors to Rocket.Chat, until the app restarted. Fixed the second of two downloads started at the same time replacing the first in Downloads. Improved security by keeping the main window on the app's own page and allowing camera and microphone access only to workspaces and the video call window. ([\#3682](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3682))

- Fixed the Select Certificate dialog showing stray text above the certificate list. ([\#3709](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3709))

- Fixed screen capture permission given to one workspace applying to every workspace. Fixed screen sharing working only on the second try after you clicked Allow. ([\#3726](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3726))

- Improved security by letting the PDF viewer open only web links. ([\#3730](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3730))

- Improved security by sending the user name and password saved in a workspace address only to that exact address, including its scheme and port. ([\#3731](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3731))

- Updated Electron to 43.9.2, which includes upstream security fixes for Chromium. ([\#3732](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3732))

- Fixed your status staying away instead of returning to online after the computer woke from sleep or you unlocked the screen, with auto away turned on. On Linux, this fix applies only to waking from sleep. ([\#3737](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3737))

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.19.4](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.19.4) {#release-4194}

**Release Date**: November 24, 2026

### What’s new {#whats-new30}

- Added a Right-click menu option under **View** to enable or disable the context menu in workspaces. The menu is enabled by default, and administrators can lock the setting through `overridden-settings.json`. ([\#3692](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3692))

- When closing a video call window as the sole host, you will now be prompted to transfer the host role before leaving. ([\#3691](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3691))

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.19.3](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.19.3) {#release-4193}

**Release Date**: November 12, 2026

### Bug fixes {#bug-fixes43}

- Fixed parts of the app showing English text when German is the system language, including the Settings window, the server information dialog, and some window titles. The German translation now includes every string in the app. The server information dialog now uses the app language for its labels, expiration message, and dates, and the Settings, Downloads, Log Viewer, and Document Viewer window titles are now translated. In English, the Settings window title is now **App settings - Rocket.Chat**. ([\#3663](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3663))

- Fixed click-to-call not cleaning copied phone numbers the same way everywhere. The global call shortcut and `tel:callto:` links now use the same rules: a `(0)` after the country code is removed (for example, `+49 (0)40 123456` dials `+4940123456`), extensions such as `ext. 23`, `x23`, or `;ext=` are no longer added to the number, invisible formatting marks are removed, and full-width digits are converted to standard digits. ([\#3662](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3662))

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.19.2](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.19.2) {#release-4192}

**Release Date**: November 9, 2026

### Bug fixes {#bug-fixes44}

- Fixed a regression introduced in 4.19.0 where desktop notifications and other desktop integrations didn't start on workspaces that load their web client scripts late, such as workspaces that use Cloudflare Rocket Loader. ([\#3650](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3650))

- Fixed the workspace crashing on the next login after you log out, on workspaces whose custom script prevents the page from unloading. The workspace now always reloads after its data is cleared, including after **Force reload**, **Clear Cache**, and a workspace version change. ([\#3651](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3651))

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.19.1](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.19.1) {#release-4191}

**Release Date**: November 5, 2026

### Bug fixes {#bug-fixes45}

- Fixed the supported-versions check ignoring certificates you trusted for a workspace. On workspaces with a self-signed or private-CA certificate, the check couldn't get current supported-versions data, so a supported workspace could be shown as running an unsupported version. ([\#3646](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3646))

- Fixed the supported-versions check failing behind a proxy set only through the `http_proxy` or `https_proxy` environment variables. The check now uses the same proxy settings as the workspace. ([\#3646](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3646))

- Fixed the app blocking a new Rocket.Chat release before the supported-versions data lists it. The next release after the newest listed version, such as 9.1 when the data ends at 9.0, is no longer blocked. Versions further ahead and versions with an expired exception stay blocked. ([\#3646](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3646))

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.19.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.19.0) {#release-4190}

**Release Date**: October 27, 2026

### What’s new {#bug-fixes41}

- Added support for custom status in the system tray on Rocket.Chat 8.10 and later. The tray now shows the presence status available in the workspace, including custom status and their expiration times, and allows you change your status directly from the tray. ([\#3604](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3604))

- Added support for the new 9.0 Rocket.Chat web client, including desktop integrations such as unread badges, workspace titles and icons, notifications, screen sharing, and Outlook calendar. ([\#3606](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3606), [\#3616](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3616))

### Bug fixes {#bug-fixes42}

- Fixed startup issues that could cause the workspace to crash or reload unexpectedly, including during SSO login. ([\#3608](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3608))

- Fixed the system tray showing a status change that was rejected by the server instead of the user's actual status. Fixed existing custom status text disappearing from the tray when changing presence on older Rocket.Chat servers. ([\#3612](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3612))

- Fixed the workspace favicon not updating when using the new Rocket.Chat web client. ([\#3610](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3610))

- Fixed the legacy desktop integration setup continuing to run after initialization was complete, reducing unnecessary background work. ([\#3613](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3613))

- Fixed the unread badge not respecting the Unread alert preference when using the new Rocket.Chat web client. ([\#3607](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3607))

- Fixed certificate security issues related to revoked certificates. Updated Electron to 43.8.1 to reject certificates issued by the compromised eMudhra intermediate CAs. Revoked certificates can no longer be manually trusted, including certificates that were previously trusted, while self-signed and private-CA certificates continue to show the trust dialog. ([\#3614](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3614))

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.18.5](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.18.5) {#release-4185}

**Release Date**: October 23, 2026

### Bug fixes {#bug-fixes40}

- Fixed the video call window loading the full Rocket.Chat app instead of closing after you leave a call. Room and mention links in the call chat now open in the main window instead of a new window. ([\#3581](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3581))

- Fixed the Join call button on incoming conference notifications not responding when clicked. The button now opens the conference call as expected. ([\#3582](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3582))

- Fixed presence status changes from the desktop tray or menu bar failing on servers that no longer support the legacy setUserStatus realtime API method. The app now uses the REST API when that method is unavailable. ([\#3583](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3583))

- Fixed the fullscreen button not working for embedded players, such as YouTube videos in messages. Embedded players can now enter fullscreen when viewed from a workspace. ([\#3585](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3585))

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.18.4](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.18.4) {#release-4184}

**Release Date**: October 22, 2026

### Bug fixes {#bug-fixes37}

- Improved certificate security following the compromise of eMudhra intermediate CA certificates. Updated Electron to 42.11.17 so certificates issued by the affected intermediates are rejected as revoked. Revoked certificates can no longer be manually trusted, including those previously trusted, while self-signed and private-CA certificates continue to show the trust dialog. ([\#3615](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3615))

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.18.3](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.18.3) {#release-4183}

**Release Date**: October 14, 2026

### Bug fixes {#bug-fixes39}

- Fixed compatibility with Rocket.Chat 8.10 workspaces that caused the desktop app to reload the workspace twice at startup and then disable integrations such as unread badges, workspace icons and titles, and presence updates. *Copy text* and *Copy link* now continue to work even if the app cannot finish loading its desktop integrations. Fixed workspace icons and titles not updating when the server favicon or site name changes on Rocket.Chat 7.11 and later. ([\#3578](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3578))

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.18.2](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.18.2) {#release-4182}

**Release Date**: October 11, 2026

### Bug fixes {#bug-fixes38}

- Fixed video calls always opening in the browser on Mac App Store builds. The *Video calls inside app* setting is now enabled by default and can be changed, allowing video calls to open in the app while Google Meet calls continue to open in the browser. ([\#3570](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3570))

- Fixed an issue where opening the same video call again while already connected caused the app to close the existing call window and rejoin the call in a new one, leaving the previous connection active. The existing call window is now reused instead. ([\#3569](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3569))

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.18.1](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.18.1) {#release-4181}

**Release Date**: October 9, 2026

### Bug fixes {#bug-fixes34}

- Fixed workspaces getting stuck on a blank screen when the app starts without a network connection. The app now shows the *Server Failed to Load* view when it detects the connection failure and automatically loads the workspace when the server becomes reachable again, without requiring a manual reload. ([\#3560](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3569))

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.18.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.18.0) {#release-4180}

**Release Date**: October 9, 2026

### What's new {#whats-new27}

- Added an audio indicator to workspace tabs to identify which workspace is playing sound. Click the icon to mute or unmute the workspace without switching to it, or select Mute workspace from the tab options menu. Enabled opening the workspace tab options menu from the keyboard with the context menu key or Shift+F10.([\#3491](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3491))

- Added an indicator to workspace tabs while a workspace uses your camera or microphone or shares your screen. The tab tooltip names the activity, such as Camera on, Microphone on or Sharing screen. ([\#3493](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3493))

- Added a browser-style search bar to find text on the current workspace page. ([\#3492](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3492))

- Added a **Reset window sizes and positions** button in the **Advanced** section of the settings window, and a **Reset Window Sizes and Positions** item in the **View** menu, to return every window to its default size and position. ([\#3488](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3488))

- Updated the settings window to open at a fixed size. You can no longer resize or maximize it. ([\#3504](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3504))

- Added an **Unread counter in tray icon** setting on Windows and Linux to show the unread message count on the tray icon instead of your presence status. On macOS, added **Unread indicator in menu bar extra** setting to show an unread indicator in the menu bar, and **Unread count in menu bar** setting to show or hide the number of unread mentions next to it. ([\#3522](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3522))

- Conference call links, such as scheduled meeting links and conference links posted in a room, to open in the video call window while the main window keeps showing the workspace. When *Video calls inside app* setting is off, they open in your browser. ([\#3523](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3523), [\#3546](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3546))

- Improved security by no longer passing your session to pages loaded in the video call window. ([\#3510](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3510))

- Added a way to run a different web client build in a workspace while keeping your session, for testing. With **Help** \> **Developer Mode** on, use the **Load a web UI build** section on the **Appearance** tab of the settings window. While a build runs, the unread badge, native notifications and presence don't work for that workspace. ([\#3525](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3525), [\#3534](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3534), [\#3536](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3536), [\#3541](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3541), [\#3548](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3548))

### Bug fixes {#bug-fixes31}

- Fixed an issue where workspaces that stopped responding or crashed stayed blank. The app now shows the failure view with a **Reload** button, and reloading restarts the workspace. ([\#3533](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3533), [\#3556](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3556))

- Fixed an issue where the app launched with no visible window if you quit it while the window was hidden in the tray or menu bar. The main window now opens at every launch. To start the app hidden in the tray, use the `--start-hidden` option while the **Tray icon** or **Menu bar extra** setting is on. ([\#3535](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3535))

- Fixed macOS asking for screen recording permission every time the app started. macOS now asks the first time you share your screen, and the screen share picker explains how to reset the permission if it shows as denied although Rocket.Chat is allowed. ([\#3552](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3552))

- Fixed Single Sign-On (SSO) popups from a conference in the video call window, such as a Pexip sign-in, opening in the system browser and not completing the sign-in. They open in a separate app window. ([\#3485](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3485))

- Fixed links that start with `https://go.rocket.chat/auth`, `/room`, `/invite` or `/conference` not opening the right workspace, room, invite or video call. Fixed automatic sign-in to workspaces protected by HTTP authentication when another workspace came before them in the workspace list. Fixed duplicate certificate-approval callbacks so trust/deny decisions only trigger once. ([\#3518](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3518))

- Fixed the app closing without a window when it couldn't save its settings file, for example on a Windows roaming profile stored on a network share. If the settings file still can't be saved or opened, the app starts with default settings for that session, and if startup fails, a dialog shows the error and the log folder location. ([\#3507](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3507))

- Fixed replies typed in a notification in the Windows Action Center being lost after the notification banner disappeared or was dismissed. ([\#3519](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3519))

- Fixed **Restart to update** on macOS hiding the main window instead of quitting the app to install the update. ([\#3543](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3543))

- Fixed Alpha and Beta builds set to the **Stable** update channel not being offered stable releases. The **Stable** channel now offers only stable releases, and switching from **Beta** or **Alpha (Experimental)** to **Stable** no longer offers an older version. The app waits for the next newer stable release. ([\#3555](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3555))

- Prevented the desktop app from overriding the web client's away status after a websocket reconnection, so idle users remain Away instead of switching to Online. ([\#3490](https://github.com/RocketChat/Rocket.Chat.Electron/pull/3490))

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.17.4](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.17.4) {#release-4174}

**Release Date**: October 1, 2026

### Bug fixes {#bug-fixes35}

- Fixed the app opening without its main window if you quit while the window was hidden in the tray. The window now opens on every launch unless you start the app with `--start-hidden`.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.17.3](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.17.3) {#release-4173}

**Release Date**: September 25, 2026

### Bug fixes {#bug-fixes36}

- Added an **Unread counter in tray icon** setting that shows your unread count on the tray icon. On macOS, it's called **Unread indicator in menu bar extra**.

- Added an **Unread count in menu bar** setting on macOS to show or hide the number next to the menu bar icon.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.17.2](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.17.2) {#release-4172}

**Release Date**: September 22, 2026

### Bug fixes {#bug-fixes32}

- Fixed the app failing to start on Windows when its settings couldn't be saved, such as on roaming profiles. If the settings still can't be opened, the app now starts with default settings. Added an error message with the log file location when the app fails to start.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.17.1](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.17.1) {#release-4171}

**Release Date**: September 14, 2026

### What's new {#whats-new25}

- Added a *Reset window sizes and positions* option to restore the main and secondary windows to their default size and position. Updated the default sizes of the Settings, Downloads, and Log Viewer windows so they fit the display they open on.

### Bug fixes {#bug-fixes29}

- Fixed SSO login popups in video calls not completing when the identity provider opens the login flow in a separate window.

- Fixed user presence changing to online after a websocket reconnection while the user was still idle. Presence now remains away until the user becomes active.

- Fixed the main window opening off-centre on displays where the usable screen area is not a whole number of pixels.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.17.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.17.0) {#release-4170}

**Release Date**: Aug 31, 2026

### What’s new {#whats-new26}

- Added dedicated windows for the Log Viewer, Downloads, Settings, and Document Viewer. Each window can be resized and positioned independently while keeping the main workspace visible. The Log Viewer now supports filtering and timeline selection, Downloads provides file actions and previews, Settings adds search and organized sections, and the Document Viewer supports PDF and Markdown files with download and raw Markdown options.

- Added support for SAML authentication through deep links, allowing SAML authentication links to open the desktop app and complete sign-in for the specified workspace.

- Added presence status to the Rocket.Chat tray icon and menu, allowing you to view and change your presence directly from the tray. Presence options are now hidden when the active workspace fails to load, and the tray shows *Add workspace* while adding a new workspace.

### Bug fixes {#whats-new28}

- Improved the Log Viewer with faster loading, reliable live updates, and enhanced search and filtering. Added support for large and multiline logs, streaming updates, and saving logs.

- Fixed a macOS update loop where selecting Install in the in-app updater would quit and relaunch the app, then offer the same update again.

- *“Check for updates”* now works for app store installations, showing whether a newer version is available and directing users to the appropriate store to install it instead of silently doing nothing.

- Improved Windows notification quick replies to prevent replies from being lost after notifications are dismissed to the action center and duplicate replies from being sent.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.16.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.16.0) {#release-4160}

**Release Date**: Aug 11, 2026

### What’s new {#whats-new24}

- Added new workspace layouts for the desktop app. You can now switch between tabs, sidebar, and titlebar layouts from Settings → General or the View menu, making it easier to organize and switch between workspaces. The desktop interface is also now theme-aware, and the theme selector has been restored in Settings.

- Update notifications and manual update checks now appear in the title bar instead of a modal dialog. You can check for updates, see update status and download progress, install or skip updates, and restart into the new version directly from the title bar.

- Added a downloads indicator to the title bar that shows download progress, provides quick access to recent downloads, and lets you pause, resume, cancel, or open completed downloads. You can also choose whether download percentages are shown in the title bar.

- Added the standard macOS keyboard shortcut **Cmd+,** (Command+Comma) to open Preferences/Settings.

### Bug fixes {#bug-fixes30}

- Improved the desktop app interface on Windows and Linux with a cleaner window layout and a menu bar that is hidden by default which can be temporarily shown with Alt or pinned from Settings.

- Fixed the sidebar and titlebar workspace layouts in Linux so the top navigation bar, workspace switcher, downloads indicator, and update notifications appear correctly.

- Restricted geolocation, notification, and fullscreen permission requests to configured workspace origins, preventing untrusted websites from receiving those permissions through the desktop app.

- Blocked non-HTTP(S) navigation inside the desktop app’s embedded webview, preventing untrusted links and custom protocols from navigating the workspace view. Twitter preview links now open externally when allowed.

- Strengthened Content Security Policy (CSP) protections for the desktop app’s local windows, reducing the risk of script injection and other content-based attacks.

- Logging out of a workspace in the desktop app and webapp now clears that workspace’s session data, including cookies, local storage, and other cached web data.

- Fixed an issue where a workspace could become stuck on the loading screen during startup. The app now automatically attempts to recover from failed webview initialization instead of requiring a full restart.

- Fixed an issue that could cause the app to enter an infinite update loop, leading to repeated rendering errors and an unresponsive interface.

- Fixed workspace unread badges so updates no longer cause rendering issues during startup. Unread indicators, mention counts, and logged-out warnings now display correctly and consistently across the sidebar and tabs layouts.

- Improved screen sharing reliability by preventing the screen picker from appearing unexpectedly on Linux, and fixing an issue on macOS where available screens or windows could disappear from the picker or cause screen sharing to fail.

- Screen sharing requests from popout windows now open the screen picker in the popout window instead of the main window, and multiple screen sharing requests are queued so they can be handled one at a time.

- Improved supported-version checks so workspaces with valid support exceptions are recognized correctly, version checks are more reliable when connectivity changes or validation data is unavailable, and unsupported workspace checks can be retried directly from the app.

- Fixed sidebar tooltips for workspaces beyond the ninth position so they no longer show an invalid keyboard shortcut.

- Restored the top bar in the sidebar and titlebar layouts so update notifications, the downloads indicator, and workspace switching are available consistently across navigation layouts.

- Fixed a startup issue that could cause a blank or gray window to appear when launching the app in macOS

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.15.5](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.15.5) {#release-4155}

**Release Date**: July 16, 2026

### Bug fixes {#bug-fixes25}

- Fixed an issue where the first Jitsi call after a fresh install or cleared cache opened the pre-join screen instead of joining the call directly.

- Improved screen sharing reliability on macOS, preventing available screens and windows from disappearing from the screen picker.

- Fixed an issue that could cause the desktop app to crash on startup and display a blank window.

- Improved sidebar shortcut display to only show keyboard shortcut information in tooltips when a shortcut is available.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.15.4](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.15.4) {#release-4154}

**Release Date**: July 14, 2026

### Bug fixes {#bug-fixes28}

- Fixed conference deep links to open in the dedicated video call window instead of replacing the workspace view.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.15.3](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.15.3) {#release-4153}

**Release Date**: July 10, 2026

### Bug fixes {#bug-fixes22}

- Fixed an issue where workspaces with valid support exceptions from Rocket.Chat Cloud could be incorrectly marked as unsupported.

- Improved supported-version detection when server or cloud sources are unavailable.

- Fixed an issue where the screen sharing dialog could appear automatically when launching the app on Linux.

- Added a *Check again* option to the unsupported workspace screen, allowing users to rerun compatibility checks without restarting the app when stale or outdated version information is detected.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.15.2](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.15.2) {#release-4152}

**Release Date**: July 2, 2026

### What’s new {#bug-fixes26}

- Added Click-to-Call support, allowing phone numbers from external applications to be opened directly in Rocket.Chat for calling.

### Bug fixes {#bug-fixes27}

- Improved internal video chat windows to reuse the active workspace session.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.15.1](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.15.1) {#release-4151}

**Release Date**: July 1, 2026

### Bug fixes {#bug-fixes24}

- Fixed an issue where checking for updates could cause the app to crash when update information could not be retrieved.

- Fixed an issue where sidebar icons could display a "0" badge when there were no unread mentions.

- Fixed an issue that could cause the screen sharing picker to appear unexpectedly on startup in Linux environments.

- Fixed server compatibility checks to prioritize the most up-to-date version support information when live updates are unavailable.

- Fixed a development mode issue that could prevent the Electron app from restarting correctly after code changes.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.15.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.15.0) {#release-4150}

**Release Date**: June 29, 2026

### What’s new {#whats-new23}

- Added a desktop setting to configure the maximum file size allowed for previews of encrypted PDF attachments.

- Warnings about unsupported workspace versions are now targeted to specific user roles, such as workspace administrators, instead of being shown to all users.

### Bug fixes {#bug-fixes23}

- Restored unread badges in the desktop app for workspaces running version 7.8.0 and later.

- Fixed an issue where supported workspaces could incorrectly display the "Workspace version unsupported" warning after updating the desktop app.

- Fixed an issue where the desktop app could reopen centered on the primary display instead of restoring its previous position when it was last placed at a screen edge or across multiple displays.

- Fixed an issue that prevented Markdown (.md) files from being downloaded in the desktop app.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.14.1](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.14.1) {#release-4141}

**Release Date**: May 4, 2026

### What’s new {#whats-new22}

- Introduced support for opening links in the user’s default browser instead of the desktop app.

### Bug fixes {#bug-fixes21}

- Fixed screen sharing thumbnail cache warm-up to skip work when native picker support is available.

- Fixed Settings and Shell theme behavior to respect macOS theme preference.

- Hardened MSI behavior for SCCM/SYSTEM deployments by fixing `DISABLE_AUTO_UPDATES` handling for enterprise installs.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.14.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.14.0) {#release-4140}

**Release Date**: April 9, 2026

### What’s new {#whats-new}

- Added screen sharing support to voice calls in server views, extending existing support beyond video conferencing.

- Added a new `DISABLE_AUTO_UPDATES` property to the MSI installer, allowing enterprise administrators to disable automatic updates for better version control.

- Introduced a native markdown file viewer, allowing users to preview `.md` attachments directly within the app instead of downloading them.

- Introduced support for loading OS-installed CA certificates at startup, allowing all Node.js HTTPS requests to trust corporate certificates without disabling TLS verification.

### Bug fixes {#bug-fixes}

- Resolved an issue where values were displayed with HTML entities, causing incorrect formatting in places like the Server Info expiration date.

- The PDF viewer now consistently displays the toolbar and back button when opening files, ensuring users can always navigate back to their conversation or file list.

- Fixed an issue where the right-click context menu was unresponsive on the “Enter your server URL” screen when the app was opened via a deep link or redirect.

- Fixed an issue where skipped updates versions were not shown during manual checks for updates.

- Resolved log viewer server filtering to correctly match logs by hostname, resolving issues where logs were not shown due to inconsistent tagging and missing server context.

- Upgraded axios to v1.13.6 to patch security vulnerabilities.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.13.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.13.0) {#release-4130}

**Release Date**: March 6, 2026

### What’s new {#whats-new1}

- Added a Log Viewer window accessible from the Help menu, along with scoped logging support for troubleshooting.

- Improved Exchange and Outlook calendar integration with enhanced debug logging, better token handling, and a new error classification system that provides more user-friendly connectivity messages.

### Bug fixes {#bug-fixes1}

- Added defensive safeguards to the startup process to prevent application crashes on macOS and other platforms when server pages initialize faster than the internal app store.

- Fixed an issue where the screen sharing button could become unresponsive after dismissing the picker, while adding a direct shortcut to system privacy settings when screen recording permission is denied.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.12.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.12.0) {#release-4120}

**Release Date**: February 3, 2026

### What’s new {#whats-new2}

- Added user theme preference settings with support for auto, light, and dark modes.

### Bug fixes {#bug-fixes2}

- Fixed theme issues with transparency mode not removing the background of the server view.

- Resolved security vulnerabilities in dependencies.

- Upgraded Electron to 40.0.0 and bumped the minimum supported Node.js version to 24.11.1.

- Enabled proper alpha and beta release channels and prevented development builds from receiving downgrade updates.

- Fixed several issues in the German translation, including incorrect wording, grammatical errors, and incomplete strings.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.11.2](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.11.2) {#release-4112}

**Release Date**: January 13, 2026

### Bug fixes {#bug-fixes3}

- Resolved an issue causing the Windows executable signature to be reported as invalid.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.11.1](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.11.1) {#release-4111}

**Release Date**: January 9, 2026

### Bug fixes {#bug-fixes4}

- Fixed a segmentation fault on Linux that prevented the app from launching when Wayland was detected but unavailable, ensuring a reliable fallback to X11.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.11.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.11.0) {#release-4110}

**Release Date**: January 6, 2026

### What’s new {#whats-new3}

- Enhanced Linux support by enabling native Wayland with PipeWire for high-quality screen sharing, while adding automatic GPU crash recovery that falls back to X11 to ensure app stability.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.10.1](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.10.1) {#release-4101}

**Release Date**: December 11, 2025

### Bug fixes {#bug-fixes5}

- Improved Linux compatibility by defaulting to the X11 display server, ensuring a stable startup experience across diverse desktop environments.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.10.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.10.0) {#release-4100}

**Release Date**: December 5, 2025

### What’s new {#whats-new4}

- Introduced platform-specific persistent notifications for ringing voice calls to alert users when the desktop app is not in focus and running in the background.

### Bug fixes {#bug-fixes6}

- Resolved microphone and camera access issues when initiating calls, answering calls, or recording messages by introducing comprehensive media permission handling. It includes automatic detection on macOS and Windows, user-friendly denial dialogs, direct system settings shortcuts, and multi-language support.

- Improved server view reloads by handling errors gracefully, preventing unhandled promise rejections, and ensuring the server-reloaded event is emitted consistently even if loading fails.

- Fixed an issue where users joining video calls on Jitsi through the Windows desktop app get stuck on a frozen "Loading video call" screen when running in Remote Desktop (RDP) sessions. The app now automatically detects RDP environments and provides a new screen capture fallback toggle for local sessions.

- Removed system notifications for cancelled downloads.

- Enhanced the settings panel to improve scrolling behavior and updated the browser selection dropdown for better usability.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.9.2](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.9.2) {#release-492}

**Release Date**: November 7, 2025

### What’s new {#whats-new5}

- Implemented global error handling with critical error detection to ensure safer shutdowns, prevent silent failures, and improve overall app stability.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.9.1](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.9.1) {#release-491}

**Release Date**: September 29, 2025

### Bug fixes {#bug-fixes7}

- Fixed an issue that prevented the desktop app from remembering the last selected download folder across sessions.

- Resolved an issue with the video call screen freezing on Windows during RDP sessions by adding a new setting to force the legacy screen capture method, which is also automatically enabled when an RDP session is detected at startup.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.9.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.9.0) {#release-490}

**Release Date**: September 4, 2025

### What’s new {#whats-new6}

- Improved menu bar and sidebar settings on Windows by adding UI hints and preventing both from being disabled at the same time to ensure continued accessibility.

### Bug fixes {#bug-fixes8}

- Resolved translation discrepancies where video conference call UI was not consistent with the app's language preference.

- Prevented unintended text selection in the WindowDragBar, improving the dragging experience by eliminating accidental text highlighting.

- Fixed infinite retry loop in injected script when `window.require` is not available, limiting retries to 30 seconds with exponential backoff and automatic recovery.

- Added language updates from Lingohub.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.8.1](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.8.1) {#release-481}

**Release Date**: August 5, 2025

### Bug fixes {#bug-fixes9}

- Fixed a crash on Linux when closing the app with the tray icon disabled, ensuring proper cleanup before quitting.

- Resolved an issue where the prompt to save files appears twice during downloads.

- Improved video call reliability by adding translation support across multiple languages, preventing UI flicker on close, and fixing loading screen bugs affecting Pexip and other providers.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.8.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.8.0) {#release-480}

**Release Date**: July 30, 2025

### What’s new {#whats-new7}

- Language translations have been updated for improved accuracy and consistency.

### Bug fixes {#bug-fixes10}

- Disabled potentially dangerous Electron fuses (`EnableNodeOptionsEnvironmentVariable` and `EnableNodeCliInspectArguments`) to improve app security.

- Ctrl+Shift+R now performs a proper force reload of your current server view, clearing the cache and ensuring a fresh start just like when you use the “View menu \> Force Reload” option.

- Improved update process by enabling prerelease updates for alpha and beta channels.

- Removed `disable-library-validation` from the build config to prevent unsigned libraries from being loaded and reduce security risks.

- Improved video call and screen sharing stability by resolving critical issues through advanced caching, retry mechanisms, and robust resource management.

- Blocked navigation to smb:// URLs to prevent potential security risks.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.7.1](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.7.1) {#release-471}

**Release Date**: July 4, 2025

### What’s new {#whats-new8}

- Added security fuses, so now all Electron builds receive security enhancements.

- Updated Electron to version `37.2.0`.

- Added language updates from Lingohub.

### Bug fixes {#bug-fixes11}

- Resolved an issue with audio and video permissions for Linux OS.

- Fixed an issue with the zoom-in shortcut.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.7.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.7.0) {#release-470}

**Release Date**: June 30, 2025

### What’s new {#whats-new9}

- Added support for mapping users to different Exchange servers based on their email domain—enabling seamless integration across multiple sites within a single Rocket.Chat workspace.

- Language translations have been updated for improved accuracy and consistency.

### Bug fixes {#bug-fixes12}

- Resolved an issue where the Zoom client fails to launch after starting a video conference call.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.6.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.6.0) {#release-460}

**Release Date**: June 16, 2025

### What’s new {#whats-new10}

- Added support for update channels, allowing users to opt into Alpha, Beta, or Latest (Stable) release streams for improved stability and earlier access to new features.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.5.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.5.0) {#release-450}

**Release Date**: May 29, 2025

### What’s new {#whats-new11}

- Introduced a new Developer Mode toggle to reveal detailed server information (version, URL, supported versions, etc.) directly from the sidebar for easy debugging and troubleshooting.

- Implemented automatic Jitsi call termination detection that closes the video call window when the call ends, using URL-based navigation events.

### Bug fixes {#bug-fixes13}

- Fixed an issue with the zoom in keyboard shortcut (Ctrl++) to work correctly after resizing the app window.

- Resolved Windows microphone permission error for video calls.

- Updated localized content for accurate and more reliable translations.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.4.1](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.4.1) {#release-441}

**Release Date**: May 20, 2025

### Bug fixes {#bug-fixes14}

- Fixed an issue on macOS App Store builds where missing network entitlements prevented the generation of UDP host candidates, improving VoIP call quality and peer-to-peer connection reliability.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.4.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.4.0) {#release-440}

**Release Date**: May 12, 2025

### What’s new {#whats-new12}

- Deferred loading of inactive server webviews unless the user is logged in, reducing bandwidth usage and improving performance.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.3.2](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.3.2) {#release-432}

**Release Date**: April 16, 2025

### What’s new {#whats-new13}

- Updated `electron-builder` to version 26 to support the latest build configurations and improve compatibility.

- Addressed issues related to Linux builds to ensure successful compilation and deployment.

- Corrected the alignment of the Outlook credentials checkbox in the user interface.

  For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.3.1](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.3.1) {#release-431}

**Release Date**: April 10, 2025

### What’s new {#whats-new14}

- Rocket.Chat now supports displaying users’ Outlook busy status directly within the app. This enhancement improves visibility into team availability and streamlines scheduling by providing real-time status updates from Outlook calendars.

- Language translations have been updated for improved accuracy and consistency.

  For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.3.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.3.0) {#release-430}

**Release Date**: March 27, 2025

### What’s new {#whats-new15}

- Jitsi video calls now open directly in the app. We've brought Jitsi video conferencing back into the [Rocket.Chat](http://Rocket.Chat) Desktop window for a more seamless experience. No need to switch to a browser—everything happens right inside the app. We’ve also aligned with the same screen picker used by other video providers to ensure consistent security and handling of permissions.

- Choose your preferred browser. A new setting lets you select your default browser for opening external links.

### Bug fixes {#bug-fixes15}

- Fixed an issue where the app couldn’t retrieve `uniqueId` information from the server.

- Updated language translations to keep things clear and accurate across supported locales.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.2.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.2.0) {#release-420}

**Release Date**: March 6, 2025

### What’s new {#whats-new16}

- Jitsi video conferences will launch directly in your default web browser instead of within the [Rocket.Chat](http://Rocket.Chat) Desktop app. This update improves stability, enhances screen sharing through your native browser, and ensures full compatibility with Jitsi's latest features.

### Bug fixes {#bug-fixes16}

- Fixed supported versions fallback links to enhance reliability.

- Upgraded dependencies to improve security and performance.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.1.2](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.1.2) {#release-412}

**Release Date**: November 13, 2024

### What’s new {#whats-new17}

- Version 4.1.2 is here! This update brings essential compatibility tweaks and improvements to keep things running smoothly with the latest server changes.

### Bug fixes {#bug-fixes17}

- Fixed an issue with Electron’s language setup, ensuring better i18n support across different languages.

- Updated the API query to align with server version 7.0 and above, improving stability and compatibility.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.1.1](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.1.1) {#release-411}

**Release Date**: September 25, 2024

### What’s new {#whats-new18}

- Updated to Electron 31.6.0, bringing performance improvements and enhanced stability to the app.

### Bug fixes {#bug-fixes18}

- Added a back button to the settings page for easier navigation when the server list is hidden.

- Included `latest-linux.yml` in the release files to ensure smoother update processes for Linux users.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.1.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.1.0) {#release-410}

**Release Date**: September 13, 2024

### What’s new {#whats-new19}

- The user interface has been updated with Fuselage, providing a cleaner and more responsive design for a better overall experience.

- The workspace bar has been fully redesigned using our updated design system and color scheme.

- WCAG compliance: The new color scheme fully meets WCAG accessibility guidelines, improving visual accessibility.

- Theming: The workspace bar now aligns with the selected theme from your workspace or, in some cases, your operating system. App-level theming will be introduced in a future update.

- Tooltip improvements: Tooltips have been rewritten to provide clearer information about system states.

- MacOS traffic light: The traffic light no longer overlaps with other interface elements on Mac systems.

- Login page background: The background image from the login page no longer applies to the workspace bar.

- Accessibility enhancements: The desktop app has been updated to improve accessibility, with more improvements on the way.

- Pexip screen selector: A new screen selector has been added to ensure correct screen-sharing functionality.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.0.2](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.0.2) {#release-402}

**Release Date**: August 23, 2024

### Bug fixes {#bug-fixes19}

- The system locale now functions correctly for all languages.

- Links inside PDFs now open in the browser as intended, rather than redirecting.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.0.1](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.0.1) {#release-401}

**Release Date**: July 12, 2024

### What’s new {#whats-new20}

- We've updated to Electron 30 for a smoother, more efficient experience.

- Added a handy menu option to open the configuration folder directly.

### Bug fixes {#bug-fixes20}

- Set the default option to NO in the not trusted certificate dialog, keeping your decisions crystal clear.

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).

------------------------------------------------------------------------

## [Release 4.0.0](https://github.com/RocketChat/Rocket.Chat.Electron/releases/tag/4.0.0) {#release-400}

**Release Date**: June 3, 2024

### What’s new {#whats-new21}

**Electron Upgrade:** We've updated Electron to version 29. This means Windows 7 and Windows 8 have officially retired. Time to upgrade your OS and enjoy the latest security updates by Electron!

For more details, check out our [GitHub release page](https://github.com/RocketChat/Rocket.Chat.Electron/releases).
