# Publishing to Chrome Web Store

## One-Time Setup (First Extension Ever)

### 1. Register as a Developer
- Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
- Sign in with your Google account
- Pay the **one-time $5 registration fee**
- Accept the developer agreement

### 2. Verify Your Identity (Required since 2021)
- Google requires identity verification for new developers
- You'll need to provide a valid government ID
- This helps prevent spam/malware extensions

---

## Preparing Your Extension for Submission

### 1. Create Promotional Assets

You'll need these images:

| Asset | Size | Purpose |
|-------|------|---------|
| Icon | 128x128 px | Store listing icon (already have this) |
| Small promo tile | 440x280 px | Store search results |
| Marquee promo tile | 1400x560 px | Featured section (optional) |
| Screenshots | 1280x800 or 640x400 | Show the extension in action |

**Screenshots to take:**
1. The downloads panel with a file downloaded
2. The extension icon in the toolbar
3. The green checkmark badge appearing after click
4. A text editor showing the pasted path

### 2. Create a ZIP File

```bash
cd ~/clawd-assistant/extensions/copy-download-path
zip -r copy-download-path.zip . -x "*.git*" -x "*.md" -x "*.zip"
```

The ZIP should contain:
- manifest.json
- background.js
- offscreen.html
- offscreen.js
- icon16.png, icon48.png, icon128.png

### 3. Write Store Listing Copy

**Short description (132 characters max):**
```
Copy the file path of your most recent download to clipboard with one click. Simple and fast.
```

**Detailed description:**
```
Ever needed to quickly get the full file path of something you just downloaded?

Chrome lets you "Show in folder" or "Copy download link" but there's no option to copy the actual file path. This extension fills that gap.

HOW TO USE:
1. Download any file
2. Click the extension icon in your toolbar
3. Green ✓ = path copied!
4. Paste anywhere with Ctrl+V

The copied path looks like:
C:\Users\YourName\Downloads\filename.pdf

FEATURES:
• One-click operation
• Visual feedback (green badge)
• Works with any file type
• Minimal permissions
• No tracking, no analytics

PERMISSIONS EXPLAINED:
• downloads - Read your download history to get file paths
• clipboardWrite - Write the path to your clipboard
• offscreen - Technical requirement for clipboard access in modern Chrome

Questions or issues? Visit the GitHub repo linked below.
```

---

## Submission Process

### 1. Upload the ZIP
- Go to Developer Dashboard → Items → Add new item
- Upload your ZIP file
- Chrome validates the manifest automatically

### 2. Fill in Store Listing
- **Language:** English
- **Title:** Copy Download Path
- **Summary:** (short description above)
- **Description:** (detailed description above)
- **Category:** Productivity
- **Upload icons and screenshots**

### 3. Privacy Practices
You'll need to answer:
- **Single purpose description:** "Copies the file path of the most recent download to the clipboard when the user clicks the extension icon."
- **Data usage:** This extension does NOT collect any user data
- **Remote code:** No
- **Privacy policy:** Not required for extensions that don't collect data, but you can link to GitHub repo

### 4. Distribution
- **Visibility:** Public
- **Regions:** All regions (unless you have a reason to restrict)

### 5. Submit for Review
- Click "Submit for review"
- **Review time:** Usually 1-3 business days for simple extensions
- You'll get an email when approved (or if changes needed)

---

## After Approval

- Your extension gets a Chrome Web Store URL
- Update README.md with the install link
- Share it!

---

## Updating the Extension Later

1. Increment `version` in manifest.json (e.g., "1.0" → "1.1")
2. Create new ZIP
3. Go to Developer Dashboard → Your extension → Package → Upload new package
4. Submit for review again

---

## Cost Summary

- **$5** one-time developer registration (lifetime)
- **Free** to publish unlimited extensions after that
