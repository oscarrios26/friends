import "./App.css";
import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { verifyUser } from "./services/users";
import LogIn from "./screens/LogIn/LogIn";
import SignUp from "./screens/SignUp/SignUp";
import Home from "./screens/Home/Home";
import SignOut from "./components/SignOut/SignOut";
// import Profile from "./screens/Profile/Profile";

function App() {
	const [user, setUser] = useState({});
	const [rerender, setRerender] = useState(false);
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
				<Route
					path="/"
					element={<LogIn setUser={setUser} setRerender={setRerender} />}
				/>
				<Route path="/home" element={<Home user={user} setUser={setUser} />} />
				<Route path="/sign-up" element={<SignUp setUser={setUser} />} />
				<Route path="/sign-out" element={<SignOut setUser={setUser} />} />
				{/* <Route
					path="/profile/:userId"
					element={<Profile user={user} setRerender={setRerender} />}
				/> */}
			</Routes>
		</div>
	);
}

export default App;
