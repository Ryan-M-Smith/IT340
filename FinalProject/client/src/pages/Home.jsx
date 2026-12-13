import { Link } from "react-router-dom";
import { FaSeedling } from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

import SvgLogo from "../components/SvgLogo.jsx";

export default function Home() {
	return (
		<main className="container home-page">
			<section className="home-hero">
				<div className="home-copy">
					<p className="home-eyebrow">
						<FaSeedling className="home-eyebrow-icon" aria-hidden="true"/>
						A field guide to local flora
					</p>

					<h1> Make room for <em>native.</em> </h1>

					<p className="home-intro">
						Find plants that belong in your landscape. Explore a growing directory
						of native species and discover what works for your space.
					</p>

					<div className="home-actions">
						<Link className="home-primary" to="/directory">
							Explore the directory
							<FaArrowUpRightFromSquare className="home-arrow" aria-hidden="true"/>
						</Link>
						<Link className="home-secondary" to="/login">Member sign in</Link>
					</div>

					<p className="home-note">Search and filter by sunlight, soil, and bloom season.</p>
				</div>

				<SvgLogo/>
			</section>

			<section className="home-highlights" aria-label="Explore the directory">
				<article className="home-highlight">
					<span className="highlight-number">01</span>
					<h2>Find your fit</h2>
					<p>Filter plants by the sunlight and soil conditions in your garden.</p>
				</article>
				
				<article className="home-highlight">
					<span className="highlight-number">02</span>
					<h2>Plan for color</h2>
					<p>Browse bloom seasons to keep something growing through the year.</p>
				</article>
				
				<article className="home-highlight">
					<span className="highlight-number">03</span>
					<h2> Save your favorites </h2>
					<p>Keep promising plants handy as you explore the directory.</p>
				</article>
			</section>
		</main>
	);
}