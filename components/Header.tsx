"use client";

import Link from "next/link";
import Image from "next/image";
import ThemeSwitch from "./ThemeSwitch";
import { client } from "../sanity/lib/client";
import { urlFor } from "../sanity/lib/image";
import { useEffect, useRef, useState } from "react";

type DropdownItem = { title: string; url: string };
type NavLink = { title: string; url: string; dropdown?: DropdownItem[] };
type HeaderData = { logo: any; links: NavLink[] };

export default function Header() {
  const [headerData, setHeaderData] = useState<HeaderData | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const fetchHeader = async () => {
      const data = await client.fetch(`
        *[_type == "header"][0]{
          logo,
          links[]{ title, url, dropdown[]{ title, url } }
        }
      `);
      setHeaderData(data);
    };
    fetchHeader();
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, []);

  if (!headerData) return null;

  const getFinalUrl = (parentUrl: string, itemUrl: string) => {
    if (!itemUrl) return parentUrl || "/";
    if (itemUrl.startsWith("http")) return itemUrl;
    if (itemUrl.includes(".")) return `https://${itemUrl}`;
    return `${(parentUrl || "").replace(/\/$/, "")}/${itemUrl.replace(/^\//, "")}`;
  };

  const handleEnter = (index: number) => {
    // Clear any pending close timer and open immediately
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveDropdown(index);
  };

  const handleLeave = () => {
    // Start a 1 second timer to close the menu
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
      closeTimerRef.current = null;
    }, 500); // <-- keep visible for 500 ms after leaving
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
              <li
                key={index}
                className="relative"
                onMouseEnter={() => handleEnter(index)}
                onMouseLeave={handleLeave}
              >
                {link.dropdown && link.dropdown.length > 0 ? (
                  <>
                    <span className="cursor-pointer text-sm text-gray-800 dark:text-white px-4 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                      {link.title}
                    </span>

                    {/* attach same handlers to the dropdown so moving mouse between trigger and menu doesn't close it */}
                    <ul
                      onMouseEnter={() => handleEnter(index)}
                      onMouseLeave={handleLeave}
                      className={`absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 shadow-lg rounded-md transition-opacity duration-200 z-10 ${
                        activeDropdown === index ? "opacity-100 visible" : "opacity-0 invisible"
                      }`}
                    >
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
          <ThemeSwitch />
        </nav>
      </div>
    </header>
  );
}
