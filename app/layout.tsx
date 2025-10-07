import { client } from "../sanity/lib/client";
import { urlFor } from "../sanity/lib/image";
import { ThemeProvider } from "next-themes";
import "styles/globals.css";

export const revalidate = 60; // revalidate every 60s

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Fetch your tab document
  const tab = await client.fetch(`*[_type == "tab"][0]{ title, tabTitle, favicon }`);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>{tab?.tabTitle || "Un Rocketry"}</title>
        {tab?.favicon && (
          <link
            rel="icon"
            href={urlFor(tab.favicon).width(64).height(64).url()}
            type="image/png"
          />
        )}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white dark:bg-black min-h-screen">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
