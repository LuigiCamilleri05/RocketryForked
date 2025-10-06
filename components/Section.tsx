import React from "react";

interface SectionProps {
  children?: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ children }) => {
  return (
    <section className="container mx-auto py-24 px-4 md:px-6">
      <div className="w-full flex justify-center">
        {children}
      </div>
    </section>
  );
};

export default Section;
