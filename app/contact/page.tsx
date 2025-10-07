'use client';

import { client } from "../../sanity/lib/client";
import Header from "components/Header";
import Footer from "components/Footer";
import Title from "components/Title";
import SocialSidebar from "components/SideComponent";

export default async function Page() {
  const data = await client.fetch(`
    *[_type == "contactPage"][0]{
      title,
      introText,
      formFields[]{
        label,
        name,
        type,
        required,
        placeholder
      },
      buttonText
    }
  `);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <SocialSidebar />
      <Header />

      <main className="pb-16">
        <Title>{data?.title || "Contact Us"}</Title>

        {data?.introText && (
          <p className="text-center text-gray-600 dark:text-gray-300 mb-8 px-4">
            {data.introText}
          </p>
        )}

        <form
          className="w-full max-w-xl bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl shadow-md mx-auto"
          onSubmit={(e) => e.preventDefault()}
        >
          {data?.formFields?.map((field: any, i: number) => (
            <div key={i} className="mb-4">
              <label
                htmlFor={field.name}
                className="block text-gray-800 dark:text-gray-200 text-sm font-medium mb-2"
              >
                {field.label}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  rows={5}
                  placeholder={field.placeholder || ""}
                  required={field.required}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type || "text"}
                  placeholder={field.placeholder || ""}
                  required={field.required}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              )}
            </div>
          ))}

          <button
            type="submit"
            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors"
          >
            {data?.buttonText || "Send"}
          </button>
        </form>
      </main>

      <Footer />
    </div>
  );
}
