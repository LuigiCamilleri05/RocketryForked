export default function ContributorsList() {
  const members = [
    "John Borg",
    "Maria Attard",
    "Luke Camilleri",
    "Sophie Grech",
    "Elena Gauci",
  ];

  return (
    <section className="my-12 flex flex-col items-center text-center px-4">
      <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
        Contributors
      </h3>
      <ul className="flex flex-wrap justify-center gap-x-6 text-gray-700 dark:text-gray-300 text-lg">
        {members.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </section>
  );
}
