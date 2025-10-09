import { client } from "../../sanity/lib/client";
import Header from "components/Header";
import Footer from "components/Footer";
import Title from "components/Title";
import SocialSidebar from "components/SideComponent";
import ContactForm from "components/ContactForm"; // client component

export default async function Page() {
  const data = await client.fetch(`
    *[_type == "contactPage"][0]{
      title,
      introText,
      formFields[] {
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

        {/* Client form receives only data */}
        <ContactForm formFields={data?.formFields || []} buttonText={data?.buttonText} />
      </main>
      <Footer />
    </div>
  );
}
