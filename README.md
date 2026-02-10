# Copy Download Path

A minimal Chrome/Edge extension that copies the file path of your most recent download to the clipboard with one click.

![Demo](https://img.shields.io/badge/version-1.1-blue) ![License](https://img.shields.io/badge/license-MIT-green)

## The Problem

Chrome's download menu gives you these options:
- ✅ Open file
- ✅ Show in folder
- ✅ Copy download link
- ❌ **Copy file path** ← missing!

This extension adds that missing functionality.

## Installation

### Option 1: Chrome Web Store
*Coming soon*

### Option 2: Load Unpacked (Developer Mode)

1. Download or clone this repository
2. Open Chrome/Edge and navigate to:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
3. Enable **Developer mode** (toggle in top right)
4. Click **Load unpacked**
5. Select the folder containing these files

## Usage

1. Download any file in Chrome/Edge
2. Click the extension icon in your toolbar
3. **Green ✓ badge** = path copied successfully
4. **Red ! badge** = error (no recent downloads)
5. Paste with `Ctrl+V`

### Example Output

```
C:\Users\Greg\Downloads\document.pdf
```

## Files

| File | Purpose |
|------|---------|
| `manifest.json` | Extension configuration and permissions |
| `background.js` | Main logic - handles icon click, fetches download, copies to clipboard |
| `offscreen.html/js` | Helper for clipboard access (required in Manifest V3) |
| `icon*.png` | Toolbar icons at various sizes |

## Permissions Explained

This extension requests minimal permissions:

| Permission | Why It's Needed |
|------------|-----------------|
| `downloads` | Read your download history to get the most recent file's path |
| `clipboardWrite` | Write the file path to your clipboard |
| `offscreen` | Technical requirement - service workers can't access clipboard directly, so we use an offscreen document |

**This extension does NOT:**
- Collect any data
- Make network requests
- Track usage
- Access your browsing history

## How It Works

1. You click the extension icon
2. Extension queries Chrome's download API for the most recent download
3. Gets the `filename` property (full local path)
4. Creates a temporary offscreen document to access the clipboard
5. Copies the path to clipboard
6. Shows a green badge for 2 seconds to confirm

## Building from Source

No build step required! This is vanilla JavaScript that Chrome runs directly.

To create a ZIP for Chrome Web Store submission:
```bash
zip -r copy-download-path.zip . -x "*.git*" -x "*.md" -x "*.zip"
```

## Contributing

Issues and pull requests welcome! This is a simple extension, but suggestions for improvements are appreciated.

## License

MIT License - see [LICENSE](LICENSE) for details.

## Author

Greg Fitzgerald ([@gregfitzgerald](https://github.com/gregfitzgerald))
