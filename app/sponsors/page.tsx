import Header from "components/Header";
import Footer from "components/Footer";
import Title from "components/Title";
import Image from "next/image";
import SocialSidebar from "components/SideComponent";

export default function SponsorsPage() {
  const sponsors = [
    { name: "Sponsor A", logo: "/images/sponsor.png", link: "https://example.com" },
    { name: "Sponsor B", logo: "/images/sponsor.png", link: "https://example.com" },
    { name: "Sponsor C", logo: "/images/sponsor.png", link: "https://example.com" },
    { name: "Sponsor D", logo: "/images/sponsor.png", link: "https://example.com" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <SocialSidebar />
      <Header />
      <main className="flex-grow">
        <Title>Sponsors</Title>

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg text-gray-600 dark:text-gray-300 font-light max-w-2xl mx-auto mb-12">
            We are proud to be supported by our amazing sponsors who make UM Rocketry’s journey possible.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 items-center justify-center pb-12">
            {sponsors.map((sponsor, index) => (
              <a
                key={index}
                href={sponsor.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-center items-center"
              >
                <Image
                  src={sponsor.logo}
                  alt={sponsor.name}
                  width={200}
                  height={100}
                  className="object-contain grayscale hover:grayscale-0 transition duration-300"
                />
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
