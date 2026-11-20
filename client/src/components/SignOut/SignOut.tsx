import './SignOut.css';
import { useNavigate } from "react-router-dom";
import { useLogoutUserMutation } from "../../app/userApi";

export default function SignOut() {
    const navigate = useNavigate();
    const [logoutUser] = useLogoutUserMutation();


    const handleSignOut = async () => {
        try {
            await logoutUser().unwrap();
            localStorage.removeItem("accessToken");
            navigate("/");
        } catch (error: unknown) {
        }
    }

    return (
        <button onClick={handleSignOut} className="sign-out-btn">
            Sign Out
        </button>
    )
}
