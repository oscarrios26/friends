import "./App.css";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import LogIn from "./screens/LogIn/LogIn";
import SignUp from "./screens/SignUp/SignUp";
import Home from "./screens/Home/Home";
function App() {
	const [user, setUser] = useState(null);
	const [style, setStyle] = useState({
		visibility: "hidden",
		filter: "blur(0px)",
	});

	return (
		<div className="App">
			<Routes>
				<Route
					path="/home"
					element={
						<Home
							user={user}
							setUser={setUser}
							setStyle={setStyle}
							style={style}
						/>
					}
				/>
				<Route path="/" element={<LogIn setUser={setUser} />} />
				<Route path="/sign-up" element={<SignUp setUser={setUser} />} />
			</Routes>
		</div>
	);
}

export default App;
