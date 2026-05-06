// Open COSMOS in a new tab when the toolbar icon is clicked.
chrome.action.onClicked.addListener(() => {
  const url = chrome.runtime.getURL('index.html');
  // Reuse existing tab if already open
  chrome.tabs.query({ url }, (tabs) => {
    if (tabs && tabs.length > 0) {
      chrome.tabs.update(tabs[0].id, { active: true });
      chrome.windows.update(tabs[0].windowId, { focused: true });
    } else {
      chrome.tabs.create({ url });
    }
  });
});
