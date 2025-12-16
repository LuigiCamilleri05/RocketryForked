import { Metadata } from "next";
import Header from "components/Header";
import Section from "components/Section";
import Footer from "components/Footer";
import Image from "next/image";
import Title from "components/Title";
import { client } from "../../../sanity/lib/client";
import { urlFor } from "../../../sanity/lib/image";

export async function generateMetadata(): Promise<Metadata> {
  const data = await client.fetch(`
  *[_type == "execBoard3"][0]{
    title,
    description
  }
`);

  return {
    title: data?.title || "Executive Board III",
    description: data?.description || "Meet the current leadership team driving UM Rocketry's mission forward.",
  };
}

export default async function Page() {
  const data = await client.fetch(`
  *[_type == "execBoard3"][0]{
    title,
    description,
    mainImage,
    teamSectionTitle,
    teamSectionSubtitle,
    leads[]{ name, role, image, quote }
  }
`);


  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <Header />
      <main>
        <Title>{data?.title || "Executive Board"}</Title>
        {data?.mainImage && (
          <Section>
            <Image
              src={urlFor(data.mainImage).url()}
              alt="Executive Board Main Image"
              width={1000}
              height={1000}
              className="mx-auto mt-6 rounded-lg"
            />
          </Section>
        )}
        <section className="container mx-auto px-4 py-12 bg-gray-50 dark:bg-gray-900 rounded-lg">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl text-gray-900 dark:text-white mb-4">
              {data?.teamSectionTitle || "Executive Team"}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 font-light">
              {data?.teamSectionSubtitle}
            </p>
          </div>

          {(() => {
            const leads = (data?.leads && data.leads.length) ? data.leads : [];

            const renderLeads = (leads && leads.length) ? leads : [];

            return (
              <>
                {/* Mobile: horizontal snap row */}
                <div className="md:hidden mt-6">
                  <div className="overflow-x-auto -mx-4 px-4 py-2">
                    <div className="flex gap-6 snap-x snap-mandatory">
                      {renderLeads.map((lead: any, i: number) => (
                        <div
                          key={i}
                          className="snap-center flex-shrink-0 w-72 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center"
                          tabIndex={0}
                          aria-label={`$lead ${lead.name}`}
                        >
                          <div className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-3">
                            <Image
                              src={lead.image ? (lead.image.asset ? urlFor(lead.image).url() : lead.image) : "/placeholder.jpg"}
                              alt={lead.name}
                              width={112}
                              height={112}
                              className="object-cover"
                            />
                          </div>
                          <div className="font-semibold text-gray-900 dark:text-white">{lead.name}</div>
                          {lead.role && <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">{lead.role}</div>}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Desktop / md+: centered list */}
                <div className="hidden md:flex flex-col items-center space-y-6 md:space-y-10 mt-10 w-full">
                  {renderLeads.map((lead: any, idx: number) => (
                    <div key={idx} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm max-w-4xl w-full mx-auto">
                      <div className="flex flex-col md:flex-row items-center md:items-center gap-6 w-full">
                        <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 shadow flex-shrink-0">
                          <Image
                            src={lead.image ? (lead.image.asset ? urlFor(lead.image).url() : lead.image) : "/placeholder.jpg"}
                            alt={lead.name}
                            width={144}
                            height={144}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <div className="max-w-3xl text-center md:text-left">
                          {lead.quote && <div className="text-base md:text-lg italic text-gray-700 dark:text-gray-200">{lead.quote}</div>}
                          <div className="mt-3 font-semibold text-lg md:text-xl text-gray-900 dark:text-white">{lead.name}</div>
                          {lead.role && <div className="text-sm text-gray-600 dark:text-gray-300">{lead.role}</div>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            );
          })()}
        </section>
      </main>
      <Footer />
    </div>
  );
}
