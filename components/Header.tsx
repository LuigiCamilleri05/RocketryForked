// components/Header.tsx
import Link from "next/link";
import Image from "next/image";
import ThemeSwitch from "./ThemeSwitch"; // keep this as a client component
import { client } from "../sanity/lib/client";
import { urlFor } from "../sanity/lib/image";
import HeaderClient from "./HeaderClient";

type DropdownItem = { title: string; url: string };
type NavLink = { title: string; url: string; dropdown?: DropdownItem[] };
type HeaderData = { logo: any; links: NavLink[] };

export default async function Header() {
  const headerData: HeaderData | null = await client.fetch(`
    *[_type == "header"][0]{
      logo,
      links[]{ title, url, dropdown[]{ title, url } }
    }
  `);

  if (!headerData) return null;

  // Precompute logo URL on the server and pass as a string to the client component
  const logoUrl = headerData.logo ? urlFor(headerData.logo).url() : "/logo.png";

  return (
    <header className="bg-white dark:bg-black shadow-sm dark:border-b dark:border-gray-800">
      <div className="container mx-auto px-4 py-4">
        {/* HeaderClient is a client component that handles interactivity (hamburger/menu state) */}
        <HeaderClient logoUrl={logoUrl} links={headerData.links} />
      </div>
    </header>
  );
}
