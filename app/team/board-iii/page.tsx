import Header from "components/Header";
import Section from "components/Section";
import Footer from "components/Footer";
import Image from "next/image";
import Title from "components/Title";
import { client } from "../../../sanity/lib/client";
import { urlFor } from "../../../sanity/lib/image";

interface ExecCardProps {
  image: string;
  name: string;
  role: string;
}

const ExecCard: React.FC<ExecCardProps> = ({ image, name, role }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center">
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

export default async function Page() {
  const data = await client.fetch(`
  *[_type == "execBoard3"][0]{
    title,
    description,
    mainImage,
    teamSectionTitle,
    teamSectionSubtitle,
    team[]{
      name,
      role,
      image
    }
  }
`);


  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <Header />
      <main>
        <Title>{data?.title || "Executive Board"}</Title>
        {data?.mainImage && (
          <Section>
            <Image
              src={urlFor(data.mainImage).url()}
              alt="Executive Board Main Image"
              width={1000}
              height={1000}
              className="mx-auto mt-6 rounded-lg"
            />
          </Section>
        )}
        <section className="container mx-auto px-4 py-12 bg-gray-50 dark:bg-gray-900 rounded-lg">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl text-gray-900 dark:text-white mb-4">
              {data?.teamSectionTitle || "Executive Team"}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 font-light">
              {data?.teamSectionSubtitle ||
                "Meet the amazing people driving our team forward."}
            </p>
          </div>

          {/* Featured top lead */}
          {(() => {
            const leads = [
              { dept: "Aerodynamics", name: "Alex Camilleri", image: "/placeholder.jpg", quote: "Design with the wind in mind — small changes make big flights." },
              { dept: "Avionics", name: "Sara Vella", image: "/placeholder.jpg", quote: "Precision and patience — code and hardware must sing together." },
              { dept: "Marketing", name: "Luca Grech", image: "/placeholder.jpg", quote: "Tell the story well; people will follow the mission." },
              { dept: "Payload", name: "Maya Farruglia", image: "/placeholder.jpg", quote: "Every gram counts — keep curiosity light and focused." },
              { dept: "Propulsion", name: "Daniela Xuereb", image: "/placeholder.jpg", quote: "Push boundaries safely — thrust is earned, not guessed." },
              { dept: "Recovery", name: "Ethan Borg", image: "/placeholder.jpg", quote: "Bring it home — plan for return as carefully as launch." },
              { dept: "Safety", name: "Noah Zahra", image: "/placeholder.jpg", quote: "Safety first, always — a brave team is a safe team." },
              { dept: "Structure", name: "Olivia Azzopardi", image: "/placeholder.jpg", quote: "Strong foundations enable higher aspirations." },
            ];

            const lead0 = leads[0];
            const lead1 = leads[1];
            const lead2 = leads[2];
            const lead3 = leads[3];
            const lead4 = leads[4];
            const lead5 = leads[5];
            const lead6 = leads[6];
            const lead7 = leads[7];


            return (
              <>
                <div className="mt-10">
                  <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                    <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 shadow">
                      <Image src={lead0.image} alt={lead0.name} width={144} height={144} className="object-cover" />
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm max-w-xl text-center md:text-left">
                      <div className="text-sm text-gray-500 dark:text-gray-300 mb-2">{lead0.dept} Lead</div>
                      <div className="text-lg italic text-gray-700 dark:text-gray-200">“{lead0.quote}”</div>
                      <div className="mt-3 font-semibold text-gray-900 dark:text-white">{lead0.name}</div>
                    </div>
                  </div>
                </div>

                {/* Members grid (rest of the team) */}
                <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {data?.team?.map((member: any, index: number) => (
                    <ExecCard
                      key={index}
                      image={member.image ? urlFor(member.image).url() : "/placeholder.jpg"}
                      name={member.name}
                      role={member.role}
                    />
                  ))}
                </div>

                {/* Featured bottom lead */}
                <div className="mt-12">
                  <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                    <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 shadow">
                      <Image src={lead1.image} alt={lead1.name} width={144} height={144} className="object-cover" />
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm max-w-xl text-center md:text-left">
                      <div className="text-sm text-gray-500 dark:text-gray-300 mb-2">{lead1.dept} Lead</div>
                      <div className="text-lg italic text-gray-700 dark:text-gray-200">“{lead1.quote}”</div>
                      <div className="mt-3 font-semibold text-gray-900 dark:text-white">{lead1.name}</div>
                    </div>
                  </div>
                </div>

                 {/* Members grid (rest of the team) */}
                <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {data?.team?.map((member: any, index: number) => (
                    <ExecCard
                      key={index}
                      image={member.image ? urlFor(member.image).url() : "/placeholder.jpg"}
                      name={member.name}
                      role={member.role}
                    />
                  ))}
                </div>

                {/* Additional featured leads 2..7 */}
                <div className="mt-12">
                  <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                    <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 shadow">
                      <Image src={lead2.image} alt={lead2.name} width={144} height={144} className="object-cover" />
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm max-w-xl text-center md:text-left">
                      <div className="text-sm text-gray-500 dark:text-gray-300 mb-2">{lead2.dept} Lead</div>
                      <div className="text-lg italic text-gray-700 dark:text-gray-200">“{lead2.quote}”</div>
                      <div className="mt-3 font-semibold text-gray-900 dark:text-white">{lead2.name}</div>
                    </div>
                  </div>
                </div>

                   {/* Members grid (rest of the team) */}
                <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {data?.team?.map((member: any, index: number) => (
                    <ExecCard
                      key={index}
                      image={member.image ? urlFor(member.image).url() : "/placeholder.jpg"}
                      name={member.name}
                      role={member.role}
                    />
                  ))}
                </div>

                <div className="mt-12">
                  <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                    <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 shadow">
                      <Image src={lead3.image} alt={lead3.name} width={144} height={144} className="object-cover" />
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm max-w-xl text-center md:text-left">
                      <div className="text-sm text-gray-500 dark:text-gray-300 mb-2">{lead3.dept} Lead</div>
                      <div className="text-lg italic text-gray-700 dark:text-gray-200">“{lead3.quote}”</div>
                      <div className="mt-3 font-semibold text-gray-900 dark:text-white">{lead3.name}</div>
                    </div>
                  </div>
                </div>
                  
                   {/* Members grid (rest of the team) */}
                <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {data?.team?.map((member: any, index: number) => (
                    <ExecCard
                      key={index}
                      image={member.image ? urlFor(member.image).url() : "/placeholder.jpg"}
                      name={member.name}
                      role={member.role}
                    />
                  ))}
                </div>

                <div className="mt-12">
                  <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                    <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 shadow">
                      <Image src={lead4.image} alt={lead4.name} width={144} height={144} className="object-cover" />
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm max-w-xl text-center md:text-left">
                      <div className="text-sm text-gray-500 dark:text-gray-300 mb-2">{lead4.dept} Lead</div>
                      <div className="text-lg italic text-gray-700 dark:text-gray-200">“{lead4.quote}”</div>
                      <div className="mt-3 font-semibold text-gray-900 dark:text-white">{lead4.name}</div>
                    </div>
                  </div>
                </div>

                   {/* Members grid (rest of the team) */}
                <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {data?.team?.map((member: any, index: number) => (
                    <ExecCard
                      key={index}
                      image={member.image ? urlFor(member.image).url() : "/placeholder.jpg"}
                      name={member.name}
                      role={member.role}
                    />
                  ))}
                </div>

                <div className="mt-12">
                  <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                    <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 shadow">
                      <Image src={lead5.image} alt={lead5.name} width={144} height={144} className="object-cover" />
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm max-w-xl text-center md:text-left">
                      <div className="text-sm text-gray-500 dark:text-gray-300 mb-2">{lead5.dept} Lead</div>
                      <div className="text-lg italic text-gray-700 dark:text-gray-200">“{lead5.quote}”</div>
                      <div className="mt-3 font-semibold text-gray-900 dark:text-white">{lead5.name}</div>
                    </div>
                  </div>
                </div>
                  
                   {/* Members grid (rest of the team) */}
                <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {data?.team?.map((member: any, index: number) => (
                    <ExecCard
                      key={index}
                      image={member.image ? urlFor(member.image).url() : "/placeholder.jpg"}
                      name={member.name}
                      role={member.role}
                    />
                  ))}
                </div>

                <div className="mt-12">
                  <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                    <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 shadow">
                      <Image src={lead6.image} alt={lead6.name} width={144} height={144} className="object-cover" />
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm max-w-xl text-center md:text-left">
                      <div className="text-sm text-gray-500 dark:text-gray-300 mb-2">{lead6.dept} Lead</div>
                      <div className="text-lg italic text-gray-700 dark:text-gray-200">“{lead6.quote}”</div>
                      <div className="mt-3 font-semibold text-gray-900 dark:text-white">{lead6.name}</div>
                    </div>
                  </div>
                </div>

                   {/* Members grid (rest of the team) */}
                <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {data?.team?.map((member: any, index: number) => (
                    <ExecCard
                      key={index}
                      image={member.image ? urlFor(member.image).url() : "/placeholder.jpg"}
                      name={member.name}
                      role={member.role}
                    />
                  ))}
                </div>

                <div className="mt-12">
                  <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                    <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 shadow">
                      <Image src={lead7.image} alt={lead7.name} width={144} height={144} className="object-cover" />
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm max-w-xl text-center md:text-left">
                      <div className="text-sm text-gray-500 dark:text-gray-300 mb-2">{lead7.dept} Lead</div>
                      <div className="text-lg italic text-gray-700 dark:text-gray-200">“{lead7.quote}”</div>
                      <div className="mt-3 font-semibold text-gray-900 dark:text-white">{lead7.name}</div>
                    </div>
                  </div>
                </div>

                 {/* Members grid (rest of the team) */}
                <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {data?.team?.map((member: any, index: number) => (
                    <ExecCard
                      key={index}
                      image={member.image ? urlFor(member.image).url() : "/placeholder.jpg"}
                      name={member.name}
                      role={member.role}
                    />
                  ))}
                </div>
              </>
            );
          })()}
        </section>
      </main>
      <Footer />
    </div>
  );
}
