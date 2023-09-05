import "./App.css";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import LogIn from "./screens/LogIn/LogIn";
import SignUp from "./screens/SignUp/SignUp";
import Home from "./screens/Home/Home";
function App() {
	const [user, setUser] = useState(null);

	return (
		<div className="App">
			<Routes>
				<Route path="/home" element={<Home user={user} setUser={setUser} />} />
				<Route path="/" element={<LogIn setUser={setUser} />} />
				<Route path="/sign-up" element={<SignUp setUser={setUser} />} />
			</Routes>
		</div>
	);
}

export default App;
