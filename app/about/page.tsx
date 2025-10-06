import Header from "components/Header";
import Section from "components/Section";
import Footer from "components/Footer";
import Title from "components/Title";
import SocialSidebar from "components/SideComponent";


export default function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <SocialSidebar />
      <Header />
      <main>
        <Title>About Us</Title>
        <Section
          children={
            <>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-900 dark:text-white mb-4">
                About the Rocketry Team
              </h2>

            </>
          }
        />
        <Section
          children={
            <> 
              <p className="text-s sm:text-s md:text-s lg:text-s text-gray-900 dark:text-white mb-4">
                Our Mission
              </p>
            </>
          }
        />
      </main>
      <Footer />
    </div>
  );
}
