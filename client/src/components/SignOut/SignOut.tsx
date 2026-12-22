import styles from './SignOut.module.css';
import { useNavigate } from "react-router-dom";
import { useLogoutUserMutation } from "../../app/userApi";
import * as Sentry from "@sentry/react";

export default function SignOut() {
    const navigate = useNavigate();
    const [logoutUser] = useLogoutUserMutation();


    const handleSignOut = async () => {
        try {
            await logoutUser().unwrap();
            localStorage.removeItem("accessToken");
            navigate("/");
        } catch (error: unknown) {
            Sentry.captureException(error);
        }
    }

    return (
        <button onClick={handleSignOut} className={styles["sign-out-btn"]}>
            Sign Out
        </button>
    )
}
