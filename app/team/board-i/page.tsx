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
  *[_type == "execBoard1"][0]{
    title
  }
`);

  return {
    title: data?.title || "Executive Board I",
    description: "Meet the founding members of UM Rocketry's first executive board who started it all.",
  };
}

export default async function Page() {
  const data = await client.fetch(`
  *[_type == "execBoard1"][0]{
    title,
    mainImage,
    teamSection,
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
            <p className="text-xl text-black-600 dark:text-black-300 font-light">
              {data?.teamSection ||
                "These were the amazing people who started it all."}
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
