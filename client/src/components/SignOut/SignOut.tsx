import './SignOut.css';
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
  const handleSignOut = async () => {
    try {
      const resp = await logoutUser();
      if (resp) {
        setUser(null);
        navigate("/");
      }
    } catch (error: unknown) {
      const userId = user ? user._id : '';
      await errorLog({
        error_message: `An error occurred SignOut handleSignOut: ${error instanceof Error ? error.message : 'Unknown error'}`,
        user_id: userId
      });
    }
  }

  return (
    <button onClick={handleSignOut} className="sign-out-btn">
      Sign Out
    </button>
  )
}
