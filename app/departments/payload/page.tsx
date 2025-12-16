import { Metadata } from "next";
import Header from "components/Header";
import Footer from "components/Footer";
import Section from "components/Section";
import TitleDepartment from "components/TitleDepartment";
import { PortableText } from "@portabletext/react";
import { client } from "../../../sanity/lib/client";
import { urlFor } from "../../../sanity/lib/image";

export async function generateMetadata(): Promise<Metadata> {
  const type = 'payload';
  const data: any = await client.fetch(`*[_type == $type][0]{title,introText}`, { type });

  return {
    title: data?.title || 'Payload',
    description: data?.introText || 'The Payload team defines and integrates scientific and technological payloads carried by our rockets. We collaborate with researchers to ensure payloads are flight-ready.',
  };
}

export default async function Page() {
  const type = 'payload';
  const data: any = await client.fetch(`*[_type == $type][0]{title,introText,contentTitle,content,hero}`, { type });

  const title = data?.title || 'Payload';
  const intro = data?.introText ||
    'The Payload team defines and integrates scientific and technological payloads carried by our rockets. We collaborate with researchers to ensure payloads are flight-ready and data is reliably captured.';

  const hasHero = !!data?.hero;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className={`text-center ${hasHero ? 'mb-10' : ''}`}>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{title}</h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">{intro}</p>
          </div>

          <section className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${hasHero ? 'items-stretch' : 'items-center'}`}>
            <div className={`${hasHero ? 'order-2 md:order-1 flex flex-col justify-center p-6 bg-white' : 'md:col-span-2 flex flex-col items-center justify-center text-center p-6 bg-white'}`}>
              <TitleDepartment>{data?.contentTitle || 'Payload Integration'}</TitleDepartment>
              <Section>
                {data?.content ? (
                  <PortableText value={data.content} />
                ) : (
                  <p className="text-gray-800 leading-relaxed">
                    From sensor selection to mounting and telemetry integration, Payload ensures experiments are
                    safe, powered and communicating during flight. We focus on robustness and data fidelity.
                  </p>
                )}
              </Section>
            </div>
            {hasHero && (
              <div className="order-1 md:order-2 w-full h-64 md:h-auto">
                <div
                  role="img"
                  aria-label="Payload sample"
                  className="w-full h-full bg-center bg-contain bg-no-repeat"
                  style={{ backgroundImage: `url('${urlFor(data.hero).url()}')` }}
                />
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
