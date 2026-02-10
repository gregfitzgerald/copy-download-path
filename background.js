// Copy most recent download path when toolbar icon is clicked

chrome.action.onClicked.addListener(async (tab) => {
  try {
    // Get the most recent download
    const downloads = await chrome.downloads.search({
      limit: 1,
      orderBy: ["-startTime"]
    });

    if (downloads.length === 0) {
      showBadge("!", "#f44336"); // Red for error
      return;
    }

    const download = downloads[0];
    
    if (!download.filename) {
      showBadge("!", "#f44336");
      return;
    }

    // Copy to clipboard
    await copyToClipboard(download.filename);
    
    // Show green checkmark badge
    showBadge("✓", "#4caf50");
    
  } catch (error) {
    console.error("Error:", error);
    showBadge("!", "#f44336");
  }
});

async function copyToClipboard(text) {
  try {
    await chrome.offscreen.createDocument({
      url: "offscreen.html",
      reasons: ["CLIPBOARD"],
      justification: "Copy download path to clipboard"
    });
  } catch (e) {
    if (!e.message.includes("already exists")) {
      throw e;
    }
  }

  await chrome.runtime.sendMessage({
    action: "copy",
    text: text
  });
  
  try {
    await chrome.offscreen.closeDocument();
  } catch (e) {}
}

function showBadge(text, color) {
  chrome.action.setBadgeText({ text: text });
  chrome.action.setBadgeBackgroundColor({ color: color });
  
  // Clear badge after 2 seconds
  setTimeout(() => {
    chrome.action.setBadgeText({ text: "" });
  }, 2000);
}
