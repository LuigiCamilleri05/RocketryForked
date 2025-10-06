import React from "react";
import ExecCard from "./ExecCard";

const ExecTeam = () => {
  const team = [
    {
      image: "/images/alice.jpg",
      name: "Alice Johnson",
      role: "CEO",
    },
    {
      image: "/images/bob.jpg",
      name: "Bob Smith",
      role: "CTO",
    },
    {
      image: "/images/carol.jpg",
      name: "Carol Lee",
      role: "COO",
    },
    {
      image: "/images/david.jpg",
      name: "David Kim",
      role: "Lead Developer",
    },
    {
      image: "/images/erin.jpg",
      name: "Erin Chen",
      role: "Product Designer",
    },
    {
      image: "/images/frank.jpg",
      name: "Frank Liu",
      role: "Marketing Head",
    },
  ];

  return (
    <section className="container mx-auto px-4 py-12 bg-gray-50 dark:bg-gray-900 transition-colors duration-200 rounded-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-900 dark:text-white mb-4">
            Executive Team
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 font-light">
            Meet the amazing people driving our company forward.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, index) => (
            <ExecCard key={index} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExecTeam;
