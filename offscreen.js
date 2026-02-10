// Handle clipboard operations for the service worker

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "copy") {
    // Use execCommand which is more reliable in offscreen documents
    const textarea = document.createElement("textarea");
    textarea.value = message.text;
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
      document.execCommand("copy");
      sendResponse({ success: true });
    } catch (err) {
      sendResponse({ success: false, error: err.message });
    } finally {
      document.body.removeChild(textarea);
    }
  }
  return true;
});
