import { Link } from "react-router-dom";

export default function Navbar({ isLoggedIn, onLogout }) {
	return (
		<nav className="navbar">
			<span className="navbar-brand">Native Plant App</span>

			<div className="links">
				<Link className="link" to="/"> Home </Link>
				<Link className="link" to="/directory"> Directory </Link>
			</div>

			<button>
				{isLoggedIn? "Sign Out" : "Sign In"}
			</button>
		</nav>
	)
}