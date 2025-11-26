import React from "react";

interface SectionProps {
  children?: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ children }) => {
  return (
    <section className="container mx-auto py-4 px-4">
      <div className="w-full flex flex-col items-center space-y-3">
        {children}
      </div>
    </section>
  );
};

export default Section;
