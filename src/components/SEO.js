// src/components/SEO.js
import React from "react";
import { Helmet } from "react-helmet";

export default function SEO({
  title,
  description,
  keywords,
  url,
  image,
  type = "website",
  schema,
  lang = "en",
  canonical,
  themeColor = "#000000",
}) {
  const rawTitle =
    typeof title === "string" && title.trim()
      ? title.trim()
      : "Helix Conferences";
  const safeTitle =
    rawTitle.length > 60
      ? `${rawTitle.substring(0, 57).replace(/\\s+\\S*$/, "").trimEnd()}...`
      : rawTitle;
  const pageUrl = url || canonical;
  const canonicalUrl = canonical || url;

  return (
    <Helmet>
      {/* HTML Language */}
      <html lang={lang} />

      {/* Standard Meta */}
      <title>{safeTitle}</title>
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content="index, follow" />
      <meta name="theme-color" content={themeColor} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />

      {/* Canonical URL */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      {pageUrl && <meta property="og:url" content={pageUrl} />}
      <meta property="og:site_name" content="Helix Conferences" />
      <meta property="og:title" content={safeTitle} />
      {description && <meta property="og:description" content={description} />}
      {image && <meta property="og:image" content={image} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      {pageUrl && <meta name="twitter:url" content={pageUrl} />}
      <meta name="twitter:title" content={safeTitle} />
      {description && <meta name="twitter:description" content={description} />}
      {image && <meta name="twitter:image" content={image} />}

      {/* Schema.org JSON-LD */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema, null, 2)}
        </script>
      )}
    </Helmet>
  );
}
