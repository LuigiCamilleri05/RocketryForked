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
              {data?.teamSectionSubtitle ||
                "Meet the amazing people driving our team forward."}
            </p>
          </div>

          {(() => {
            const leads = (data?.leads && data.leads.length) ? data.leads : [];

            const renderLeads = (leads && leads.length) ? leads : [];

            return (
              <div className="space-y-10 mt-10">
                {renderLeads.map((lead: any, idx: number) => (
                  <div key={idx} className="flex flex-col items-center md:items-start bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-6 w-full">
                      <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 shadow flex-shrink-0">
                        <Image
                          src={lead.image ? (lead.image.asset ? urlFor(lead.image).url() : lead.image) : "/placeholder.jpg"}
                          alt={lead.name}
                          width={144}
                          height={144}
                          className="object-cover"
                        />
                      </div>
                      <div className="max-w-3xl text-center md:text-left">
                        <div className="text-lg italic text-gray-700 dark:text-gray-200">“{lead.quote}”</div>
                        <div className="mt-3 font-semibold text-gray-900 dark:text-white">{lead.name}</div>
                        {lead.role && <div className="text-sm text-gray-600 dark:text-gray-300">{lead.role}</div>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </section>
      </main>
      <Footer />
    </div>
  );
}
