// Public URLs from the previous WordPress site (inventory: docs/site-sources.md) and where
// each one lives now. Kept as data so next.config.ts and the tests read the same list.
// Template filler from that theme (/careers, /testimonials, /sample-page,
// /5-reasons-to-purchase-desktop-computers) is intentionally left out: a 404 lets Google drop it.

export type LegacyRedirect = Readonly<{ source: string; destination: string; permanent: true }>;

const redirect = (source: string, destination: string): LegacyRedirect => ({ source, destination, permanent: true });

export const legacyRedirects: readonly LegacyRedirect[] = [
  // Service pages.
  redirect("/identidad-visual", "/servicios#marca"),
  redirect("/diseno-de-packaging", "/servicios#marca"),
  redirect("/social-media", "/servicios#comunicacion"),
  redirect("/diseno-de-flyers", "/servicios#comunicacion"),
  redirect("/desarrollo-web", "/servicios#digital"),
  // English pages of the theme.
  redirect("/about-us", "/nosotros"),
  redirect("/services", "/servicios"),
  redirect("/contact", "/contacto"),
  // Blog: the owner's three articles, rewritten with new titles (2026-11-21).
  redirect("/marketing-de-afiliados-en-2025-el-poder-de-conectar-desde-lo-humano-y-lo-digital", "/blog/marketing-de-afiliados-humano-y-digital"),
  redirect("/branding-para-empresas-claves-para-construir-una-identidad-de-marca-solida", "/blog/branding-para-empresas-identidad-de-marca"),
  redirect("/psicologia-y-marketing-como-entender-la-mente-del-consumidor-para-vender-mas", "/blog/psicologia-del-consumidor-marketing"),
  // Blog: articles not migrated yet. They point to the blog until the owner decides whether
  // to rewrite them; a rewritten article only needs its destination changed here.
  redirect("/el-futuro-del-seo-en-2025-tendencias-clave-y-estrategias-para-dominar", "/blog"),
  redirect("/el-poder-secreto-de-los-colores-como-atraer-y-convertir-clientes", "/blog"),
  redirect("/inteligencia-artificial-y-marketing-digital-herramientas-que-estan-cambiando-el-juego", "/blog"),
  redirect("/neuromarketing-en-accion-como-influir-en-las-decisiones-de-compra", "/blog"),
  // Blog index, feed and sitemap.
  redirect("/noticias", "/blog"),
  redirect("/feed", "/blog"),
  redirect("/wp-sitemap.xml", "/sitemap.xml"),
];
