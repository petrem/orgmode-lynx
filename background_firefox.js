browser.commands.onCommand.addListener((command) => {
  browser.tabs.query({ active: true, currentWindow: true }).then((tabs) => {
    const tab = tabs[0];
    const url = tab.url || "";
    const title = tab.title || "";

    if (command === "copy-org-link") {
      const text = formatOrgLink(url, title);
      navigator.clipboard.writeText(text);
    } else if (command === "store-org-link") {
      const protocolUrl = formatStoreLinkUrl(url, title);
      browser.tabs.update(tab.id, { url: protocolUrl });
    }
  });
});
