import Header from "components/Header";
import Footer from "components/Footer";
import Section from "components/Section";
import Title from "components/Title";

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="mb-10 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Recovery</h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              The Recovery team ensures our rockets and payloads return safely. We design
              parachute systems, deployment mechanisms and tracking solutions.
            </p>
          </div>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <div className="flex flex-col justify-center p-6 bg-white">
              <Title>Parachutes & Tracking</Title>
              <Section>
                <p className="text-gray-800 leading-relaxed">
                  Recovery develops reliable deployment sequences and chooses materials and
                  hardware to ensure safe descent and recovery. We integrate GPS and radio
                  trackers for rapid retrieval.
                </p>
              </Section>
            </div>

            <div className="w-full h-64 md:h-auto bg-gray-200">
              <div
                role="img"
                aria-label="Recovery sample"
                className="w-full h-full bg-center bg-cover"
                style={{ backgroundImage: `url('https://source.unsplash.com/random/1200x900?parachute,recovery,rocket')` }}
              />
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
