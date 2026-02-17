import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function SignOut({ setUser }) {
  const navigate = useNavigate();

  useEffect(() => {
    const signOutUser = () => {
      localStorage.removeItem("token");
      setUser(null);
      navigate("/");
    };
    signOutUser();
  }, [setUser, navigate]);

  return null;
}
