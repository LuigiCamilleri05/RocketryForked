import Header from "components/Header";
import Section from "components/Section";
import Footer from "components/Footer";
import Title from "components/Title";
import Emblem from "components/Emblem";
import RocketFigure from "components/RocketFigure";
import ContributorsList from "components/ContributorsList";
import SocialSidebar from "components/SideComponent";

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <SocialSidebar />
      <Header />
      <main>
        <Title>Merill II</Title>

        <Emblem />
        <Section>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-900 dark:text-white mb-4">
            About the Merill II Project
          </h2>
        </Section>
        <Section>
          <p className="text-xl font-light">
            Merill I was our first student-built rocket, marking a milestone for UM Rocketry. 
            Designed, manufactured, and launched by our team, it represents the foundation of 
            rocketry research and innovation in Malta.
          </p>
        </Section>
        <RocketFigure />
        <ContributorsList />
      </main>
      <Footer />
    </div>
  );
}
