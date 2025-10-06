// components/SocialSidebar.tsx
import Image from "next/image";

export default function SocialSidebar() {
  const links = [
    {
      href: "https://www.facebook.com/people/UM-Rocketry/61550958317289/",
      alt: "Facebook",
      src: "/images/facebook.png",
    },
    {
      href: "https://www.instagram.com/umrocketry/",
      alt: "Instagram",
      src: "/images/instagram.png",
    },
    {
      href: "https://www.linkedin.com/company/um-rocketry",
      alt: "LinkedIn",
      src: "/images/linkedin.png",
    },
  ];

  return (
    <div className="fixed left-0 top-1/3 flex flex-col space-y-4 z-50">
      {links.map((link, index) => (
        <a
          key={index}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.alt}
          className="block w-8 h-8"
        >
          <Image
            src={link.src}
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
