import { signOut } from "../../services/users";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function SignOut({ setUser }) {
	const navigate = useNavigate();

	useEffect(() => {
		const signOutUser = async () => {
			try {
				await signOut();
				setUser(null);
				navigate("/");
			} catch (error) {
				console.error("An error occurred:", error.message);
			}
		};
		signOutUser();
	}, [setUser, navigate]);

	return null;
}
