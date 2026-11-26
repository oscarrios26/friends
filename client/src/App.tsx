import { Routes, Route, Navigate, Outlet, useLocation, matchPath } from "react-router-dom";
import { skipToken } from "@reduxjs/toolkit/query";
import { useVerifyUserQuery, type User } from "./app/userApi";
import LogIn from "./screens/LogIn/LogIn";
import SignUp from "./screens/SignUp/SignUp";
import Home from "./screens/Home/Home";
import Profile from "./screens/Profile/Profile";
import SearchUsers from "./screens/SearchUsers/SearchUsers";
import Friends from "./screens/Friends/Friends";
import Photos from "./screens/Photos/Photos";
import ResetPass from "./screens/ResetPass/ResetPass";


interface ProtectedRouteProps {
  authenticatedUser: User | undefined;
  isLoading: boolean;
}

const ProtectedRoute = ({ authenticatedUser, isLoading }: ProtectedRouteProps) => {
  const hasToken = !!localStorage.getItem("accessToken");

  if (!hasToken) {
    return <Navigate to="/" replace />;
  }

  if (hasToken && !authenticatedUser && isLoading) {
    return <div className="loading-screen"></div>;
  }

  return <Outlet />;
};


function App() {
  const { pathname } = useLocation();

  const PROTECTED_PATHS = [
    "/home",
    "/profile/:userId",
    "/search/:first/:last/:userId",
    "/profile/:userId/friends",
    "/profile/:userId/photos",
  ];

  const isProtectedRoute = PROTECTED_PATHS.some((pattern) =>
    matchPath(pattern, pathname)
  );

  const { data: currentUser, isLoading } = useVerifyUserQuery(isProtectedRoute ? undefined : skipToken);

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<LogIn />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/reset-password/:userId/:token" element={<ResetPass />} />
        <Route element={<ProtectedRoute authenticatedUser={currentUser} isLoading={isLoading} />}>
          <Route path="/home" element={<Home />} />
          <Route path="/profile/:userId" element={<Profile />} />
          <Route path="/search/:first/:last/:userId" element={<SearchUsers />} />
          <Route path="/profile/:userId/friends" element={<Friends />} />
          <Route path="/profile/:userId/photos" element={<Photos />} />
        </Route>
        <Route path="*" element={<Navigate to={currentUser && currentUser._id ? "/home" : "/"} replace />} />
      </Routes>
    </div>
  );
}

export default App;
