import Header from "components/Header";
import Section from "components/Section";
import Footer from "components/Footer";
import Image from "next/image";
import Title from "components/Title";
import { client } from "../../../sanity/lib/client";
import { urlFor } from "../../../sanity/lib/image";

interface ExecCardProps {
  image: string;
  name: string;
  role: string;
}

const ExecCard: React.FC<ExecCardProps> = ({ image, name, role }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
    <div className="w-32 h-32 mx-auto mb-4">
      <Image
        src={image}
        alt={name}
        width={128}
        height={128}
        className="rounded-full object-cover"
      />
    </div>
    <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">{name}</h3>
    <p className="text-gray-600 dark:text-gray-300 font-light">{role}</p>
  </div>
);

export default async function Page() {
  const data = await client.fetch(`
  *[_type == "execBoard2"][0]{
    title,
    description,
    mainImage,
    teamSectionTitle,
    teamSectionSubtitle,
    leads[]{ dept, name, role, image }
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
              {data?.teamSectionSubtitle ||
                "Meet the amazing people driving our team forward."}
            </p>
          </div>

          {(() => {
            const leads = (data?.leads && data.leads.length) ? data.leads : [];
            if (!leads.length) return null;

            return (
              <>
                {/* Mobile: horizontal snap row */}
                <div className="md:hidden mt-6">
                  <div className="overflow-x-auto -mx-4 px-4 py-2">
                    <div className="flex gap-6 snap-x snap-mandatory">
                      {leads.map((lead: any, i: number) => (
                        <div
                          key={i}
                          className="snap-center flex-shrink-0 w-72 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center"
                          tabIndex={0}
                          aria-label={`${lead.dept} lead ${lead.name}`}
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
                          <div className="text-sm text-gray-500 dark:text-gray-300 mb-1">{lead.dept} Lead</div>
                          <div className="font-semibold text-gray-900 dark:text-white">{lead.name}</div>
                          {lead.role && <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">{lead.role}</div>}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Desktop: grid layout */}
                <div className="hidden md:grid mt-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  {leads.map((lead: any, i: number) => (
                    <div key={i} className="flex flex-col items-center text-center bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                      <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 shadow mb-4">
                        <Image
                          src={lead.image ? (lead.image.asset ? urlFor(lead.image).url() : lead.image) : "/placeholder.jpg"}
                          alt={lead.name}
                          width={112}
                          height={112}
                          className="object-cover"
                        />
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-300 mb-1">{lead.dept} Lead</div>
                      <div className="font-semibold text-gray-900 dark:text-white">{lead.name}</div>
                      {lead.role && <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">{lead.role}</div>}
                    </div>
                  ))}
                </div>

                {/* Team members grid (single section) */}
                {data?.team && (
                  <div className="mt-12">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                      {data.team.map((member: any, index: number) => (
                        <ExecCard
                          key={index}
                          image={member.image ? urlFor(member.image).url() : "/placeholder.jpg"}
                          name={member.name}
                          role={member.role}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </>
            );
          })()}

        </section>
      </main>
      <Footer />
    </div>
  );
}
