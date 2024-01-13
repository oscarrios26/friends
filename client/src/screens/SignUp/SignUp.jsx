import "./SignUp.css";
import { useState } from "react";
import { signUp } from "../../services/users";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function LogIn({ setUser }) {
	const [credentials, setCredentials] = useState({
		email: "",
		password: "",
		first_name: "",
		last_name: "",
		birthday: "",
		isError: false,
		errorMsg: "",
	});

	const handleChange = (e) => {
		setCredentials({
			...credentials,
			[e.target.name]: e.target.value,
		});
	};

	const navigate = useNavigate();

	const onSignUp = async (event) => {
		event.preventDefault();
		try {
			const user = await signUp(credentials);
			setUser(user);
			navigate("/home");
		} catch (error) {
			setCredentials({
				isError: true,
				errorMsg: "This email address has been taken. Do you already have an account?",
				email: "",
				password: "",
			});
		}
	};
	const { email, password, first_name, last_name, birthday } =
		credentials;

	return (
		<div className="flex-container">
			<div className="signup-container">
        <span className="signup-title">Sign up</span>
        {credentials.isError === true ? <span className="emailMsg">{credentials.errorMsg}</span> : <span className="emailMsg"></span>  }
				<form className="flex-form-signup" onSubmit={onSignUp}>
					<input
						type="text"
						placeholder="First Name"
						className="su-text"
						value={first_name}
            name="first_name"
            required
						onChange={handleChange}
					/>
					<input
						type="text"
						placeholder="Last Name"
						className="su-text"
						value={last_name}
            name="last_name"
            required
						onChange={handleChange}
          />
          <input
						type="text"
						placeholder="password"
						className="su-text"
						value={password}
            name="password"
            required
						onChange={handleChange}
					/>
					<input
						type="text"
						placeholder="email"
						className="su-text"
						value={email}
            name="email"
            required
						onChange={handleChange}
          />
          <span className="birthday">Birthday:</span>
					<input
						type="date"
						placeholder="birthday"
						className="su-text"
						value={birthday}
            name="birthday"
            required
						onChange={handleChange}
					/>
					<button className="signup-btn">Sign Up</button>
				</form>
				<div className="signin-link">
					Aready have an account? <Link to={"/"}>Log in</Link>
				</div>
			</div>
		</div>
	);
}
