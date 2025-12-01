"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from 'next/navigation';
import Link from "next/link";
import Image from "next/image";

type DropdownItem = { title: string; url: string };
type NavLink = { title: string; url: string; dropdown?: DropdownItem[] };

export default function HeaderClient({
  logoUrl,
  links,
}: {
  logoUrl: string;
  links: NavLink[];
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(null);
  const pathname = usePathname() || "/";

  useEffect(() => {
    // Close mobile menu when resizing to desktop
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
        setOpenDropdownIndex(null);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getFinalUrl = (parentUrl: string | undefined, itemUrl: string | undefined) => {
    if (!itemUrl) return parentUrl || "/";
    if (itemUrl.startsWith("http")) return itemUrl;
    if (itemUrl.includes(".")) return `https://${itemUrl}`;
    return `${(parentUrl || "").replace(/\/$/, "")}/${itemUrl.replace(/^\//, "")}`;
  };

  const normalize = (u?: string) => {
    if (!u) return "/";
    if (u.startsWith("http")) return u;
    if (u.includes(".")) return u.startsWith("https://") || u.startsWith("http://") ? u : `https://${u}`;
    return u.startsWith("/") ? u : `/${u.replace(/^\//, "")}`;
  };

  return (
    <>
      <div className="flex justify-between items-center">
        <Link href="/" className="flex items-center ml-4 sm:ml-6 md:ml-8 lg:ml-12">
          <Image src={logoUrl} alt="UM Rocketry Logo" width={50} height={50} />
        </Link>

        <div className="flex items-center">
          {/* Desktop nav */}
          <nav className="hidden md:flex items-center">
            <ul className="flex space-x-2 mr-2">
              {links
                .filter((link) => {
                  const final = normalize(link.url || "/");
                  return final !== pathname; // hide top-level link pointing to current page
                })
                .map((link, index) => (
                  <li key={index} className="relative group">
                    {link.dropdown && link.dropdown.length > 0 ? (
                      <>
                        <span className="cursor-pointer text-sm text-gray-800 dark:text-white px-4 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                          {link.title}
                        </span>
                        <ul className="dropdown absolute left-0 top-full w-48 bg-white dark:bg-gray-800 shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-200 z-50">
                          {link.dropdown
                            .filter((item) => {
                              const finalItem = normalize(getFinalUrl(link.url, item.url));
                              return finalItem !== pathname; // hide dropdown item if it matches current page
                            })
                            .map((item, idx) => (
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
          </nav>

          {/* Mobile hamburger */}
          <button
            aria-controls="mobile-menu"
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
            className="ml-2 md:hidden p-2 rounded-md text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => setIsOpen((s) => !s)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div id="mobile-menu" className={`${isOpen ? "block" : "hidden"} md:hidden mt-2`}>
        <div className="bg-white dark:bg-gray-900 shadow rounded-md p-2">
          <ul className="space-y-1">
            {links.map((link, index) => {
              const hasDropdown = link.dropdown && link.dropdown.length > 0;
              const isDropdownOpen = openDropdownIndex === index;
              const final = normalize(link.url || "/");

              // Hide the top-level link on mobile if it points to the current page
              if (final === pathname) return null;

              return (
                <li key={index}>
                  {hasDropdown ? (
                    <>
                      <button
                        onClick={() =>
                          setOpenDropdownIndex(isDropdownOpen ? null : index)
                        }
                        className="w-full flex justify-between items-center px-3 py-2 text-gray-800 dark:text-white rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
                      >
                        {link.title}
                        {/* Static down arrow */}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-4 h-4 ml-1 text-gray-600 dark:text-gray-300"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {isDropdownOpen && (
                        <ul className="pl-4 mt-1">
                          {link.dropdown
                            .filter((item) => normalize(getFinalUrl(link.url, item.url)) !== pathname)
                            .map((item, idy) => (
                              <li key={idy}>
                                <Link
                                  href={getFinalUrl(link.url, item.url)}
                                  className="block px-3 py-2 text-gray-800 dark:text-white rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
                                >
                                  {item.title}
                                </Link>
                              </li>
                            ))}
                        </ul>
                      )}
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
                      className="block px-3 py-2 text-gray-800 dark:text-white rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      {link.title}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
