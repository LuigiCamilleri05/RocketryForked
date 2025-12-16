import { Metadata } from "next";
import Header from "components/Header";
import Footer from "components/Footer";
import Section from "components/Section";
import TitleDepartment from "components/TitleDepartment";
import { PortableText } from "@portabletext/react";
import { client } from "../../../sanity/lib/client";
import { urlFor } from "../../../sanity/lib/image";

export async function generateMetadata(): Promise<Metadata> {
  const type = 'safety';
  const data: any = await client.fetch(`*[_type == $type][0]{title,introText}`, { type });

  return {
    title: data?.title || 'Safety',
    description: data?.introText || 'The Safety team defines procedures and standards to keep people and hardware safe during build, testing and launches. Safety is integrated into every stage.',
  };
}

export default async function Page() {
  const type = 'safety';
  const data: any = await client.fetch(`*[_type == $type][0]{title,introText,contentTitle,content,hero}`, { type });

  const title = data?.title || 'Safety';
  const intro = data?.introText ||
    'The Safety team defines procedures and standards to keep people and hardware safe during build, testing and launches. Safety is integrated into every stage.';

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="mb-10 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{title}</h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">{intro}</p>
          </div>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <div className="order-2 md:order-1 flex flex-col justify-center p-6 bg-white">
              <TitleDepartment>{data?.contentTitle || 'Procedures & Standards'}</TitleDepartment>
              <Section>
                {data?.content ? (
                  <PortableText value={data.content} />
                ) : (
                  <p className="text-gray-800 leading-relaxed">
                    We develop checklists, hazard assessments and test protocols to minimize risk. Safety ensures
                    compliance and trains teams for safe operations.
                  </p>
                )}
              </Section>
            </div>

            <div className="order-1 md:order-2 w-full h-64 md:h-auto">
              <div
                role="img"
                aria-label="Safety sample"
                className="w-full h-full bg-center bg-contain bg-no-repeat"
                style={{ backgroundImage: `url('${data?.hero ? urlFor(data.hero).url() : "https://source.unsplash.com/random/1200x900?safety,helmet,testing"}')` }}
              />
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
