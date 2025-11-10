import Header from "components/Header";
import Footer from "components/Footer";
import Image from "next/image";
import SocialSidebar from "components/SideComponent";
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
      </main>

      <Footer />
    </div>
  );
}
