import { Link } from "react-router-dom";
import { FaSeedling } from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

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

				<div className="home-art" aria-hidden="true">
					<svg viewBox="0 0 440 400" role="presentation">
						<circle cx="220" cy="200" r="172" fill="#e9f3e7" />
						<circle cx="220" cy="200" r="143" fill="none" stroke="#c7ddc5" strokeWidth="1.5" strokeDasharray="3 8" />
						<circle cx="353" cy="90" r="13" fill="#e7b86c" />
						<circle cx="92" cy="300" r="8" fill="#d2a27a" />
						<path d="M219 354 C215 282 223 218 220 119" fill="none" stroke="#537a5a" strokeWidth="7" strokeLinecap="round" />
						<path d="M218 273 C186 235 151 217 116 205" fill="none" stroke="#537a5a" strokeWidth="5" strokeLinecap="round" />
						<path d="M221 238 C254 200 285 178 322 163" fill="none" stroke="#537a5a" strokeWidth="5" strokeLinecap="round" />
						<path d="M218 187 C187 154 174 124 169 93" fill="none" stroke="#537a5a" strokeWidth="5" strokeLinecap="round" />
						<path d="M221 153 C244 123 260 98 264 69" fill="none" stroke="#537a5a" strokeWidth="5" strokeLinecap="round" />
						<path d="M118 205 C128 166 160 157 191 176 C183 209 154 225 118 205Z" fill="#78a878" />
						<path d="M322 163 C301 128 269 132 245 157 C260 186 291 189 322 163Z" fill="#9abe8d" />
						<path d="M169 93 C202 104 212 132 202 161 C169 154 154 127 169 93Z" fill="#9abe8d" />
						<path d="M264 69 C231 81 219 108 229 138 C262 130 278 103 264 69Z" fill="#6e9a6d" />
						<path d="M220 119 C195 99 199 70 220 50 C245 68 247 97 220 119Z" fill="#537a5a" />
						<path d="M220 354 C190 355 171 350 153 339" fill="none" stroke="#537a5a" strokeWidth="4" strokeLinecap="round" />
						<path d="M220 354 C249 355 269 350 286 339" fill="none" stroke="#537a5a" strokeWidth="4" strokeLinecap="round" />
					</svg>
				</div>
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