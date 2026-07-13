import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { type User } from "../../App";

interface SignOutProps {
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
}
export default function SignOut({ setUser }: SignOutProps) {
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
