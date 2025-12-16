import { Metadata } from "next";
import Header from "components/Header";
import Footer from "components/Footer";
import Section from "components/Section";
import TitleDepartment from "components/TitleDepartment";
import { PortableText } from "@portabletext/react";
import { client } from "../../../sanity/lib/client";
import { urlFor } from "../../../sanity/lib/image";

export async function generateMetadata(): Promise<Metadata> {
  const type = 'aerodynamics';
  const data: any = await client.fetch(`*[_type == $type][0]{title,introText}`, { type });

  return {
    title: data?.title || 'Aerodynamics',
    description: data?.introText || 'The Aerodynamics team ensures our rockets fly efficiently through optimal design. We analyze airflow, stability, and performance.',
  };
}

export default async function Page() {
  const type = 'aerodynamics';
  const data: any = await client.fetch(`*[_type == $type][0]{title,introText,contentTitle,content,hero}`, { type });

  const title = data?.title || 'Aerodynamics';
  const intro = data?.introText ||
    'The Aerodynamics team ensures our rockets and payloads return safely. We design parachute systems, deployment mechanisms and tracking solutions.';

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
              <TitleDepartment>{data?.contentTitle || 'Aerodynamics & Control'}</TitleDepartment>
              <Section>
                {data?.content ? (
                  <PortableText value={data.content} />
                ) : (
                  <p className="text-gray-800 leading-relaxed">
                    Recovery develops reliable deployment sequences and chooses materials and hardware to ensure
                    safe descent and recovery. We integrate GPS and radio trackers for rapid retrieval.
                  </p>
                )}
              </Section>
            </div>

            <div className="order-1 md:order-2 w-full h-64 md:h-auto">
              <div
                role="img"
                aria-label="Aerodynamics sample"
                className="w-full h-full bg-center bg-contain bg-no-repeat"
                style={{ backgroundImage: `url('${data?.hero ? urlFor(data.hero).url() : "https://source.unsplash.com/random/1200x900?parachute,recovery,rocket"}')` }}
              />
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
