import Header from "components/Header";
import { client } from "../../sanity/lib/client";
import Footer from "components/Footer";
import Title from "components/Title";
import ContactForm from "components/ContactForm"; // client component



export default async function Page() {
  const data = await client.fetch(`
    *[_type == "contactPage"][0]{
      title,
      introText
    }
  `).catch(() => ({}));

  const title = data?.title || "Contact Us";
  const introText = data?.introText || "Have a question or want to get involved? Send us a message and we'll get back to you shortly.";

  const formFields = [
    { label: "Name", name: "from_name", type: "text", required: true, placeholder: "Your full name" },
    { label: "Email", name: "from_email", type: "email", required: true, placeholder: "you@example.com" },
    { label: "Message", name: "message", type: "textarea", required: true, placeholder: "Write your message..." },
  ];

  const buttonText = "Send Message";

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <Header />
      <main className="pb-16">
        <Title>{title}</Title>

        {introText && (
          <p className="text-center text-gray-600 dark:text-gray-300 mb-8 px-4">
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
