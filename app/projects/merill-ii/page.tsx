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
      rocketFigure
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
            <div className="text-left">
              <h2 className="text-center md:text-left text-2xl sm:text-3xl lg:text-5xl text-gray-900 dark:text-white mb-4">
                {data.sectionTitle || "About the Project"}
              </h2>
              <div className="prose dark:prose-invert max-w-none text-xs sm:text-xs md:text-sm lg:text-lg font-light space-y-1">
                <PortableText value={data.description} />
              </div>
            </div>
          </div>
        </Section>

      </main>
      <Footer />
    </div>
  );
}
