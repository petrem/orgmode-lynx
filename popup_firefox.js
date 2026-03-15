const titleInput = document.getElementById("title");
const urlInput = document.getElementById("url");
const copyBtn = document.getElementById("copy-btn");
const storeLinkBtn = document.getElementById("store-link-btn");
const statusElem = document.getElementById("status");

browser.tabs.query({ active: true, currentWindow: true }).then((tabs) => {
  const tab = tabs[0];
  titleInput.value = tab.title || "";
  urlInput.value = tab.url || "";
});

storeLinkBtn.addEventListener("click", () => {
  const title = titleInput.value;
  const url = urlInput.value;
  window.location.href = formatStoreLinkUrl(url, title);
});

copyBtn.addEventListener("click", () => {
  const title = titleInput.value;
  const url = urlInput.value;
  const text = formatOrgLink(url, title);

  navigator.clipboard.writeText(text).then(() => {
    statusElem.textContent = "Copied!";
    setTimeout(() => {
      statusElem.textContent = "";
    }, 2000);
  });
});
