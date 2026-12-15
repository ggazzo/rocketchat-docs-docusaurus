---
title: "Configure Desktop App Settings"
slug: /docs/configure-desktop-app-settings
sidebar_position: 6
custom_edit_url: null
---

# Configure Desktop App Settings
The Rocket.Chat desktop client includes a centralized settings panel to configure application behavior, manage certificate exceptions, set up telephony and calling workflows, and adjust diagnostic logging.

To open the settings panel:

- Open the **Application menu** by clicking the **three-dot icon** in the top bar or at the bottom of the left sidebar, depending on your workspace layout.

- Select **App Settings**.

:::note

Alternatively, on macOS, you can use the ***Cmd + ,*** keyboard shortcut to access these settings.

:::

The settings panel opens in a non-resizable, fixed-size window. It saves its last position across sessions. If no position is saved, it opens centered on the main window's display. On screens smaller than its dimensions, it scales down to fit. On Windows, the title bar features only Minimize and Close controls.

The settings panel contains six tabs:

- **General**: Configure launch behavior, notifications, window persistence, default browsers, and workspace layout controls.

- **Appearance**: Adjust color themes, window transparency, and workspace switcher layouts.

- **Certificates**: Review, trust, or revoke domain-level SSL/TLS exceptions.

- **Telephony**: Manage system-level protocol handlers (tel:, callto:) and global call shortcuts.

- **Video Calls**: Define in-app window behavior and position retention for video conferences.

- **Advanced**: Configure hardware acceleration, crash telemetry, and developer-level debug logging, and reset window sizes and positions.

## General settings {#general-settings}

The General tab controls the desktop app's core behavior. Available settings vary by operating system.

#### macOS

<table data-bordercollapse="collapse" data-borderstyle="solid" width="766">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="383"><p><strong>Setting</strong></p></th>
<th data-colwidth="383"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="383"><p><strong>Check for updates on start</strong></p></td>
<td data-colwidth="383"><p>On direct installs, checks for newer desktop app releases automatically when the app launches, and again every 24 hours while the app stays open. If your computer was asleep, the app checks when it wakes or when an app window comes into focus, once 24 hours have passed since the last automatic check. When you turn this setting on, the app checks right away. When you turn it off, the app runs no automatic checks. Store installs (Mac App Store, Microsoft Store, Snap, and Flatpak) run no automatic checks, whatever this setting is. Use the inline <strong>Check for updates now</strong> button to run an immediate manual check.</p></td>
</tr>
<tr class="even">
<td data-colwidth="383"><p><strong>Menu bar extra</strong></p></td>
<td data-colwidth="383"><p>Displays the Rocket.Chat icon in the macOS menu bar.</p>
<p>The main window opens every time you start the app, even if you quit the app while the window was hidden. To start the app without opening the main window, start it with the <code>--start-hidden</code> command-line option.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="383"><p><strong>Unread indicator in menu bar extra</strong></p></td>
<td data-colwidth="383"><p>Shows the unread messages badge on the menu bar extra instead of your presence status. When you have unread messages, the icon shows a dot. When you have none, it shows the default Rocket.Chat icon. If the app is disconnected, the icon shows the disconnected state instead. This setting is unavailable when <strong>Menu bar extra</strong> is disabled.</p></td>
</tr>
<tr class="even">
<td data-colwidth="383"><p><strong>Unread count in menu bar</strong></p></td>
<td data-colwidth="383"><p>Displays the number of unread mentions next to the menu bar extra.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="383"><p><strong>Bounce dock icon</strong></p></td>
<td data-colwidth="383"><p>Bounce the app icon in the dock to draw your attention when new notifications arrive.</p></td>
</tr>
<tr class="even">
<td data-colwidth="383"><p><strong>Download percentage</strong></p></td>
<td data-colwidth="383"><p>Display file download progress as a percentage in the tab bar.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="383"><p><strong>Default Browser</strong></p></td>
<td data-colwidth="383"><p>Sets the default external browser used to open web links from the app. The available options are:</p>
<ul>
<li><p><strong>System Default</strong>: Uses your device’s default browser setting.</p></li>
<li><p><strong>Google Chrome</strong></p></li>
<li><p><strong>Safari</strong></p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="383"><p><strong>Outlook Calender Sync Interval</strong></p></td>
<td data-colwidth="383"><p>Set how frequently (in minutes) Outlook syncs calendar events.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="383"><p><strong>PDF preview size limit in encrypted rooms (MB)</strong></p></td>
<td data-colwidth="383"><p>Set the maximum file size (in MB) for generating previews of encrypted PDF files. PDF files larger than this limit will be downloaded directly instead of previewed.</p></td>
</tr>
</tbody>
</table>

#### Windows

<table data-bordercollapse="collapse" data-borderstyle="solid" width="724">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="362"><p><strong>Setting</strong></p></th>
<th data-colwidth="362"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="362"><p><strong>Enable Flash Frame</strong></p></td>
<td data-colwidth="362"><p>Flash the window to attract the user's attention when new alerts arrive.</p></td>
</tr>
<tr class="even">
<td data-colwidth="362"><p><strong>Fallback Screen Capture for Video Calls</strong></p></td>
<td data-colwidth="362"><p>Disable Windows Graphics Capture to enable screen sharing in Remote Desktop sessions. The app restarts when you change this option.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="362"><p><strong>Open Video Chat in Application Window</strong></p></td>
<td data-colwidth="362"><p>Enable this option to open video chats directly within the desktop app window.</p></td>
</tr>
<tr class="even">
<td data-colwidth="362"><p><strong>Remember video call window position</strong></p></td>
<td data-colwidth="362"><p>Save and restore the size and position of video call windows between sessions, so they reopen exactly as you left them.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="362"><p><strong>Tray Icon</strong></p></td>
<td data-colwidth="362"><p>Keeps the application running in the Windows system tray when closed rather than exiting completely. On Windows, the tray icon is located in the notification area at the bottom-right corner of your taskbar. Right-click the Rocket.Chat icon to show, hide, or quit the application.</p>
<p>The main window opens every time you start the app, even if you quit the app while the window was hidden in the tray. To start the app without opening the main window, start it with the <code>--start-hidden</code> command-line option.</p></td>
</tr>
<tr class="even">
<td data-colwidth="362"><p><strong>Minimize on close</strong></p></td>
<td data-colwidth="362"><p>Minimizes the app window to the taskbar or tray instead of terminating the process when the close button (X) is clicked. Enabled by</p>
<p>When the <strong>Tray Icon</strong> setting is enabled, this setting is enabled by default.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="362"><p><strong>Unread counter in tray icon</strong></p></td>
<td data-colwidth="362"><p>Shows the unread messages badge on the tray icon instead of your presence status. The badge shows a dot when you have unread messages. When you're mentioned, it shows the number of mentions. When you have no unread messages, the tray icon shows the default Rocket.Chat icon. If the app is disconnected, the icon shows the disconnected state instead. This setting is unavailable when <strong>Tray Icon</strong> is disabled.</p></td>
</tr>
<tr class="even">
<td data-colwidth="362"><p><strong>Sidebar</strong></p></td>
<td data-colwidth="362"><p>Display the sidebar on the left side of the desktop app window to access your list of workspaces.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="362"><p><strong>Menu bar</strong></p></td>
<td data-colwidth="362"><p>Display the menu bar at the top of the desktop application to access key controls.</p>
<p>Note that both the <strong>Sidebar</strong> and the <strong>Menu bar</strong> cannot be disabled at the same time. At least one option must be enabled.</p></td>
</tr>
<tr class="even">
<td data-colwidth="362"><p><strong>NTLM Credentials</strong></p></td>
<td data-colwidth="362"><p>Allow <a href="https://learn.microsoft.com/en-us/troubleshoot/windows-server/windows-security/ntlm-user-authentication">NTLM credentials</a> to be used when connecting to a server. When this option is enabled, you can enter the domains (as comma-separated values) that will use the credentials. Use <code>*</code> to match all domains.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="362"><p><strong>Default Browser</strong></p></td>
<td data-colwidth="362"><p>Choose which browser opens external links from the app. The available options can include:</p>
<ul>
<li><p><strong>System Default</strong>: Uses your device’s default browser setting.</p></li>
<li><p><strong>Google Chrome</strong></p></li>
<li><p><strong>Firefox</strong></p></li>
<li><p><strong>Internet Explorer</strong></p></li>
<li><p><strong>Microsoft Edge</strong></p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="362"><p><strong>Outlook Calender Sync Interval</strong></p></td>
<td data-colwidth="362"><p>Set how frequently (in minutes) Outlook syncs calendar events. By default, the value is 60.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="362"><p><strong>PDF preview size limits in encrypted rooms (MB)</strong></p></td>
<td data-colwidth="362"><p>Set the maximum size of encrypted PDF files that can be previewed. Files larger than this limit are downloaded directly instead of being previewed.</p></td>
</tr>
</tbody>
</table>

## Appearance settings {#appearance}

The Appearance tab controls the app's theme and workspace switcher. When Developer Mode is enabled, it also shows the **Load a web UI build** section.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="766">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="383"><p><strong>Setting</strong></p></th>
<th data-colwidth="383"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="383"><p><strong>Theme</strong></p></td>
<td data-colwidth="383"><p>Choose the color theme for your desktop app. The available options are:</p>
<ul>
<li><p><strong>Match system</strong>: Automatically matches your app’s theme to your device’s system settings.</p></li>
<li><p><strong>Light</strong>: Uses a light color scheme.</p></li>
<li><p><strong>Dark</strong>: Uses a dark color scheme.</p></li>
</ul></td>
</tr>
<tr class="even">
<td data-colwidth="383"><p><strong>Workspace switcher</strong></p></td>
<td data-colwidth="383"><p>Choose how connected workspaces are displayed.</p>
<p>The options are:</p>
<ul>
<li><p><strong>Tabs</strong>: Display your workspaces in a horizontal tab bar, similar to tabs in a web browser.</p></li>
<li><p><strong>Sidebar</strong>: Display your workspaces in a vertical sidebar on the left side of your window using icon-only buttons.</p></li>
<li><p><strong>Titlebar:</strong> Keep the interface minimal by displaying your workspaces in a compact switcher in the top title bar.</p></li>
</ul></td>
</tr>
<tr class="odd">
<td data-colwidth="383"><p><strong>Transparent window effect</strong></p></td>
<td data-colwidth="383"><p>This setting appears only on macOS. Enable the native vibrancy and transparency effect for the desktop app windows. The setting is off by default, and all app windows are opaque.</p>
<p>When you change this setting, a dialog shows the message "Rocket.Chat needs to restart to change window transparency. Restart now? Cancel will restore your previous setting."</p>
<ul>
<li><p>Click <strong>Restart now</strong> to restart the app with the new setting. The main window keeps its current appearance until the app restarts.</p></li>
<li><p>Click <strong>Cancel</strong>, the default button, to restore your previous setting.</p></li>
</ul>
<p>As soon as you change the setting, any open settings panel, Downloads, log viewer, or document viewer window closes and reopens to match it, while the dialog is still open. If you click <strong>Cancel</strong>, these windows close and reopen again with your previous setting. A reopened window keeps its size and position, and stays minimized if it was minimized.</p></td>
</tr>
<tr class="even">
<td data-colwidth="383"><p><strong>Load a web UI build</strong></p></td>
<td data-colwidth="383"><p>Run a different Rocket.Chat web UI build in a connected workspace for testing. This option is available when <em>Help &gt; Developer Mode</em> is enabled.</p>
<p>You can load:</p>
<ul>
<li><p><code>develop</code> for the latest develop build.</p></li>
</ul>
<ul>
<li><p>A pull request number, such as 42364 or #42364.</p></li>
<li><p>An http or https URL for a served bundle.</p></li>
</ul>
<p>Add a build, then select <strong>Apply</strong> to load it in a workspace. The app keeps your existing workspace session and displays a UI badge while the preview is active. You can check listed builds for updates or restore the workspace's server UI at any time.</p>
<p>@@ADM_OPEN note@@</p>
<p>While a web UI build is active, the unread badge, native notifications, presence, window title, and server information are unavailable for that workspace. UI builds are also removed when you restart the app.</p>
<p>@@ADM_CLOSE@@</p></td>
</tr>
</tbody>
</table>

## Certificate settings {#certificate-settings}

The Certificates tab logs how the app manages untrusted or invalid SSL/TLS certificates (such as self-signed or expired certificates). When an invalid certificate is encountered while connecting to a server or loading workspace content, the app asks whether you want to trust or reject it. Your decision is saved here for future reference.

To clear a manual override and force the client to prompt you on the next connection attempt, search for the domain in the filter field and select **Remove**.

- **Trusted Certificates**: Domains with invalid certificates that you chose to trust. The app will connect to these domains without further warnings. From version 4.19.1, the app also accepts these certificates when it checks whether the workspace runs a supported version.

- **Not Trusted Certificates**: Domains with invalid certificates that you chose not to trust. The app will block connections to these domains.

Valid certificates are accepted automatically and do not appear here. This tab only tracks decisions made for certificates flagged as invalid.

:::warning

If Rocket.Chat revokes a certificate, the app rejects it without prompting, even if you previously trusted the domain. The app [logs](/docs/manage-your-desktop-app#access-desktop-app-log-viewer) a warning with the requested URL and certificate issuer. The domain may remain on the **Certificates** tab as **Trusted**, but the app won't connect to it while the certificate is revoked. Selecting **Remove** doesn't restore the trust prompt.

:::

## Telephony {#telephony}

Use the telephony settings to control how Rocket.Chat handles phone-call shortcuts and links.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="764">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="188"><p>Setting</p></th>
<th data-colwidth="576"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="188"><p><strong>Telephony</strong></p></td>
<td data-colwidth="576"><p>Allow Rocket.Chat to handle phone-call shortcuts and <code>tel:</code> or <code>callto:</code> links from your browser or other app. Turn off this setting to disable the shortcut, ignore phone-link clicks, and hide the global shortcut settings below.</p></td>
</tr>
<tr class="even">
<td data-colwidth="188"><p><strong>Phone-link handler diagnostics</strong></p></td>
<td data-colwidth="576"><p>Use this diagnostic to verify that <code>tel:</code> and <code>callto:</code> links open in Rocket.Chat. It checks your system’s default handlers and shows whether Rocket.Chat is configured to handle each link type.</p>
<p>Click <strong>Refresh</strong> to check the configuration again after making changes.</p>
<p>Click <strong>Copy diagnostics</strong> to copy the diagnostic results to your clipboard.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="188"><p><strong>Global call shortcut</strong></p></td>
<td data-colwidth="576"><p>Define a keyboard shortcut that brings Rocket.Chat to the front and opens the dial pad from any application. If a phone number is on your clipboard, Rocket.Chat pre-fills it in the dial pad.</p></td>
</tr>
<tr class="even">
<td data-colwidth="188"><p><strong>Telephony workspace</strong></p></td>
<td data-colwidth="576"><p>Choose the workspace that handles incoming phone calls from <code>tel:</code> and <code>callto:</code> links. You can choose to be prompted to select a workspace or specify one of your connected workspaces.</p></td>
</tr>
</tbody>
</table>

### How phone numbers are pre-filled {#how-phone-numbers-are-pre-filled}

When you press the **Global call shortcut** with a phone number on your clipboard, or click a `tel:` or `callto:` link, Rocket.Chat cleans the number before it pre-fills the dial pad. The shortcut and links use the same rules:

- Only digits, `*`, `#`, and one leading `+` are kept. Spaces, dashes, dots, parentheses, slashes, letters, and any words around the number are removed.

- Invisible formatting characters are removed. Apps such as Outlook and Teams can add these characters around a phone number you copy.

- Full-width digits and plus signs are converted to their standard forms. For example, a full-width `＋` becomes `+`.

- A `(0)` directly after the country code is removed. A `(0)` anywhere else is kept as a digit, and a number without a country code keeps its leading 0.

- An extension isn't added to the number. Everything from `ext.`, `ext`, `extension`, `x`, or `X` before digits, or from a comma, is left out, and only the main number is pre-filled. In copied text, `;ext=` also starts an extension. Links handle `;ext=` differently, as described below the table.

- `#` and `*` are kept, so service codes such as `*21#` stay as written.

- The digits stay in the order you wrote them. Rocket.Chat doesn't add a country code and doesn't change `00` to `+`.

|                            |                    |
|----------------------------|--------------------|
| You copy or click          | The dial pad shows |
| `+49 (0)40 123456`         | `+4940123456`      |
| `+49 40 123(0)456`         | `+49401230456`     |
| `(0) 40 123456`            | `040123456`        |
| `＋４９ ４０ １２３４５６` | `+4940123456`      |
| `+1 (800) 555-0199 x123`   | `+18005550199`     |
| `+4930123456,,12`          | `+4930123456`      |
| `0049 40 123456`           | `004940123456`     |

In a `tel:` or `callto:` link, parameters after a semicolon, such as `;ext=5678` or `;phone-context=example.com`, stay attached to the number with their spaces removed. For example, `tel:+1 234;ext=5678` pre-fills `+1234;ext=5678`. TODO: confirm what the dial pad does with a kept `;ext=` parameter (see Open questions).

A `tel:` or `callto:` link with no digits in its number, such as `tel:abc`, doesn't open the dial pad. If the text on your clipboard has fewer than three digits, the shortcut opens the dial pad without a number.

:::note

These rules apply from desktop app version 4.19.3.

:::

## Video calls {#video-calls}

Manage dedicated calling window behaviors.

|                                       |                                                                                                                                                                                                                                              |
|---------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Setting                               | Description                                                                                                                                                                                                                                  |
| **Video calls inside app**            | Open video calls directly inside the Rocket.Chat desktop app. [Google Meet calls](/docs/google-meet-app) can only open in browser.                                                                                                           |
| **Retain video call window position** | Save and restore the size and position of video call windows between sessions, so they reopen exactly as you left them.                                                                                                                      |
| **Clear screen capture permissions**  | Removes all screen capture permissions previously granted to workspaces, including any you chose not to be asked about again. After clearing, the app prompts for permission again the next time a workspace requests screen capture access. |

## Advanced settings {#advanced-settings}

The Advanced tab provides settings for logging, troubleshooting, and resizing apps windows.

<table data-bordercollapse="collapse" data-borderstyle="solid" width="731">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="348"><p>Setting</p></th>
<th data-colwidth="383"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="348"><p><strong>Hardware Acceleration</strong></p></td>
<td data-colwidth="383"><p>Enables hardware acceleration when available. The app will reload when it detects a change.</p></td>
</tr>
<tr class="even">
<td data-colwidth="348"><p><strong>Report errors to Rocket.Chat</strong></p></td>
<td data-colwidth="383"><p>Send error reports to the developers to help improve the app. If you installed the app from the Mac App store, this option is disabled and errors are reported through the Mac App Store report process.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="348"><p><strong>Reset window sizes and positions</strong></p></td>
<td data-colwidth="383"><p>Clicking this button resets the main window, settings panel, Downloads, log viewer, and document viewer to their default sizes and positions. The main window exits full-screen and centers on your primary display. Open windows immediately resize and center on the display nearest the main window, while closed windows reopen centered at their default size. Video call windows are excluded from this reset. Moving or resizing any window afterward will save its new position and size.</p>
<p>You can also select <strong>View</strong> &gt; <strong>Reset Window Sizes and Positions</strong> from the menu bar.</p></td>
</tr>
</tbody>
</table>

### Developer Mode {#developer-mode}

Additional diagnostic settings are available when Developer Mode is enabled.

To enable Developer Mode:

- Open the **Help** menu in the top menu bar.

- Select **Developer Mode**.

After Developer Mode is enabled, the following settings become available:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="731">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="348"><p>Setting</p></th>
<th data-colwidth="383"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="348"><p><strong>Verbose Logging</strong></p></td>
<td data-colwidth="383"><p>When this option is enabled, all console outputs are written to the log file.</p>
<p>When this option is disabled, only errors and important messages are saved, keeping logs smaller and focused.</p></td>
</tr>
<tr class="even">
<td data-colwidth="348"><p><strong>Verbose Outlook Calendar Logging</strong></p></td>
<td data-colwidth="383"><p>Enable detailed Exchange/NTLM debug logs for troubleshooting Outlook Calendar integration issues.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="348"><p><strong>Detailed Events Logging</strong></p></td>
<td data-colwidth="383"><p>Enable this option to log full event data exchanged between Outlook and Rocket.Chat during calendar sync. This is useful for diagnosing sync issues.</p></td>
</tr>
</tbody>
</table>

## Turn off the right-click menu {#turn-off-the-right-click-menu}

When you right-click inside a workspace, the desktop app opens a menu with editing actions such as **Cut**, **Copy**, and **Paste**. Depending on what you right-click, the menu also shows spelling suggestions and options for links and images. The menu is on by default.

To turn off the right-click menu:

1.  Open the **View** menu in the top menu bar.

2.  Clear **Right-click menu**.

The change applies right away, without restarting the app. Right-clicking inside a workspace no longer opens the menu, so none of its options are available by right-click. Keyboard shortcuts for editing actions, such as cut, copy, and paste, still work. Right-click actions that the workspace's web interface provides itself still run.

This option applies only inside workspaces. When you right-click a text field outside a workspace, such as the server URL field when you add a workspace, the editing menu still opens.

The app keeps your choice when you restart it. To turn the menu back on, select **Right-click menu** again.

:::note

If an administrator locked this option, **Right-click menu** is disabled in the **View** menu, its check mark shows the administrator's setting, and you can't change it. If the administrator removes the setting, your own choice applies again. For details, see [Override settings in Rocket.Chat desktop](/docs/desktop-mobile-apps#override-settings-in-rocketchat-desktop).

:::
