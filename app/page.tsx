import Header from "components/Header";
import Footer from "components/Footer";
import Image from "next/image";
import SocialSidebar from "components/SideComponent";
import Section from "components/Section";
import Title from "components/Title";
import { PortableText } from "@portabletext/react";
import { client } from "../sanity/lib/client";
import { urlFor } from "../sanity/lib/image";

export default async function Page() {
  const data = await client.fetch(`
    *[_type == "homePage"][0]{
      title,
      subtitle,
      heroImage
    }
  `);

  const about = await client.fetch(`
    *[_type == "about"][0]{
      title,
      section1Title,
      section1Content,
      section2Title,
      section2Content
    }
  `);

  // get header logo for the larger left-side logo
  const header = await client.fetch(`*[_type == "header"][0]{ logo }`);
  const logoUrl = header?.logo ? urlFor(header.logo).url() : "/logo.png";

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <SocialSidebar />
      <Header />

      <main className="mt-0">
        {data?.heroImage && (
          <section className="relative w-full h-[80vh] flex items-center justify-center text-center overflow-hidden">
            {/* Hero image */}
            <Image
              src={urlFor(data.heroImage).url()}
              alt="UM Rocketry Hero"
              fill
              className="object-cover object-center"
              priority
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/60" />

            {/* Text overlay */}
            <div className="relative z-10 px-4">
              <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-widest text-white mb-6">
                {data?.title || "UM Rocketry"}
              </h1>
              <p className="text-xl text-gray-200 font-light max-w-2xl mx-auto">
                {data?.subtitle || "Malta's first and only student rocket team"}
              </p>
            </div>
          </section>
        )}

        {/* About section merged into home page */}
        <section id="about" className="relative z-10">
          <div className="max-w-4xl mx-auto px-4 py-16">
            <Title>{about?.title || "About Us"}</Title>

            <Section>
              <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-4">
                {about?.section1Title}
              </h2>
            </Section>
            <Section>
              <div className="text-gray-800 dark:text-gray-200 text-base">
                <PortableText value={about?.section1Content} />
              </div>
            </Section>

            <Section>
              <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-4">
                {about?.section2Title}
              </h2>
            </Section>
            <Section>
              <div className="text-gray-800 dark:text-gray-200 text-base">
                <PortableText value={about?.section2Content} />
              </div>
            </Section>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
