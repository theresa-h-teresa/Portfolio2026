// Sends an event to Google Analytics through the Google tag set up in index.html.
// Off teresafang.net the tag isn't loaded, so events just collect in dataLayer and go nowhere.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function track(event: string, params: Record<string, string | number> = {}) {
  try {
    window.gtag?.('event', event, params)
  } catch {
    // Analytics must never break the site.
  }
}
