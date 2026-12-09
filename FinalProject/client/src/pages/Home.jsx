import { Link } from "react-router-dom";

export default function Home() {
	return (
		<main className="container">
			<header className="hero">
				<p className="hero-text">Native Plant Database</p>
				<h1>Discover native plants</h1>
				<p>Explore the catalog to find plants by sunlight, soil, and bloom season.</p>
				<Link className="home-link" to="/directory">Browse the directory</Link>
			</header>
		</main>
	);
}