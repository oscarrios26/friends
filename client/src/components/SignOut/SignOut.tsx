import './SignOut.css';
import { useNavigate } from "react-router-dom";
import { useLogoutUserMutation } from "../../app/userApi";

export default function SignOut() {
    const navigate = useNavigate();
    const [logoutUser] = useLogoutUserMutation();


    const handleSignOut = async () => {
        try {
            const resp = await logoutUser().unwrap();
            navigate("/");
        } catch (error: unknown) {
        } finally {
            localStorage.removeItem("accessToken");
            navigate("/", { replace: true });
        }
    }

    return (
        <button onClick={handleSignOut} className="sign-out-btn">
            Sign Out
        </button>
    )
}
