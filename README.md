# Orgmode Lynx -- Copy as Orgmode Link

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Firefox](https://img.shields.io/badge/Firefox-Extension-orange?logo=firefox)
![Chrome](https://img.shields.io/badge/Chrome-Extension-green?logo=googlechrome)
![Manifest Version](https://img.shields.io/badge/Manifest-V2%20%2F%20V3-green)
![Mozilla Add-on Version](https://img.shields.io/amo/v/orgmode-lynx)


A minimal browser extension for Firefox and Chromium-based browsers that lets you copy
the current page's URL and title as an [Org-mode](https://orgmode.org/) link, or send it
directly to Emacs via
[org-protocol](https://orgmode.org/worg/org-contrib/org-protocol.html).

![Screenshot with popup](/assets/Screenshot.png?raw=true "Screenshot with popup")

## Background

When using Orgmode, it is useful to capture links to web pages in the format:

```
[[https://orgmode.org/][Orgmode for GNU Emacs]]
```

This extension adds a toolbar button that opens a small popup with the current page's
URL and title and action buttons for copying to clipboard or sending them to Emacs via
`org-protocol`.

## Features

- Toolbar button popup with editable URL and title fields
- **copy** -- copies `[[url][title]]` to the clipboard
- **Org store-link** -- sends the link to Emacs via `org-protocol://store-link`
- Minimal permissions: requires only `activeTab` and `clipboardWrite`

### Platform notes

- **macOS limitation:** The `Org store-link` button relies on `org-protocol://` being
  registered as a custom URL scheme handler. On macOS, sandboxing restrictions prevent
  Firefox from triggering external URL scheme handlers from extensions. The **copy**
  button works, at least.
- Not tested at all on **Windows**.
- Not tested on **Edge** or **Brave**.

## Installation

The extension uses different manifest files for Firefox (Manifest V2) and Chrome
(Manifest V3). Follow the instructions for your browser.

### Firefox

This extension is
[published](https://addons.mozilla.org/en-US/firefox/addon/orgmode-lynx/) in the Firefox
addons registry so you can add it via [your extensions manager](about:addons).

#### Temporary (for development/testing)

1. Open Firefox and navigate to `about:debugging`.
2. Click **This Firefox** in the left sidebar.
3. Click **Load Temporary Add-on…**
4. Select the `manifest.json` file from `build/firefox`

The extension will remain active until Firefox is restarted.

#### Permanent (unsigned, requires Firefox Developer Edition or Nightly)

1. Open `about:config` and set `xpinstall.signatures.required` to `false`
2. Go to `about:addons` → the gear icon → **Install Add-on From File…**
3. Select the `manifest_firefox.json` (or a zipped `.xpi` package of the extension
   files)

### Chrome / Edge / Brave

#### Developer mode installation

1. Rename `manifest_chrome.json` to `manifest.json`
2. Open your browser and navigate to:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
   - Brave: `brave://extensions`
3. Enable **Developer mode** (toggle in the top right)
4. Click **Load unpacked**
5. Select the extension directory

**Note:** For a cleaner setup, you can maintain separate directories for Firefox and
Chrome builds. See the **Building** section below.

## Building

Run the included build script to create separate Firefox and Chrome builds:

```bash
chmod +x build.sh
./build.sh
```

This creates:
- `build/firefox/` -- Firefox-ready extension (Manifest V2)
- `build/chrome/` -- Chrome-ready extension (Manifest V3)

## Configuring org-protocol

For the **Org store-link** button to work, your browser must be allowed to open
`org-protocol://` URLs and hand them off to Emacs.

1. Set up org-protocol on your system

   Follow the [org-protocol installation guide](https://orgmode.org/worg/org-contrib/org-protocol.html)
   to register `org-protocol` as a system-level URL scheme handler pointing to `emacsclient`.

2. Allow org-protocol in your browser

#### Firefox

Firefox will prompt you the first time an `org-protocol://` URL is triggered. To
pre-configure it:

1. Navigate to `about:config` in Firefox.
2. Search for `network.protocol-handler.expose.org-protocol`.
3. If the preference does not exist, create it as a **Boolean** set to `false`. This
   tells Firefox to ask the OS to handle the scheme rather than treating it as unknown.

Alternatively, when Firefox shows the "This address uses a network protocol
(`org-protocol`) that Firefox doesn't recognize" dialog for the first time, choose your
`emacsclient` executable as the handler.

#### Chromium

Chromium-based browsers will prompt you the first time an external protocol is
triggered. Click **Open** when the dialog appears asking to open the link in an external
application.

## Usage

### Via Toolbar Button

1. Navigate to any web page.
2. Click the cat icon (it's supposed to be a lynx) toolbar button.
3. Edit the title or URL if needed.
4. Click **copy** to copy `[[url][title]]` to the clipboard, or **Org store-link** to
   send it to Emacs.

### Via Keyboard Shortcuts

The extension provides two keyboard shortcuts that work globally in Firefox:

| Shortcut       | Action                                     |
|----------------|--------------------------------------------|
| `Ctrl+Alt+L`   | Copy current page as Org link to clipboard |
| `Ctrl+Shift+L` | Store link via `org-protocol`              |

#### Customizing Shortcuts

To customize the keyboard shortcuts:

1. Navigate to `about:addons` in Firefox.
2. Click the gear icon ⚙️.
3. Select **Manage Extension Shortcuts**.
4. Find "Orgmode Lynx" and modify the shortcuts.

## Permissions

| Permission       | Reason                                                             |
|------------------|--------------------------------------------------------------------|
| `activeTab`      | Read the URL and title of the current tab when the popup is opened |
| `clipboardWrite` | Write the formatted link to the clipboard                          |

## Contributing

This is a personal little project, I don't expect anyone will use it. However, I'm open
to receive pull requests. Consider opening an issue first to discuss what you would like
to change.

## License

[MIT](https://choosealicense.com/licenses/MIT)

<!--  LocalWords:  Orgmode
 -->
