const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 dark:bg-black shadow-sm text-gray-400 py-6 dark:border-t dark:border-gray-800">
      <div className="container mx-auto px-4 flex flex-wrap justify-center sm:justify-between items-center text-sm">
        <p className="ml-4">
          &copy; {currentYear} UM Rocketry. All rights reserved.{" "}
          Made by{" "}
          <a
            href="https://www.luigicamilleri.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline hover:text-blue-600 transition"
          >
            Luigi Camilleri
          </a>
        </p>
        <div className="flex space-x-4 mt-2 mr-4 sm:mt-0">
        </div>
      </div>
    </footer>
  );
};

export default Footer;
