import Header from "components/Header";
import Hero from "components/Hero";
import Footer from "components/Footer";
import Image from "next/image";
import SocialSidebar from "components/SideComponent";

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <SocialSidebar />
      <Header />
      <main>
        <Hero />
        <section className="flex justify-center my-12">
          <Image
            src="/images/rocket_cover.png" // <-- replace with your image path in /public/images/
            alt="UM Rocketry Logo"
            width={600}
            height={600}
            className="rounded-lg shadow-lg"
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}
