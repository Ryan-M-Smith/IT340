import { useNavigate } from "react-router-dom";

import Login from "../components/Login.jsx";
import Register from "../components/Register.jsx";

export default function LoginPage({ onAuthenticated }) {
	const navigate = useNavigate();

	const authenticate = (data) => {
		localStorage.setItem("token", data.token);
		localStorage.setItem("user", JSON.stringify(data.user));
		onAuthenticated(data.user);
		navigate("/member", { replace: true });
	};

	return (
		<main className="container">
			<header className="hero">
				<p className="hero-text"> Native Plant Membership </p>
				<h1> Sign in to manage plants </h1>
				<p> Sign in or create a member account to edit the plant catalog.</p>
			</header>

			<section className="auth-panel" aria-label="Member authentication">
				<Login onAuthenticated={authenticate}/>
				<Register/>
			</section>
		</main>
	);
}