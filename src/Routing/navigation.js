export function navigateTo(href) {
  if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("http")) return;

  if (window.location.pathname !== href) {
    window.history.pushState({}, "", href);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }
}

export function handleInternalLink(event, href) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) return;

  event.preventDefault();
  navigateTo(href);
}
