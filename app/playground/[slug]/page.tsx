import { notFound } from "next/navigation";

import type { Metadata } from "next";

import Breadcrumb from "@components/Breadcrumb";

import { playgroundApps } from "@lib/data/playground";
import { profile, SITE_URL } from "@lib/data/profile";
import { findEmbedApp, getEmbedSlugs } from "@lib/playground";

const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getEmbedSlugs(playgroundApps).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const app = findEmbedApp(playgroundApps, slug);

  if (!app) {
    return { title: "Not found" };
  }

  const url = `${SITE_URL}/playground/${app.slug}`;
  const metadata: Metadata = {
    title: app.title,
    description: app.description,
    alternates: { canonical: url },
  };

  // Without a picture of its own, a page shares as the site's card.
  if (!app.shareImage) {
    return metadata;
  }

  const card = {
    title: app.title,
    description: app.description,
    images: [{ url: app.shareImage, ...SHARE_IMAGE_SIZE, alt: app.title }],
  };

  return {
    ...metadata,
    openGraph: { ...card, url, siteName: profile.name, type: "website", locale: "en_US" },
    twitter: { ...card, card: "summary_large_image" },
  };
}

export default async function PlaygroundAppPage({ params }: PageProps) {
  const { slug } = await params;
  const app = findEmbedApp(playgroundApps, slug);

  if (!app) {
    notFound();
  }

  return (
    <div className="flex min-h-[70vh] w-full flex-col gap-4 px-4 py-10 sm:py-16">
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 pr-12 text-sm sm:pr-0">
        <Breadcrumb
          trail={[
            { label: "Home", href: "/" },
            { label: "Playground", href: "/playground" },
            { label: app.title },
          ]}
        />
        <a
          href={app.href}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-dim hover:text-ink"
        >
          Open in new tab ↗
        </a>
      </div>

      <h1 className="mx-auto w-full max-w-4xl font-display text-xl font-bold">{app.title}</h1>

      <iframe
        src={app.href}
        title={app.title}
        className="h-[75vh] w-full border border-line"
        sandbox="allow-scripts allow-same-origin allow-forms"
      />
    </div>
  );
}
