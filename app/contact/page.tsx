import { Metadata } from "next";
import Header from "components/Header";
import { client } from "../../sanity/lib/client";
import Footer from "components/Footer";
import Title from "components/Title";
import ContactForm from "components/ContactForm"; // client component

export async function generateMetadata(): Promise<Metadata> {
  const data = await client.fetch(`
    *[_type == "contactPage"][0]{
      title,
      introText
    }
  `).catch(() => ({}));

  return {
    title: data?.title || "Contact Us",
    description: data?.introText || "Get in touch with the UM Rocketry Team. We'd love to hear from you about collaborations, sponsorships, or general inquiries.",
  };
}

export default async function Page() {
  const data = await client.fetch(`
    *[_type == "contactPage"][0]{
      title,
      introText
    }
  `).catch(() => ({}));

  const title = data?.title || "Contact Us";
  const introText = data?.introText || "";

  const formFields = [
    { label: "Name", name: "from_name", type: "text", required: true},
    { label: "Email", name: "from_email", type: "email", required: true},
    { label: "Message", name: "message", type: "textarea", required: true},
  ];

  const buttonText = "Send Message";

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <Header />
      <main className="pb-16">
        <section className="text-center my-16 mx-4 sm:mx-8 md:mx-8 lg:mx-12">
          <h1 className="font-sans text-3xl tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl dark:text-white mb-6">
            {title}
          </h1>
        </section>

        {introText && (
          <p className="text-center text-slate-700 dark:text-gray-300 mb-8 px-4">
            {introText}
          </p>
        )}

        {/* Client form receives only data (hardcoded to avoid Sanity/template issues) */}
        <ContactForm formFields={formFields} buttonText={buttonText} />
      </main>
      <Footer />
    </div>
  );
}
