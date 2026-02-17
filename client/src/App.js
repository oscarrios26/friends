import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { verifyUser } from "./services/users";
import { errorLog } from "./services/apiConfig";
import LogIn from "./screens/LogIn/LogIn";
import SignUp from "./screens/SignUp/SignUp";
import Home from "./screens/Home/Home";
import Profile from "./screens/Profile/Profile";
import SearchUsers from "./screens/SearchUsers/SearchUsers";
import SignOut from "./components/SignOut/SignOut";
import Friends from "./screens/Friends/Friends";
import Photos from "./screens/Photos/Photos";
import ResetPass from "./screens/ResetPass/ResetPass";

function App() {
  const [user, setUser] = useState({});
  const [rerender, setRerender] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const payload = await verifyUser();
        payload ? setUser(payload) : setUser(null);
      } catch (error) {
        await errorLog({ error_message: `An error occurred on verifyUser: ${error.message}` });
      }
    };
    fetchUser();
  }, [rerender]);

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<LogIn setUser={setUser} />} />
        <Route path="/sign-up" element={<SignUp setUser={setUser} setRerender={setRerender} />} />
        <Route path="/home" element={<Home user={user} setUser={setUser} rerender={rerender} />} />
        <Route
          path="/profile/:userId"
          element={<Profile user={user} setRerender={setRerender} />}
        />
        <Route
          path="/search/:first/:last/:userId"
          element={<SearchUsers user={user} setRerender={setRerender} />}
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
        <Route path="/reset-password/:userId/:token" element={<ResetPass />} />
      </Routes>
    </div>
  );
}

export default App;
