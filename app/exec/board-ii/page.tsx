import Header from "components/Header";
import Section from "components/Section";
import Footer from "components/Footer";
import Image from "next/image";
import Title from "components/Title";
import ExecTeam from "components/ExecTeam";
import SocialSidebar from "components/SideComponent";

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <SocialSidebar />
      <Header />
      <main>
        <Title>Executive Board 2024/2025</Title>
        <Section
          children={
            <Image
              src="/images/exec_team.jpeg"
              alt="Product Image"
              width={1000}
              height={1000}
              className="mx-auto mt-6"
            />
          }
        />
        <ExecTeam />
      </main>
      <Footer />
    </div>
  );
}
