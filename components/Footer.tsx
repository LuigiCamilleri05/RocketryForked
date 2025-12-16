import Image from "next/image";
import { client } from "../sanity/lib/client";
import { urlFor } from "../sanity/lib/image";

const Footer = async () => {
  const currentYear = new Date().getFullYear();

  const sidebar = await client.fetch(`
    *[_type == "socialSidebar"][0]{
      links[]{ href, alt, icon }
    }
  `);

  const links = sidebar?.links || [];

  return (
    <footer className="bg-white border-t border-gray-100 dark:bg-black shadow-sm text-gray-400 py-6 dark:border-t dark:border-gray-800">
      <div className="container mx-auto px-4 flex flex-wrap justify-center sm:justify-between items-center text-sm">
        <p className="ml-4">
          &copy; {currentYear} All rights reserved to UM Rocketry.{" "}
          Made by{" "}
          <a
            href="https://www.luigicamilleri.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline hover:text-blue-600 transition"
          >
            Luigi Camilleri
          </a>
        </p>

        <div className="flex space-x-4 mt-2 mr-4 sm:mt-0">
          {links.map((link: any, idx: number) => (
            <a
              key={idx}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.alt || `social-${idx}`}
              className="w-6 h-6 block"
            >
              {link.icon ? (
                <Image
                  src={urlFor(link.icon).url()}
                  alt={link.alt || "social"}
                  width={24}
                  height={24}
                  className="dark:invert"
                />
              ) : (
                <span className="inline-block w-6 h-6 bg-gray-200 rounded" />
              )}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
