import { Link } from "react-router-dom";
import { FaLeaf } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Navbar({ authenticated, onLogout }) {
	const navigate = useNavigate();

	return (
		<nav className="navbar">
			<Link className="navbar-brand" to="/" aria-label="Native Plant Guide home">
				<FaLeaf className="navbar-mark" aria-hidden="true" />
				<span> Native Plant Guide </span>
			</Link>

			<div className="links">
				<Link className="link" to="/"> Home </Link>
				<Link className="link" to="/directory"> Directory </Link>
				{authenticated && <Link className="link" to="/admin"> Admin </Link>}
			</div>

			{authenticated? (
				<button type="button" onClick={onLogout}> Sign out </button>
			) : (
				<button type="button" onClick={() => navigate("/login")}> Sign in </button>
			)}
		</nav>
	)
}