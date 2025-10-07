import Header from "components/Header";
import Footer from "components/Footer";
import Title from "components/Title";
import Image from "next/image";
import SocialSidebar from "components/SideComponent";
import { client } from "../../sanity/lib/client";
import { urlFor } from "../../sanity/lib/image";

export default async function SponsorsPage() {
  // 🧠 Fetch from Sanity
  const data = await client.fetch(`
    *[_type == "sponsorsPage"][0]{
      title,
      description,
      sponsors[] {
        name,
        link,
        logo
      }
    }
  `);

  // 🧩 Fallback if no data is found
  if (!data) {
    return (
      <div className="text-center mt-20 text-gray-500">
        No sponsors data found.
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <SocialSidebar />
      <Header />

      <main className="flex-grow">
        {/* Page title from Sanity */}
        <Title>{data.title || "Sponsors"}</Title>

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Intro paragraph from Sanity */}
          <p className="text-lg text-gray-600 dark:text-gray-300 font-light max-w-2xl mx-auto mb-12">
            {data.description ||
              "We are proud to be supported by our amazing sponsors who make UM Rocketry’s journey possible."}
          </p>

          {/* Dynamic sponsors grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 items-center justify-center pb-12">
            {data.sponsors?.map((sponsor: any, index: number) => (
              <a
                key={index}
                href={sponsor.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-center items-center"
              >
                {sponsor.logo && (
                  <Image
                    src={urlFor(sponsor.logo).url()}
                    alt={sponsor.name}
                    width={200}
                    height={100}
                    className="object-contain grayscale hover:grayscale-0 transition duration-300"
                  />
                )}
              </a>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
