import { BrowserRouter, Routes, Route } from "react-router-dom";

import Directory from "./pages/Directory.jsx";
import Home from "./pages/Home.jsx";
import Navbar from "./components/Navbar.jsx";

export default function App() {
	return (
		<BrowserRouter>
			<Navbar isLoggedIn={false} onLogout={() => {}} />

			<Routes>
				<Route path="/" element={<Home />} index/>
				<Route path="/directory" element={<Directory />} />
			</Routes>
		</BrowserRouter>
	);
}