import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { verifyUser } from "./services/users";
import LogIn from "./screens/LogIn/LogIn";
import SignUp from "./screens/SignUp/SignUp";
import Home from "./screens/Home/Home";
import Profile from "./screens/Profile/Profile";
import SearchUsers from "./screens/SearchUsers/SearchUsers";
import SignOut from "./components/SignOut/SignOut";

function App() {
	const [user, setUser] = useState({});
	useEffect(() => {
		const fetchUser = async () => {
			const user = await verifyUser();
			user ? setUser(user) : setUser(null);
		};
		fetchUser();
	}, []);

	return (
		<div className="App">
			<Routes>
				<Route path="/sign-up" element={<SignUp setUser={setUser} />} />
				<Route path="/log-in" element={<LogIn setUser={setUser} />} />
				<Route path="/home" element={<Home user={user} setUser={setUser} />} />
				<Route path="/profile/:userId" element={<Profile mainUser={user} />} />
				<Route
					path="/search/:name/:userId"
					element={<SearchUsers mainUser={user} />}
				/>
				<Route path="/sign-out" element={<SignOut setUser={setUser} />} />
			</Routes>
		</div>
	);
}

export default App;
