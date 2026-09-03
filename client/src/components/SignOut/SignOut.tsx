import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../../services/users";
import { type User } from "../../App";
import { errorLog } from "../../services/apiConfig";

interface SignOutProps {
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  user: User | null;
}
export default function SignOut({ setUser, user }: SignOutProps) {
  const navigate = useNavigate();

  useEffect(() => {
    const signOutUser = async () => {
      try {
        await logoutUser();
        setUser(null);
        navigate("/");
      } catch (error) {
        const userId = user ? user._id : '';
        await errorLog({ error_message: `An error occurred: ${(error as Error).message}`, user_id: userId });
      }
    };
    signOutUser();
  }, [setUser, navigate]);

  return null;
}
