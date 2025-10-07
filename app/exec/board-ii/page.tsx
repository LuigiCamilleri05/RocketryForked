import Header from "components/Header";
import Section from "components/Section";
import Footer from "components/Footer";
import Image from "next/image";
import Title from "components/Title";
import SocialSidebar from "components/SideComponent";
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
    team[]{
      name,
      role,
      image
    }
  }
`);


  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <SocialSidebar />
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

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {data?.team?.map((member: any, index: number) => (
              <ExecCard
                key={index}
                image={member.image ? urlFor(member.image).url() : "/placeholder.jpg"}
                name={member.name}
                role={member.role}
              />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
