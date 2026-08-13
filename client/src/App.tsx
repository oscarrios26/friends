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

interface Roles {
  basic: string;
  admin: string;
}
export interface Following {
  first_name: string;
  last_name: string;
  profile_pic: string;
  user_id: string;
}
interface Bio {
  gender: string;
  relationship_status: string;
  country: string;
  state: string;
  city: string;
  key?: string;
}
export interface User {
  _id: string;
  first_name: string;
  last_name: string;
  birthday: string;
  email: string;
  roles?: Roles[];
  following?: Following[];
  bio: Bio;
  exp: number;
}

export interface PayloadCredentials {
  _id: string;
  first_name: string;
  last_name: string;
  birthday: string;
  email: string;
  roles?: Roles[];
  following?: Following[];
  bio: Bio;
  error?: string;
  exp: number;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [rerender, setRerender] = useState<boolean>(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const payload = await verifyUser();
        payload ? setUser(payload) : setUser(null);
        console.log('this is payload', payload);
      } catch (error: unknown) {
        await errorLog({
          error_message: `An error occurred on verifyUser: ${error instanceof Error ? error.message : 'Unknown error'}`,
          user_id: user ? user._id : '',
        });
      }
    };
    fetchUser();
  }, [rerender]);

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<LogIn setUser={setUser} />} />
        <Route path="/sign-up" element={<SignUp setUser={setUser} setRerender={setRerender} />} />
        <Route path="/home" element={<Home user={user} rerender={rerender} setRerender={setRerender} />} />
        <Route path="/profile/:userId" element={<Profile user={user} setRerender={setRerender} />} />
        <Route path="/search/:first/:last/:userId" element={<SearchUsers user={user} setRerender={setRerender} />} />
        <Route path="/profile/:userId/friends" element={<Friends user={user} setRerender={setRerender} />} />
        <Route path="/profile/:userId/photos" element={<Photos user={user} setRerender={setRerender} />} />
        <Route path="/reset-password/:userId/:token" element={<ResetPass />} />
        <Route path="/sign-out" element={<SignOut setUser={setUser} />} />
      </Routes>
    </div>
  );
}

export default App;
