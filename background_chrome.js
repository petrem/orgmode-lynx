importScripts("common.js");

chrome.commands.onCommand.addListener((command) => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    const url = tab.url || "";
    const title = tab.title || "";

    if (command === "copy-org-link") {
      const text = formatOrgLink(url, title);
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: (textToCopy) => {
          navigator.clipboard.writeText(textToCopy);
        },
        args: [text]
      });
    } else if (command === "store-org-link") {
      const protocolUrl = formatStoreLinkUrl(url, title);
      chrome.tabs.update(tab.id, { url: protocolUrl });
    }
  });
});
