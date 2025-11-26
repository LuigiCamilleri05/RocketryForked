// app/projects/page.tsx
import Header from "components/Header";
import Section from "components/Section";
import Footer from "components/Footer";
import Title from "components/Title";
import { client } from "../../../sanity/lib/client";
import { urlFor } from "../../../sanity/lib/image";
import Image from "next/image";
import { PortableText } from "@portabletext/react";

export default async function Page() {
  const data = await client.fetch(`
    *[_type == "project2"][0]{
      title,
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
      
      <Header />
      <main>
        <Title>{data.title || "Projects"}</Title>

        <Section>
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Rocket figure on one side */}
            <div className="flex justify-center">
              {data.rocketFigure ? (
                <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-lg overflow-hidden">
                  <Image
                    src={urlFor(data.rocketFigure).url()}
                    alt={`${data.title} rocket figure`}
                    fill
                    className="object-contain"
                  />
                </div>
              ) : (
                <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 flex items-center justify-center text-gray-500">No image</div>
              )}
            </div>

            {/* About and description on the other side */}
            <div className="text-center md:text-left">
              <h2 className=" text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-900 dark:text-white mb-4">
                {data.sectionTitle || "About the Project"}
              </h2>
              <div className="prose dark:prose-invert max-w-none text-sm sm:text-sm md:text-sm font-light space-y-1">
                <PortableText value={data.description} />
              </div>
            </div>
          </div>
        </Section>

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
