import React from "react";
import Image from "next/image";

interface ExecCardProps {
  image: string; // path to team member photo
  name: string;
  role: string;
}

const ExecCard: React.FC<ExecCardProps> = ({ image, name, role }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md transition-colors duration-200 text-center">
      <div className="w-32 h-32 mx-auto mb-4">
        <Image
          src={image}
          alt={name}
          width={128}
          height={128}
          className="rounded-full object-cover"
        />
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">{name}</h3>
      <p className="text-gray-600 dark:text-gray-300 font-light">{role}</p>
    </div>
  );
};

export default ExecCard;
