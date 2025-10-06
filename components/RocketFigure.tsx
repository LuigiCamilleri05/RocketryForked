import Image from "next/image";

export default function RocketFigure() {
  return (
    <div className="flex flex-col items-center my-12">
      <Image
        src="/images/stats.jpeg" // replace with your rocket image
        alt="Merill I Rocket"
        width={400}
        height={400}
        className="rounded-lg shadow-lg"
      />
    </div>
  );
}
