import Header from "components/Header";
import Footer from "components/Footer";
import Image from "next/image";
import { client } from "../../sanity/lib/client";
import { urlFor } from "../../sanity/lib/image";

export default async function Page() {
  const data = await client.fetch(`
    *[_type == "socialSidebar"][0]{
      links[]{ href, alt, icon }
    }
  `);

  const links = data?.links || [];

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <Header />
      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Social</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8">Follow us on social media. Add or edit links in the Sanity studio (Social Sidebar document).</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {links.map((link: any, index: number) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-4 rounded-lg bg-gray-50 dark:bg-gray-800 hover:shadow-md transition"
              >
                {link.icon ? (
                  <Image
                    src={urlFor(link.icon).url()}
                    alt={link.alt || `social-${index}`}
                    width={64}
                    height={64}
                    className="dark:invert mb-2"
                  />
                ) : (
                  <div className="w-16 h-16 mb-2 bg-gray-200 dark:bg-gray-700 rounded-full" />
                )}
                <span className="text-sm text-gray-800 dark:text-white">{link.alt || link.href}</span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
