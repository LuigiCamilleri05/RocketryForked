import Header from "components/Header";
import Footer from "components/Footer";
import Title from "components/Title";
import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { client } from "../../sanity/lib/client";
import { urlFor } from "../../sanity/lib/image";

export default async function ProjectsPage() {
  const data: any = await client.fetch(`
    *[_type == "projectsPage"][0]{
      title,
      description,
      projects[] { title, image, summary }
    }
  `);

  if (!data) {
    return (
      <div className="text-center mt-20 text-gray-500">No projects data found.</div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <Header />

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <Title>{data.title || "Projects"}</Title>

          {data.description && (
            <div className="mx-auto max-w-3xl text-left prose prose-lg text-gray-700 dark:text-gray-300 mb-8">
              <PortableText
                value={data.description}
                components={{
                  block: {
                    // add top margin for each paragraph block so new paragraphs have a blank line
                    normal: ({ children }: any) => <p className="mt-4">{children}</p>,
                  },
                }}
              />
            </div>
          )}

          {/* separator between description and projects */}
          <div className="border-t border-gray-200 my-8" />

          <div className="space-y-8">
            {data.projects?.map((proj: any, idx: number) => (
              <article key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                {/* Text on the left */}
                <div className="text-center pl-4 md:pl-6 lg:pl-8">
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">{proj.title}</h3>
                  {proj.summary ? (
                    <div className="text-gray-800 dark:text-gray-200">
                      <PortableText
                        value={proj.summary}
                        components={{
                          block: {
                            normal: ({ children }: any) => <p className="mt-4">{children}</p>,
                          },
                        }}
                      />
                    </div>
                  ) : (
                    <p className="text-gray-700">No summary provided.</p>
                  )}
                </div>

                {/* Image on the right */}
                <div className="flex justify-center">
                  {proj.image ? (
                    <div className="w-full md:w-4/5 lg:w-3/4 rounded overflow-hidden bg-gray-100">
                      <Image
                        src={urlFor(proj.image).url()}
                        alt={proj.title || `Project ${idx + 1}`}
                        width={1200}
                        height={800}
                        className="object-contain w-full h-64 md:h-96"
                      />
                    </div>
                  ) : (
                    <div className="w-full md:w-4/5 lg:w-3/4 h-64 md:h-96 rounded bg-gray-50 flex items-center justify-center text-gray-400">No image</div>
                  )}
                </div>

                {/* separator between projects */}
                {idx < (data.projects?.length || 0) - 1 && <div className="md:col-span-2 border-t border-gray-100 mt-6" />}
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
