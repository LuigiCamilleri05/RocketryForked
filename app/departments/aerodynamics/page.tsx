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
						<h1 className="text-4xl font-bold text-gray-900 mb-4">Aerodynamics</h1>
						<p className="text-lg text-gray-700 max-w-3xl mx-auto">
							Our Aerodynamics team develops the aerodynamic profiles and control surfaces
							for our rockets. We use CFD, wind-tunnel data and iterative prototyping to
							optimise stability and reduce drag.
						</p>
					</div>

					{/* Two-column section: text on left, random picture covering right */}
					<section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
						<div className="flex flex-col justify-center p-6 bg-white">
							<Title>Aerodynamic Design</Title>
							<Section>
								<p className="text-gray-800 leading-relaxed">
									The Aerodynamics group focuses on shaping the vehicle to achieve the
									desired flight performance. We analyse airflow, simulate lift and drag,
									and validate designs using both computational and experimental methods.
								</p>
							</Section>
						</div>

						<div className="w-full h-64 md:h-auto bg-gray-200">
							{/* Use CSS background to fetch a random image (avoids Next/Image external config) */}
							<div
								role="img"
								aria-label="Aerodynamics sample"
								className="w-full h-full bg-center bg-cover"
								style={{ backgroundImage: `url('https://source.unsplash.com/random/1200x900?rocket,aerodynamics')` }}
							/>
						</div>
					</section>
				</div>
			</main>

			<Footer />
		</div>
	);
}

