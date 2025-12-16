import { Metadata } from "next";
import Header from "components/Header";
import Footer from "components/Footer";
import Title from "components/Title";
import Image from "next/image";
import { client } from "../../sanity/lib/client";
import { urlFor } from "../../sanity/lib/image";

export async function generateMetadata(): Promise<Metadata> {
  const data = await client.fetch(`
    *[_type == "partnersPage"][0]{
      title, 
      description
    }
  `);

  return {
    title: data?.title || "Partners",
    description: data?.description || "We are proud to be supported by our amazing partners who make UM Rocketry's journey possible.",
  };
}

export default async function PartnersPage() {
  // Fetch data from Sanity
  const data = await client.fetch(`
    *[_type == "partnersPage"][0]{
      title, 
      description,
      yearGroups[] {
        year,
        partners[] {
          name,
          link,
          logo
        }
      }
    }
  `);

  if (!data) {
    return (
      <div className="text-center mt-20 text-gray-500">
        No partners data found.
      </div>
    );
  }

  return (
    <div className="flex flex-col md:min-h-screen bg-white dark:bg-black">
      <Header />

      <main className="md:flex-grow">
        <Title>{data.title || "Partners"}</Title>

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg text-gray-600 dark:text-gray-300 font-light max-w-2xl mx-auto mb-12">
            {data.description ||
              "We are proud to be supported by our amazing partners who make UM Rocketry’s journey possible."}
          </p>

          {/* 🔥 Loop through Year Groups dynamically */}
          <div>
            {data.yearGroups?.map((group: any, idx: number) => (
              <section key={idx} className="mb-3 md:mb-12">
                <div className="max-w-md mx-auto mb-6 text-center">
                  <h3 className="text-xl font-semibold">{group.year}</h3>
                  <hr className="my-4 border-gray-200" />
                </div>

                {group.partners?.length > 0 ? (
                  <div
                    className="flex sm:gap-10 gap 4 overflow-x-auto snap-x snap-mandatory sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 items-center justify-start pb-4 sm:pb-12"
                    style={{ scrollbarGutter: 'stable' as any }}
                  >
                    {group.partners.map((partner: any, index: number) => (
                      <a
                        key={index}
                        href={partner.link || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="snap-start flex-shrink-0 w-48 flex justify-center items-center"
                        aria-label={partner.name}
                      >
                        {partner.logo && (
                          <div className="w-48 h-28 relative bg-white/0 dark:bg-black/0 flex items-center justify-center p-2">
                            <Image
                              src={urlFor(partner.logo).url()}
                              alt={partner.name}
                              fill
                              sizes="(max-width: 640px) 12rem, 12rem"
                              className="object-contain grayscale hover:grayscale-0 transition duration-300"
                            />
                          </div>
                        )}
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="text-gray-500 text-center">
                    No partners added for {group.year} yet.
                  </div>
                )}
              </section>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
