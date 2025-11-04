import Head from "next/head";
import * as React from "react";
export interface SeoData {
  title: string;
  description: string;
  url: string;
}
export interface SeoProps {
  readonly data: Readonly<SeoData>;
}
export function Seo({ data }: SeoProps) {
  const { title, description, url } = data;
  return (
    <Head>
      <title>Mbi-Nextjs</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
    </Head>
  );
}
