/**
 * Content-Security-Policy for the public site.
 *
 * Why no nonces: a nonce must be unique per request, which forces every page to
 * render dynamically. This site is fully static (CDN-cached, PageSpeed 100), so we
 * follow the Next.js "without nonces" guide and allow inline scripts from our own
 * origin only. The real protection comes from blocking every third-party origin,
 * plugins, framing and <base>/<form> hijacking.
 *
 * Vercel Web Analytics and Speed Insights load from and report to the same origin
 * (/_vercel/*), so 'self' covers them. If a third-party embed is ever added
 * (YouTube, Maps, a form provider), its origin must be added here on purpose.
 */
export function buildContentSecurityPolicy({ isDev }: { isDev: boolean }): string {
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    // 'unsafe-eval' only in development: React uses eval for debugging tools there.
    "script-src": ["'self'", "'unsafe-inline'", ...(isDev ? ["'unsafe-eval'"] : [])],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:"],
    "font-src": ["'self'"],
    "connect-src": ["'self'"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
    ...(isDev ? {} : { "upgrade-insecure-requests": [] }),
  };

  return Object.entries(directives)
    .map(([name, values]) => [name, ...values].join(" "))
    .join("; ");
}
