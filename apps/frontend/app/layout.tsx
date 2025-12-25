import type { BaseLayoutProps } from "@/src/shared/types/base-component-props";
import type { Metadata } from "next";

import Providers from "@/src/components/provider/Providers";

import { bebasNewPro } from "@/src/assets/fonts/bebas-new-pro";
import { cinematografica } from "@/src/assets/fonts/cinematografica";
import { APP } from "@/src/configs/app.config";

import "@/apps/frontend/src/assets/styles/index.scss";
import clsx from "clsx";

export const metadata: Metadata = {
  title: {
    default: APP.fullTitle,
    template: `%s | ${APP.fullTitle}`,
  },
  description: APP.description,
  keywords: [
    "frontend developer",
    "fullstack developer",
    "web developer",

    "сайт-портфолио",
    "портфолио",
    "portfolio",
    "personal website",
    "professional projects",
    "development",
    "web development",
    "programming",
    "software engineering",
    "web design",
    "responsive design",
    "UI/UX",
    "animations",
    "accessibility",
    "performance optimization",

    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "CSS",
    "HTML",
    "Node.js",
    "NestJS",
    "Prisma",
    "PostgreSQL",
  ],
  authors: [{ name: APP.author, url: APP.url }],
  creator: APP.url,
  publisher: APP.url,
  openGraph: {
    type: "website",
    url: process.env.NEXT_PUBLIC_CLIENT_URL,
    title: APP.title,
    siteName: APP.name,
    description: APP.description,
    images: [
      {
        url: "/images/og/main-og.png",
        width: 1200,
        height: 630,
        alt: `${APP.fullTitle} Preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: APP.title,
    site: APP.name,
    description: APP.description,
    images: [
      {
        url: "/images/og/main-og.png",
        width: 1200,
        height: 630,
        alt: `${APP.fullTitle} Preview`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    noimageindex: false,
    notranslate: false,
    nosnippet: false,
    noarchive: false,
    nocache: false,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  category: APP.category,
};

export default function RootLayout({ children }: BaseLayoutProps) {
  return (
    <html lang="en">
      <body className={clsx(cinematografica.variable, bebasNewPro.variable)}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
