/**
 * Copy Download Path - Background Service Worker
 * 
 * This is the main logic for the extension. When the user clicks the
 * toolbar icon, we:
 * 1. Query Chrome's downloads API for the most recent download
 * 2. Get its local file path
 * 3. Copy that path to the clipboard via an offscreen document
 * 4. Show a badge to confirm success/failure
 */

/**
 * Handle toolbar icon click
 * The 'tab' parameter is provided by Chrome but we don't need it
 * since we're just accessing downloads, not the current page.
 */
chrome.action.onClicked.addListener(async (tab) => {
  try {
    // Query for the single most recent download, sorted by start time descending
    const downloads = await chrome.downloads.search({
      limit: 1,
      orderBy: ["-startTime"]
    });

    // No downloads found - show error badge
    if (downloads.length === 0) {
      showBadge("!", "#f44336"); // Red
      return;
    }

    const download = downloads[0];
    
    // Download exists but has no filename (might still be in progress)
    if (!download.filename) {
      showBadge("!", "#f44336"); // Red
      return;
    }

    // Copy the full file path to clipboard
    // Example path: "C:\Users\Greg\Downloads\file.pdf"
    await copyToClipboard(download.filename);
    
    // Success! Show green checkmark badge
    showBadge("✓", "#4caf50"); // Green
    
  } catch (error) {
    // Something went wrong - log it and show error badge
    console.error("Copy Download Path error:", error);
    showBadge("!", "#f44336"); // Red
  }
});

/**
 * Copy text to clipboard using an offscreen document.
 * 
 * Why offscreen? In Manifest V3, the background script runs as a
 * service worker which doesn't have access to the DOM or clipboard.
 * The workaround is to create a temporary offscreen document that
 * CAN access the clipboard, send it the text, and let it do the copy.
 * 
 * @param {string} text - The text to copy to clipboard
 */
async function copyToClipboard(text) {
  // Try to create the offscreen document
  // It might already exist if user clicks rapidly, so we handle that error
  try {
    await chrome.offscreen.createDocument({
      url: "offscreen.html",
      reasons: ["CLIPBOARD"],
      justification: "Copy download path to clipboard"
    });
  } catch (e) {
    // "Only a single offscreen document may be created" - that's fine
    if (!e.message.includes("already exists")) {
      throw e;
    }
  }

  // Send the text to the offscreen document to perform the copy
  await chrome.runtime.sendMessage({
    action: "copy",
    text: text
  });
  
  // Clean up - close the offscreen document
  // We ignore errors here because the document might already be closed
  try {
    await chrome.offscreen.closeDocument();
  } catch (e) {
    // Ignore - document might already be closed
  }
}

/**
 * Show a badge on the extension icon with text and color.
 * The badge automatically clears after 2 seconds.
 * 
 * @param {string} text - Badge text (keep it short! 1-2 chars max)
 * @param {string} color - Background color as hex (e.g., "#4caf50")
 */
function showBadge(text, color) {
  chrome.action.setBadgeText({ text: text });
  chrome.action.setBadgeBackgroundColor({ color: color });
  
  // Clear the badge after 2 seconds so it doesn't stay forever
  setTimeout(() => {
    chrome.action.setBadgeText({ text: "" });
  }, 2000);
}
