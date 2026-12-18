// Sends conversion events to Meta Pixel / Google Analytics if they are installed on the page.
// Safe to call when neither is present.
export function track(name, params = {}) {
  try {
    if (typeof window.fbq === 'function') window.fbq('track', 'Lead', { content_name: params.topic, ...params });
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: name, ...params });
  } catch {
    /* tracking must never break the page */
  }
}
