import PlantDirectory from "../components/PlantDirectory.jsx";

export default function Directory() {
	return (
		<main className="container">
			<header className="hero">
				<p className="hero-text">Native Plant Database</p>
				<h1>Explore the directory</h1>
				<p>Find native plants by name, sunlight, soil, and bloom season.</p>
			</header>

			<PlantDirectory />
		</main>
	);
}
