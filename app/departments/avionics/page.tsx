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
					{/* Intro title + paragraph under header */}
					<div className="mb-10 text-center">
						<h1 className="text-4xl font-bold text-gray-900 mb-4">Avionics</h1>
						<p className="text-lg text-gray-700 max-w-3xl mx-auto">
							The Avionics team develops and integrates the electronics, flight computers
							and telemetry systems that make our rockets smart and controllable. We
							design, test and validate the hardware and firmware that run during flight.
						</p>
					</div>

					{/* Two-column section: text on left, random picture covering right */}
					<section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
						<div className="flex flex-col justify-center p-6 bg-white">
							<Title>Flight Electronics</Title>
							<Section>
								<p className="text-gray-800 leading-relaxed">
									Our avionics group focuses on building reliable flight computers, sensor
									suites and power distribution systems. We write embedded firmware, create
									fault-tolerant circuits, and provide the telemetry needed for recovery
									and post-flight analysis.
								</p>
							</Section>
						</div>

						<div className="w-full h-64 md:h-auto bg-gray-200">
							{/* Use CSS background to fetch a random image (avoids Next/Image external config) */}
							<div
								role="img"
								aria-label="Avionics sample"
								className="w-full h-full bg-center bg-cover"
								style={{ backgroundImage: `url('https://source.unsplash.com/random/1200x900?avionics,electronics,rocket')` }}
							/>
						</div>
					</section>
				</div>
			</main>

			<Footer />
		</div>
	);
}

