import Header from "components/Header";
import Footer from "components/Footer";
import Title from "components/Title";
import Image from "next/image";
import { client } from "../../sanity/lib/client";
import { urlFor } from "../../sanity/lib/image";

export default async function PartnersPage() {
  // 🧠 Fetch from Sanity
  const data = await client.fetch(`
    *[_type == "partnersPage"][0]{
      title,
      description,
      partners[] {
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
        No partners data found.
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <Header />

      <main className="flex-grow">
        {/* Page title from Sanity */}
        <Title>{data.title || "Partners"}</Title>

        <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Intro paragraph from Sanity */}
          <p className="text-lg text-gray-600 dark:text-gray-300 font-light max-w-2xl mx-auto mb-12">
            {data.description ||
              "We are proud to be supported by our amazing partners who make UM Rocketry’s journey possible."}
          </p>

            {/* Year groups (current + future). */}
            {/* Define the groups you want to display. 23/24 shows existing partners; future years show placeholders until you add data. */}
            <div>
              {[
                { key: "23/24", showGrid: true },
                { key: "24/25", showGrid: true },
                { key: "25/26", showGrid: true },
              ].map((group) => (
                <section key={group.key} className="mb-12">
                  <div className="max-w-md mx-auto mb-6 text-center">
                    <h3 className="text-xl font-semibold">{group.key}</h3>
                    <hr className="my-4 border-gray-200" />
                  </div>

                  {group.showGrid ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 items-center justify-center pb-12">
                      {data.partners?.map((partner: any, index: number) => (
                        <a
                          key={index}
                          href={partner.link || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex justify-center items-center"
                        >
                          {partner.logo && (
                            <Image
                              src={urlFor(partner.logo).url()}
                              alt={partner.name}
                              width={200}
                              height={100}
                              className="object-contain grayscale hover:grayscale-0 transition duration-300"
                            />
                          )}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <div className="text-gray-500 text-center">No partners added for {group.key} yet.</div>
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
