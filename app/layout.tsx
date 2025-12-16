import { Metadata } from "next";
import { client } from "../sanity/lib/client";
import { urlFor } from "../sanity/lib/image";

import "styles/globals.css";

export const revalidate = 60; // revalidate every 60s

export async function generateMetadata(): Promise<Metadata> {
  const tab = await client.fetch(`*[_type == "tab"][0]{ title, tabTitle, favicon }`);
  
  return {
    title: {
      default: tab?.tabTitle || "UM Rocketry",
      template: "%s | UM Rocketry",
    },
    description: "University of Malta Rocketry Team - Designing, building, and launching high-powered rockets for aerospace competitions and research.",
    keywords: ["UM Rocketry", "University of Malta", "Rocketry", "Aerospace", "Engineering", "STEM", "Malta"],
    authors: [{ name: "UM Rocketry Team" }],
    icons: tab?.favicon ? {
      icon: urlFor(tab.favicon).width(64).height(64).url(),
    } : undefined,
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "UM Rocketry",
    },
    twitter: {
      card: "summary_large_image",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
