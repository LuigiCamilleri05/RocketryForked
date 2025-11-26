import React from "react";

interface TitleDepartmentProps {
  children?: React.ReactNode;
}

const TitleDepartment: React.FC<TitleDepartmentProps> = ({ children }) => {
  return (
    <section className="text-center md:mt-16 mx-4 sm:mx-8 md:mx-8 lg:mx-12">
      <h1 className="font-sans text-3xl tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl dark:text-white mb-6">
        {children}
      </h1>
    </section>
  );
};

export default TitleDepartment;
