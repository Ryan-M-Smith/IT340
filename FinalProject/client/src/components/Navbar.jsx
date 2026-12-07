
export default function Navbar({ isLoggedIn, onLogout }) {
	return (
		<nav className="navbar">
			<span className="navbar-brand">Native Plant App</span>

			<ul className="links" aria-label="Main navigation">
				<li> <a href="/"> Home </a> </li>
				<li> <a href="/directory"> Directory </a> </li>
			</ul>

			<button>
				{isLoggedIn? "Sign Out" : "Sign In"}
			</button>
		</nav>
	)
}