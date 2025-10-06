import Image from "next/image";

export default function Emblem() {
  return (
    <div className="flex justify-center my-8">
      <Image
        src="/images/merill-emblem.png" // replace with your emblem image
        alt="Merill I Emblem"
        width={200}
        height={200}
        className="rounded-lg shadow-md"
      />
    </div>
  );
}
