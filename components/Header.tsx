// components/Header.tsx
import Link from "next/link";
import Image from "next/image";
import ThemeSwitch from "./ThemeSwitch"; // keep this as a client component
import { client } from "../sanity/lib/client";
import { urlFor } from "../sanity/lib/image";

type DropdownItem = { title: string; url: string };
type NavLink = { title: string; url: string; dropdown?: DropdownItem[] };
type HeaderData = { logo: any; links: NavLink[] };

export default async function Header() {
  // Server-side fetch from Sanity
  const headerData: HeaderData | null = await client.fetch(`
    *[_type == "header"][0]{
      logo,
      links[]{ title, url, dropdown[]{ title, url } }
    }
  `);

  if (!headerData) return null;

  const getFinalUrl = (parentUrl: string, itemUrl: string) => {
    if (!itemUrl) return parentUrl || "/";
    if (itemUrl.startsWith("http")) return itemUrl;
    if (itemUrl.includes(".")) return `https://${itemUrl}`;
    return `${(parentUrl || "").replace(/\/$/, "")}/${itemUrl.replace(/^\//, "")}`;
  };

  return (
    <header className="bg-white dark:bg-black shadow-sm dark:border-b dark:border-gray-800">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/">
          <Image
            src={urlFor(headerData.logo).url()}
            alt="UM Rocketry Logo"
            width={70}
            height={70}
          />
        </Link>

        <nav className="flex items-center">
          <ul className="flex space-x-2 mr-2">
            {headerData.links.map((link, index) => (
              <li key={index} className="relative group">
                {link.dropdown && link.dropdown.length > 0 ? (
                  <>
                    <span className="cursor-pointer text-sm text-gray-800 dark:text-white px-4 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                      {link.title}
                    </span>
                    <ul className="absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-200 z-10">
                      {link.dropdown.map((item, idx) => (
                        <li key={idx}>
                          <Link
                            href={getFinalUrl(link.url, item.url)}
                            className="block px-4 py-2 text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            {item.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    href={
                      link.url && (link.url.startsWith("http") || link.url.includes("."))
                        ? link.url.startsWith("http")
                          ? link.url
                          : `https://${link.url}`
                        : link.url || "/"
                    }
                    className="text-sm text-gray-800 dark:text-white px-4 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    {link.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          {/* Keep ThemeSwitch as a client component */}
          <ThemeSwitch />
        </nav>
      </div>
    </header>
  );
}
