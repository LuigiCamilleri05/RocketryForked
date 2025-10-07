import Header from "components/Header";
import Section from "components/Section";
import Footer from "components/Footer";
import Title from "components/Title";
import SocialSidebar from "components/SideComponent";
import { client } from "../../sanity/lib/client";
import { PortableText } from "@portabletext/react";

export default async function AboutPage() {
  const data = await client.fetch(`
    *[_type == "about"][0]{
      title,
      section1Title,
      section1Content,
      section2Title,
      section2Content
    }
  `);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <SocialSidebar />
      <Header />
      <main>
        <Title>{data?.title || "About Us"}</Title>

        <Section>
          <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-4">
            {data?.section1Title}
          </h2>
        </Section>
        <Section>
          <div className="text-gray-800 dark:text-gray-200 text-base">
            <PortableText value={data?.section1Content} />
          </div>
        </Section>

        <Section>
          <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-4">
            {data?.section2Title}
          </h2>
        </Section>
        <Section>
          <div className="text-gray-800 dark:text-gray-200 text-base">
            <PortableText value={data?.section2Content} />
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
