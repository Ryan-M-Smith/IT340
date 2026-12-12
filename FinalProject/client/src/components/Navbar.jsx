import { Link } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
	return (
		<nav className="navbar">
			<Link className="navbar-brand" to="/" aria-label="Native Plant Guide home">
				<svg className="navbar-mark" viewBox="0 0 28 28" aria-hidden="true">
					<path d="M14 24V12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
					<path d="M14 15C7 15 4 11 5 5c6 0 10 3 9 10Z" fill="currentColor" />
					<path d="M14 19c0-6 4-10 10-10 0 6-3 10-10 10Z" fill="currentColor" opacity=".7" />
				</svg>
				<span>Native Plant Guide</span>
			</Link>

			<div className="links">
				<Link className="link" to="/"> Home </Link>
				<Link className="link" to="/directory"> Directory </Link>

				{user ? (
					<Link className="link" to="/admin"> Admin </Link>
				) : (
					<Link className="link" to="/login"> Login </Link>
				)}
			</div>

			{user && <button type="button" onClick={onLogout}>Sign out</button>}
		</nav>
	)
}