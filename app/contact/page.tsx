import Header from "components/Header";
import Section from "components/Section";
import Footer from "components/Footer";
import Title from "components/Title";
import ContactForm from "components/ContactForm"; // 👈 import the new form
import SocialSidebar from "components/SideComponent";

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <SocialSidebar />
      <Header />
      <main>
        <Title>Contact Us</Title>
        <ContactForm /> {/* 👈 added here */}
      </main>
      <Footer />
    </div>
  );
}
