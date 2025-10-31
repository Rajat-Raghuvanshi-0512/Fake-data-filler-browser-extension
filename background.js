// background.js

// Create the right-click menu when the extension is installed
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "fakeFillerFill",
    title: "Fill with Fake Data",
    contexts: ["editable"], // shows only when right-clicking in inputs/textareas/selects
  });
});

// Listen for clicks on that context menu
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === "fakeFillerFill" && tab?.id) {
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["content-filler.js"],
      });
    } catch (err) {
      console.error("FakeFiller: failed to run filler script", err);
    }
  }
});
