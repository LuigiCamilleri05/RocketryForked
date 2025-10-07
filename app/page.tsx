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
      <main>
        <section className="flex flex-col items-center justify-center min-h-[40vh] text-center px-4">
          <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-widest text-gray-900 dark:text-white mb-6">
            {data?.title || "UM Rocketry"}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 font-light max-w-2xl">
            {data?.subtitle || "Malta's first and only student rocket team"}
          </p>
        </section>

        {data?.heroImage && (
          <section className="flex justify-center my-12">
            <Image
              src={urlFor(data.heroImage).url()}
              alt="UM Rocketry Hero"
              width={600}
              height={600}
              className="rounded-lg shadow-lg"
            />
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
