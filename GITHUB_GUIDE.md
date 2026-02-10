# GitHub Repository Setup Guide

Your repo is already created and pushed! Here's what to do next.

## Your Repo URL
https://github.com/gregfitzgerald/copy-download-path

---

## Recommended GitHub Settings

### 1. Add a Description and Topics

Go to your repo page and click the ⚙️ gear icon next to "About" (right sidebar).

**Description:**
```
Chrome/Edge extension to copy the most recent download's file path to clipboard
```

**Website:** (leave blank for now, add Chrome Web Store link after publishing)

**Topics** (click "Add topics"):
```
chrome-extension
edge-extension
browser-extension
clipboard
downloads
productivity
```

Topics help people discover your extension when searching GitHub.

### 2. Choose a License Display

The LICENSE file is already in the repo, but make sure it shows up:
- Go to repo → Insights → Community Standards
- License should show "MIT" ✓

---

## Optional: Add a Release

Releases make it easy for people to download a specific version.

1. Go to your repo → **Releases** (right sidebar) → **Create a new release**
2. Click **Choose a tag** → type `v1.1` → **Create new tag**
3. **Release title:** `v1.1 - Initial Release`
4. **Description:**
```
Initial public release of Copy Download Path.

Features:
- Click toolbar icon to copy most recent download's file path
- Visual feedback with green ✓ badge on success
- Works with Chrome and Edge

Installation:
1. Download the ZIP below
2. Extract it
3. Go to chrome://extensions
4. Enable Developer mode
5. Click "Load unpacked" and select the extracted folder
```
5. **Attach the ZIP file:**
   ```bash
   cd ~/clawd-assistant/extensions/copy-download-path
   zip -r copy-download-path-v1.1.zip . -x "*.git*" -x "*.md" -x "*.zip"
   ```
   Then drag `copy-download-path-v1.1.zip` into the release form.

6. Click **Publish release**

---

## If You Make Changes Later

### Editing Files on GitHub (Web Interface)

1. Navigate to the file
2. Click the pencil icon (✏️) to edit
3. Make changes
4. Scroll down to "Commit changes"
5. Add a commit message describing what you changed
6. Click "Commit changes"

### Syncing Local Changes

If you edit files locally (in WSL), push them to GitHub:

```bash
cd ~/clawd-assistant/extensions/copy-download-path
git add .
git commit -m "Description of what you changed"
git push
```

---

## Understanding the Files

| File | What It's For | Edit on GitHub? |
|------|---------------|-----------------|
| `README.md` | Main documentation, shows on repo homepage | ✅ Yes, freely |
| `LICENSE` | Legal stuff, don't change | ❌ No |
| `CHROME_WEB_STORE.md` | Instructions for you, not for users | Can delete after publishing |
| `GITHUB_GUIDE.md` | This file! Instructions for you | Can delete after setup |
| `manifest.json` | Extension config | Only to bump version |
| `background.js` | Main code | Only if fixing bugs |
| `offscreen.*` | Clipboard helper | Rarely |
| `icon*.png` | Icons | Only if you want new design |

---

## Quick Reference: Common Git Commands

```bash
# See what files have changed
git status

# See the actual changes
git diff

# Stage all changes for commit
git add .

# Commit with a message
git commit -m "Your message here"

# Push to GitHub
git push

# Pull latest from GitHub (if you edited on web)
git pull
```

---

## After Chrome Web Store Approval

1. Get your Chrome Web Store URL (looks like `https://chrome.google.com/webstore/detail/copy-download-path/abcdefgh...`)
2. Edit README.md on GitHub
3. Replace "Coming soon" under Installation with the actual link
4. Update the "Website" field in repo settings to point to the store listing
