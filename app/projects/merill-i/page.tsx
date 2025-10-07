// app/projects/page.tsx
import Header from "components/Header";
import Section from "components/Section";
import Footer from "components/Footer";
import Title from "components/Title";
import SocialSidebar from "components/SideComponent";
import { client } from "../../../sanity/lib/client";
import { urlFor } from "../../../sanity/lib/image";
import Image from "next/image";
import { PortableText } from "@portabletext/react";

export default async function Page() {
  const data = await client.fetch(`
    *[_type == "project1"][0]{
      title,
      emblem,
      sectionTitle,
      description,
      rocketFigure,
      contributorsTitle,
      contributors[]{
        name
      }
    }
  `);

  if (!data) {
    return <div className="text-center mt-20 text-gray-500">No project data found.</div>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <SocialSidebar />
      <Header />
      <main>
        <Title>{data.title || "Projects"}</Title>

        {data.emblem && (
          <div className="flex justify-center mt-6">
            <Image
              src={urlFor(data.emblem).url()}
              alt={`${data.title} emblem`}
              width={300}
              height={300}
              className="rounded-lg"
            />
          </div>
        )}

        <Section>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-900 dark:text-white mb-4">
            {data.sectionTitle || "About the Project"}
          </h2>
        </Section>

        <Section>
          <div className="prose dark:prose-invert max-w-none text-xl font-light">
            <PortableText value={data.description} />
          </div>
        </Section>

        {data.rocketFigure && (
          <div className="flex justify-center my-12">
            <Image
              src={urlFor(data.rocketFigure).url()}
              alt={`${data.title} rocket figure`}
              width={800}
              height={800}
              className="rounded-lg shadow-lg"
            />
          </div>
        )}

        {data.contributors?.length > 0 && (
          <>
            <Section>
              <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                {data.contributorsTitle || "Contributors"}
              </h3>
            </Section>
            <Section>
              <ul className="flex flex-wrap justify-center gap-x-6 text-gray-700 dark:text-gray-300 text-lg">
                {data.contributors?.map((person: any, index: number) => (
                  <li key={index}>{person.name}</li>
                )) || null}
              </ul>
            </Section>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
