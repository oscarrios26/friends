import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { verifyUser } from "./services/users";
import LogIn from "./screens/LogIn/LogIn";
import SignUp from "./screens/SignUp/SignUp";
import Home from "./screens/Home/Home";
import Profile from "./screens/Profile/Profile";
import SearchUsers from "./screens/SearchUsers/SearchUsers";
import SignOut from "./components/SignOut/SignOut";
import Friends from "./screens/Friends/Friends";
import Photos from "./screens/Photos/Photos";

function App() {
  const [user, setUser] = useState({});
  const [rerender, setRerender] = useState(false);
  const [reFresh, setRefresh] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      const payload = await verifyUser();
      payload ? setUser(payload) : setUser(null);
    };
    fetchUser();
  }, [rerender]);

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<LogIn setUser={setUser} />} />
        <Route path="/sign-up" element={<SignUp setUser={setUser} setRefresh={setRefresh} />} />
        <Route path="/home" element={<Home user={user} setUser={setUser} reFresh={reFresh} />} />
        <Route
          path="/profile/:userId"
          element={<Profile user={user} setRerender={setRerender} />}
        />
        <Route
          path="/search/:name/:userId"
          element={<SearchUsers user={user} />}
        />
        <Route
          path="/profile/:userId/friends"
          element={<Friends user={user} />}
        />
        <Route
          path="/profile/:userId/photos"
          element={<Photos user={user} />}
        />
        <Route path="/sign-out" element={<SignOut setUser={setUser} />} />
      </Routes>
    </div>
  );
}

export default App;
