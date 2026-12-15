---
title: "Install Desktop and Mobile App"
description: "Download Rocket Chat desktop and mobile apps for secure messaging. Stay connected with open source collaboration tools across devices, anywhere you work."
slug: /docs/desktop-mobile-apps
sidebar_position: 7
custom_edit_url: null
---

# Install Desktop and Mobile App
This guide explains how to install, update, and manage Rocket.Chat client applications across desktop and mobile devices. It is intended for both individual users and IT administrators deploying at scale.

Rocket.Chat provides native applications for:

- **Desktop**: Windows, macOS, Linux

- **Mobile**: iOS, Android

Before installation, review the [Minimum Requirements for Client Apps](/docs/minimum-requirements-for-client-apps) to confirm your device is supported. Select the **desktop app** or **mobile app** tab to view installation instructions for your device:

After installation, see [Access Your Workspace](/docs/access-your-workspace) to continue with the next steps.

------------------------------------------------------------------------

## Update desktop & mobile apps {#update-desktop-mobile-apps}

------------------------------------------------------------------------

## Silent installation for desktop app {#silent-installation-for-desktop-app}

For large-scale enterprises, you can install Rocket.Chat desktop app silently in the background without displaying any windows, progress bars, or pop-up prompts.

Before proceeding, confirm that your target environment meets the minimum requirements below:

|          |                         |                              |                                   |                     |
|----------|-------------------------|------------------------------|-----------------------------------|---------------------|
| Platform | Installer types         | Minimum OS version           | Architecture                      | Required disk space |
| Windows  | NSIS (.exe), MSI (.msi) | Windows 10 or later          | x64, ia32, arm64                  | ~200 MB             |
| macOS    | PKG (.pkg)              | macOS 12 (Monterey) or later | Universal (x64 and Apple silicon) | ~250 MB             |
| Linux    | DEB                     | Ubuntu 22.04 or equivalent   | x64                               | ~200 MB             |

With the requirements confirmed, you can proceed with the installation. Select the platform that matches your OS and follow the corresponding instruction:

#### Windows

Silent installation for Rocket.Chat desktop app on Windows can be done using the NSIS or MSI installer.

#### NSIS installer (.exe) {#nsis-installer-exe}

The NSIS installer is the recommended method for Windows installations. It supports full silent installation with various customizable options.

To install Rocket.Chat desktop app using the NSIS installer:

1.  Download the *.exe* installer file asset for your preferred release from the [Desktop app releases repository](https://github.com/RocketChat/Rocket.Chat.Electron/releases) (*for example, rocketchat-4.12.0-win.exe*).

2.  Go to your CMD or Powershell and navigate to the directory that has the *.exe* file.

3.  Use the `/S` command to install the desktop app silently for the current user :

    ```
    rocketchat-<version>-win.exe /S
    ```

    For example, `rocketchat-4.12.0-win.exe /S`.

4.  After it’s executed, Rocket.Chat desktop app is fully available on your system.

To customize your installation, you can explore any of the following options:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="939">
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="134"><p>Flag</p></th>
<th data-colwidth="361"><p>Description</p></th>
<th data-colwidth="444"><p>Example</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="134"><p><code>/allusers</code></p></td>
<td data-colwidth="361"><p>Install for all users on the system. It requires administrator privileges.</p></td>
<td data-colwidth="444"><pre data-language="bash"><code>rocketchat-4.12.0-win.exe /S /allusers</code></pre></td>
</tr>
<tr class="even">
<td data-colwidth="134"><p><code>/currentuser</code></p></td>
<td data-colwidth="361"><p>Install for only the current user. This is the default silent install behaviour.</p></td>
<td data-colwidth="444"><pre data-language="bash"><code>rocketchat-4.12.0-win.exe /S /currentuser</code></pre></td>
</tr>
<tr class="odd">
<td data-colwidth="134"><p><code>/disableAutoUpdates</code></p></td>
<td data-colwidth="361"><p>Disable automatic updates for the desktop app after the installation.</p></td>
<td data-colwidth="444"><pre data-language="bash"><code>rocketchat-4.12.0-win.exe /S /disableAutoUpdates</code></pre></td>
</tr>
</tbody>
</table>

#### MSI installer (.msi) {#msi-installer-msi}

The MSI installer is ideal for enterprise deployments using Group Policy, SCCM, Intune, or other deployment tools.

To install Rocket.Chat desktop app using the MSI installer:

1.  Download the *.msi* installer file asset for your preferred release from the [Desktop app releases repository](https://github.com/RocketChat/Rocket.Chat.Electron/releases) (*for example, rocketchat-4.12.0-win-x64.msi*).

2.  Go to your CMD or Powershell and navigate to the directory that has the *.msi* file.

3.  Use the `/S` command to install the desktop app silently for the current user :

    ```
    msiexec /i rocketchat-<version>-win-x64.msi /quiet
    ```

    For example, `msiexec /i rocketchat-4.12.0-win-x64.msi/quiet`.

4.  After it’s executed, Rocket.Chat desktop app is fully available on your system.

To uninstall the Rocket.Chat desktop app:

```
msiexec /x rocketchat-<version>-win-x64.msi /quiet
```

#### macOS

Silent installation for Rocket.Chat desktop app on macOS can be done using the PKG installer.

#### PKG installer (.pkg) {#pkg-installer-pkg}

The PKG installer supports silent installation using the macOS installer command.

To install Rocket.Chat desktop app using the PKG installer:

1.  Download the *.pkg* installer file asset for your preferred release from the [Desktop app releases repository](https://github.com/RocketChat/Rocket.Chat.Electron/releases) (*for example, rocketchat-4.12.0-mac.pkg*).

2.  Go to your terminal and run this command:

    ```
    sudo installer -pkg <path-to-pkg> -target <volume>
    ```

    1.  `sudo`: Runs the command with administrator privileges

    2.  `-pkg <path-to-pkg>`: Specifies the pkg package you want to install

    3.  `-target <volume>`: Specifies the target destination for the installation. Use `/` to specify the main disk as the target.

    For example, to install the desktop app to the main disk:

    ```
    sudo installer -pkg rocketchat-4.12.0-mac.pkg -target / 
    ```

3.  After it’s executed, Rocket.Chat desktop app is fully available on your system.

To customize your installation, you can explore any of the following options:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="1150">
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="302"><p>Flag</p></th>
<th data-colwidth="404"><p>Description</p></th>
<th data-colwidth="444"><p>Example</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="302"><p><code>/-verboseR</code></p></td>
<td data-colwidth="404"><p>Get real-time feedback during the installation process as the package is executed.</p></td>
<td data-colwidth="444"><pre data-language="bash"><code>sudo installer -pkg rocketchat-4.12.0-mac.pkg -target / -verboseR</code></pre></td>
</tr>
<tr class="even">
<td data-colwidth="302"><p><code>-dumplog</code></p></td>
<td data-colwidth="404"><p>Get logs from the installation proccess and save to a file. It’s useful for debggin</p></td>
<td data-colwidth="444"><pre data-language="bash"><code>sudo installer -pkg rocketchat-4.12.0-mac.pkg -target / \
-dumplog 2&gt;&amp;1 | tee /tmp/rocketchat-install.log</code></pre></td>
</tr>
<tr class="odd">
<td data-colwidth="302"><p><code>/-allowUntrusted</code></p></td>
<td data-colwidth="404"><p>By default, macOS rejects any package that isn't signed by a recognized developer or has an expired security certificate.</p>
<p>Use this flag to bypass those checks if you’re certain that the package is safe.</p></td>
<td data-colwidth="444"><pre data-language="bash"><code>sudo installer -pkg rocketchat-4.12.0-mac.pkg -target / -allowUntrusted</code></pre></td>
</tr>
</tbody>
</table>

#### Linux

#### Ubuntu/Debian (.deb) {#ubuntudebian-deb}

To install Rocket.Chat desktop app silently on Ubuntu or Debian devices:

Download the *.deb* installer file asset for your preferred release from the [Desktop app releases repository](https://github.com/RocketChat/Rocket.Chat.Electron/releases) (*for example, rocketchat-4.12.0-linux-amd64.deb*).

1.  For basic installation, run:

    ```
    sudo dpkg -i rocketchat-<version>-linux-amd64.deb
    ```

2.  To install using apt, run:

    ```
    sudo apt install ./rocketchat-<version>-linux-amd64.deb -y
    ```

3.  For non-interactive installation:

    ```
    export DEBIAN_FRONTEND=noninteractive
    sudo apt install ./rocketchat-4.11.1-linux-amd64.deb -y
    ```

4.  For silent uninstallation:

    ```
    sudo apt remove rocketchat-desktop -y
    sudo apt purge rocketchat-desktop -y # To also remove configuration
    ```

------------------------------------------------------------------------

## Override settings in Rocket.Chat desktop {#override-settings-in-rocketchat-desktop}

You can customize the Rocket.Chat desktop app's default behavior using a configuration override file. This is useful for enforcing organization-wide settings such as disabling automatic updates, hiding the tray icon, or hiding the options to add a workspace.

### How to apply overrides {#how-to-apply-overrides}

1.  Choose where to save the file. The first location in each list is the user data folder, which applies the settings to one user. The second is the installation folder, which applies the settings to everyone who uses the app on that device. If both folders have the file, the settings in the installation folder take priority.

#### Windows

- `C:\Users\<username>\AppData\Roaming\Rocket.Chat\`

- `C:\Program Files\Rocket.Chat\resources\`

#### MacOS

- `~/Library/Application Support/Rocket.Chat/`

- `/Applications/Rocket.Chat.app/Contents/Resources/`

#### Linux

- `~/.config/Rocket.Chat/`

- `/opt/Rocket.Chat/resources/`

1.  In that folder, create a file named `overridden-settings.json`.

2.  Add only the settings you want to override. For example, to hide the options to add new workspaces:

    ```
    {
      "isAddNewServersEnabled": false
    }
    ```

    You can also include multiple overrides in the file like this:

    ```
    {
      "isAddNewServersEnabled": false,
      "isTrayIconEnabled": false,
      "isMinimizeOnCloseEnabled": false
    }
    ```

Any setting defined in this file will take precedence over the app's defaults and any individual user preferences whenever the app is launched.

### Settings you can override {#settings-you-can-override}

<table data-bordercollapse="collapse" data-borderstyle="solid" width="771">
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="286"><p>Setting</p></th>
<th data-colwidth="485"><p>Description</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="286"><p><code>isReportEnabled</code></p></td>
<td data-colwidth="485"><p>Toggles whether bug reports are automatically sent to developers.</p></td>
</tr>
<tr class="even">
<td data-colwidth="286"><p><code>isInternalVideoChatWindowEnabled</code></p></td>
<td data-colwidth="485"><p>Open video calls in an internal window instead of a browser when enabled.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="286"><p><code>isUpdatingEnabled</code></p></td>
<td data-colwidth="485"><p>Determines if the user is permitted to update the application.</p></td>
</tr>
<tr class="even">
<td data-colwidth="286"><p><code>doCheckForUpdatesOnStartup</code></p></td>
<td data-colwidth="485"><p>On direct installs, when <code>true</code>, the app automatically checks for updates at launch and every 24 hours while it stays open. When <code>false</code>, the app runs no automatic update checks. Store installs (Mac App Store, Microsoft Store, Snap, and Flatpak) run no automatic checks.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="286"><p><code>isMenuBarEnabled</code></p></td>
<td data-colwidth="485"><p>Windows and Linux only. When <code>true</code>, the menu bar is always visible. When <code>false</code>, the menu bar is hidden until the user presses <strong>Alt</strong>.</p></td>
</tr>
<tr class="even">
<td data-colwidth="286"><p><code>isTrayIconEnabled</code></p></td>
<td data-colwidth="485"><p>Toggles the visibility of the tray icon. It overrides <code>isMinimizeOnCloseEnabled</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="286"><p><code>isAddNewServersEnabled</code></p></td>
<td data-colwidth="485"><p>When <code>false</code>, the <em>Add Server</em> buttons and shortcuts are disabled.</p></td>
</tr>
<tr class="even">
<td data-colwidth="286"><p><code>isFlashFrameEnabled</code></p></td>
<td data-colwidth="485"><p>Enable flash frame notifications</p></td>
</tr>
<tr class="odd">
<td data-colwidth="286"><p><code>isMinimizeOnCloseEnabled</code></p></td>
<td data-colwidth="485"><p>If <code>true</code>, clicking <em>close (X)</em> minimizes the app to the taskbar.</p></td>
</tr>
<tr class="even">
<td data-colwidth="286"><p><code>isNotificationQuickReplyEnabled</code></p></td>
<td data-colwidth="485"><p>Windows and macOS only. When <code>false</code>, notifications don't include the inline reply field. The default is <code>true</code>.</p></td>
</tr>
<tr class="odd">
<td data-colwidth="286"><p><code>isContextMenuEnabled</code></p></td>
<td data-colwidth="485"><p>Locks the <strong>View</strong> → <strong>Right-click menu</strong> option. When <code>false</code>, right-clicking inside a workspace doesn't open the desktop app's right-click menu. When <code>true</code>, the menu is on. The default is <code>true</code>.</p>
<p>While this setting is in the file, the app applies it at every launch, and <strong>Right-click menu</strong> is disabled so users can't change it. Its check mark shows the value you set. The app doesn't save this value as the user's own choice. If you remove the entry, each user's earlier choice applies again.</p>
<p>The value can be <code>true</code>, <code>false</code>, <code>"true"</code>, or <code>"false"</code>, in any letter case. Any other value turns the menu off. When the menu is off, keyboard shortcuts for editing actions, such as cut, copy, and paste, still work.</p></td>
</tr>
</tbody>
</table>

------------------------------------------------------------------------

## Preset workspaces in Rocket.Chat desktop {#preset-workspaces-in-rocketchat-desktop}

You can add workspaces to the desktop app for your users with a `servers.json` file. When the app starts with no workspaces in the sidebar, it adds every workspace listed in the file. Users skip the **Connect to server** screen and go straight to the login screen of the first workspace.

### Create the servers.json file {#create-the-serversjson-file}

List each workspace as a name and URL pair. The name is the label users see in the sidebar.

```
{
  "Acme Workspace": "https://chat.acme.com",
  "Acme Partners": "https://partners.acme.com"
}
```

### Save the servers.json file {#save-the-serversjson-file}

Save the file in one of these folders:

<table data-bordercollapse="collapse" data-borderstyle="solid" width="771">
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<tbody>
<tr class="header">
<th data-colwidth="117"><p>Operating system</p></th>
<th data-colwidth="354"><p>Installation folder (all users)</p></th>
<th data-colwidth="300"><p>User data folder (one user)</p></th>
</tr>
&#10;<tr class="odd">
<td data-colwidth="117"><p>Windows</p></td>
<td data-colwidth="354"><p><code>C:\Program Files\Rocket.Chat\resources\</code></p></td>
<td data-colwidth="300"><p><code>C:\Users\&lt;username&gt;\AppData\Roaming\Rocket.Chat\</code></p></td>
</tr>
<tr class="even">
<td data-colwidth="117"><p>macOS</p></td>
<td data-colwidth="354"><p><code>/Library/Preferences/Rocket.Chat/</code><br />
or <code>/Applications/Rocket.Chat.app/Contents/Resources/</code></p></td>
<td data-colwidth="300"><p><code>~/Library/Application Support/Rocket.Chat/</code></p></td>
</tr>
<tr class="odd">
<td data-colwidth="117"><p>Linux</p></td>
<td data-colwidth="354"><p><code>/opt/Rocket.Chat/resources/</code></p></td>
<td data-colwidth="300"><p><code>~/.config/Rocket.Chat/</code></p></td>
</tr>
</tbody>
</table>

**Installation folder:** Bundle the file with the app when you deploy it. The app reads the file whenever the sidebar has no workspaces. On macOS, the app uses `/Library/Preferences/Rocket.Chat/servers.json` first if it exists.

**User data folder:** Use this folder to add workspaces after the app is installed. The app reads the file once, adds the workspaces, and then deletes the file.

The app reads `servers.json` only when the sidebar has no workspaces, for example, on first launch or after a user removes every workspace. Uninstalling the app doesn't remove the user's existing workspaces, so the file isn't read again after a reinstall unless the user data folder is also cleared.

### Limit users to preset workspaces {#lock-users-to-specific-workspaces}

To give users the workspaces you choose and hide the options to add others:

1.  Add the workspaces to `servers.json` in the installation folder.

2.  In `overridden-settings.json`, set `isAddNewServersEnabled` to `false`. See [Override settings in Rocket.Chat desktop](#override-settings-in-rocketchat-desktop).

The app then hides the *Add Server* buttons and shortcuts. This doesn't fully lock users to the preset workspaces:

- The app reads `servers.json` only when the sidebar has no workspaces. It doesn't remove or replace workspaces that users already have.

- Users can still add a workspace by opening a Rocket.Chat deep link and confirming the prompt.

After installing your desktop or mobile app, login to start using Rocket.Chat.
