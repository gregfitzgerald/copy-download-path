/**
 * Copy Download Path - Offscreen Document Script
 * 
 * This script runs in an offscreen document (offscreen.html) which has
 * access to the DOM and clipboard APIs that service workers don't have.
 * 
 * The background script creates this document temporarily, sends it text
 * to copy, and then closes it.
 */

/**
 * Listen for messages from the background service worker.
 * When we receive a "copy" action, we copy the provided text to clipboard.
 */
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "copy") {
    // Create a temporary textarea element to hold the text
    // This is the classic clipboard copy technique that works everywhere
    const textarea = document.createElement("textarea");
    textarea.value = message.text;
    document.body.appendChild(textarea);
    
    // Select all text in the textarea
    textarea.select();
    
    try {
      // Execute the copy command
      // This copies the selected text to the system clipboard
      document.execCommand("copy");
      sendResponse({ success: true });
    } catch (err) {
      console.error("Clipboard copy failed:", err);
      sendResponse({ success: false, error: err.message });
    } finally {
      // Clean up - remove the textarea from the DOM
      document.body.removeChild(textarea);
    }
  }
  
  // Return true to indicate we'll call sendResponse asynchronously
  // (even though in this case it's synchronous, it's good practice)
  return true;
});
