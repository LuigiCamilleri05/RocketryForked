// components/SocialSidebar.tsx
import Image from "next/image";
import { client } from "../sanity/lib/client";
import { urlFor } from "../sanity/lib/image";

export default async function SocialSidebar() {
  const sidebar = await client.fetch(`
    *[_type == "socialSidebar"][0]{
      links[]{
        href,
        alt,
        icon
      }
    }
  `);

  const links = sidebar?.links || [];

  return (
    <div className="hidden md:flex fixed left-2 top-1/3 flex-col space-y-4 z-50">
      {links.map((link: any, index: number) => (
        <a
          key={index}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.alt}
          className="block w-8 h-8"
        >
          <Image
            src={urlFor(link.icon).url()}
            alt={link.alt}
            width={32}
            height={32}
            className="dark:invert transition-colors duration-200"
          />
        </a>
      ))}
    </div>
  );
}
