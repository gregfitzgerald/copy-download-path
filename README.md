# Copy Download Path

A simple Chrome/Edge extension that copies the most recent download's file path to your clipboard with one click.

## Installation

### From Source (Developer Mode)
1. Clone this repository
2. Open Chrome/Edge and go to `chrome://extensions` or `edge://extensions`
3. Enable "Developer mode" (top right)
4. Click "Load unpacked"
5. Select the cloned folder

### From Chrome Web Store
*Coming soon*

## Usage

1. Download a file in Chrome/Edge
2. Click the extension icon in the toolbar
3. Green ✓ badge = path copied to clipboard
4. Paste anywhere (Ctrl+V)

## Why?

Chrome's download menu lets you "Show in folder" or "Copy download link" but there's no native option to copy the file's local path. This extension fills that gap.

## Permissions

- **downloads** - Read download history to get the file path
- **clipboardWrite** - Write the path to your clipboard
- **offscreen** - Required for clipboard access in Manifest V3

## License

MIT License - see [LICENSE](LICENSE)
