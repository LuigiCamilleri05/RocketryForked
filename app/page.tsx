import { Metadata } from "next";
import Header from "components/Header";
import Footer from "components/Footer";
import Image from "next/image";
import Splash from "components/Splash";
import Title from "components/Title";
import { PortableText } from "@portabletext/react";
import { client } from "../sanity/lib/client";
import { urlFor } from "../sanity/lib/image";

export async function generateMetadata(): Promise<Metadata> {
  const data = await client.fetch(`
    *[_type == "homePage"][0]{
      title,
      subtitle,
      heroImage
    }
  `);

  return {
    title: data?.title || "Home",
    description: data?.subtitle || "Malta's first and only student rocket team. Join us in designing, building, and launching high-powered rockets for aerospace competitions.",
    openGraph: {
      title: data?.title || "UM Rocketry",
      description: data?.subtitle || "Malta's first and only student rocket team",
      images: data?.heroImage ? [{ url: urlFor(data.heroImage).url() }] : [],
    },
  };
}

export default async function Page() {
  const data = await client.fetch(`
    *[_type == "homePage"][0]{
      title,
      subtitle,
      heroImage,
      aboutTitle,
      sectionContent,
      section2Title,
      section2Content
    }
  `);

  // get header logo for the larger left-side logo
  const header = await client.fetch(`*[_type == "header"][0]{ logo }`);
  const logoUrl = header?.logo ? urlFor(header.logo).url() : "/logo.png";

  // Structured Data (JSON-LD) for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "UM Rocketry",
    "alternateName": "University of Malta Rocketry Team",
    "url": "https://yourdomain.com",
    "logo": logoUrl,
    "description": data?.subtitle || "Malta's first and only student rocket team",
    "sameAs": [
      // Add your social media URLs here when available
      // "https://www.facebook.com/umrocketry",
      // "https://www.instagram.com/umrocketry",
      // "https://www.linkedin.com/company/umrocketry"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "General Inquiries",
      "url": "https://yourdomain.com/contact"
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <Splash logoUrl={logoUrl} />
      <Header />

      <main className="mt-0">
        {data?.heroImage && (
          <section className="relative w-full h-[100vh] flex items-center justify-center text-center overflow-hidden">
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

        {/* About section merged into home page as two-column layout */}
        <section id="about" className="relative z-10">
          <div className="max-w-6xl mx-auto px-4 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                <div className="hidden md:flex w-full h-full md:h-auto rounded-lg overflow-hidden items-center justify-center">
                  <div className="relative w-full h-64 md:h-[60vh]">
                    <Image
                      src={logoUrl}
                      alt="UM Rocketry logo"
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <Title>{data?.aboutTitle || "About Us"}</Title>

                  <div className="text-center max-w-3xl mx-auto space-y-6">
                    <div>
                      <div className="text-gray-800 dark:text-gray-200 text-base text-justify">
                        <PortableText value={data?.sectionContent} />
                      </div>
                    </div>
                    <div>
                      <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-4">
                        {data?.section2Title}
                      </h2>
                      <div className="text-gray-800 dark:text-gray-200 text-base text-justify">
                        <PortableText value={data?.section2Content} />
                      </div>
                    </div>
                  </div>
                </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
