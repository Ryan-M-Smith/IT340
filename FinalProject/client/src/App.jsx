import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useState } from "react";

import Directory from "./pages/Directory.jsx";
import Home from "./pages/Home.jsx";
import LoginPage from "./pages/Login.jsx";
import Member from "./pages/Member.jsx";
import Navbar from "./components/Navbar.jsx";

export default function App() {
	const [user, setUser] = useState(() => {
		try {
			return JSON.parse(localStorage.getItem("user") || "null");
		} catch {
			return null;
		}
	});

	const logout = () => {
		localStorage.removeItem("token");
		localStorage.removeItem("user");
		setUser(null);
	};

	return (
		<BrowserRouter>
			<Navbar authenticated={user !== null} onLogout={logout}/>

			<Routes>
				<Route path="/" element={<Home/>}/>
				<Route path="/directory" element={<Directory/>}/>
				<Route path="/login" element={user? <Navigate to="/member" replace/> : <LoginPage onAuthenticated={setUser}/>}/>
				<Route path="/member" element={user? <Member user={user}/> : <Navigate to="/login" replace />} />
				<Route path="/admin" element={<Navigate to={user ? "/member" : "/login"} replace />} />
			</Routes>
		</BrowserRouter>
	);
}