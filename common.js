function formatOrgLink(url, title) {
  return `[[${url}][${title}]]`;
}

function formatStoreLinkUrl(url, title) {
  const params = new URLSearchParams({ url, title });
  return `org-protocol://store-link?${params}`;
}
