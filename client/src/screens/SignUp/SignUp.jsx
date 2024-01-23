import "./SignUp.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signUp } from "../../services/users";

export default function LogIn({ setUser }) {
  const navigate = useNavigate();
  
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

  let date = new Date();
  let year = date.getFullYear();

	const onSignUp = async (event) => {
    event.preventDefault();
    let minimumBirthYear = year - 13
    let birthdayYear = credentials.birthday.slice(0, 4)
    try {
      if (+birthdayYear <= minimumBirthYear) {
        const payload = await signUp(credentials);
        setUser(payload);
        navigate("/home");
      }
      else {
        setCredentials({
        isError: true,
        errorMsg: "You need to be at least 13 years old to create an account. ",
        email: "",
        password: "",
      });
      }  
      } catch (error) {
      setCredentials({
        isError: true,
        errorMsg: "This email address has been taken. Do you already have an account?",
        email: "",
        password: "",
      });
    }
    } 

  return (
		<div className="sign-up-flex-container">
			<div className="form-container">
        <span className="sign-up-title">Sign up</span>
        {credentials.isError === true ? <span className="credential-error">{credentials.errorMsg}</span> : <span className="credential-error"></span>  }
				<form className="flex-form-signup" onSubmit={onSignUp}>
					<input
						type="text"
						placeholder="First Name"
						className="sign-up-text"
						value={credentials.first_name}
            name="first_name"
            required
						onChange={handleChange}
					/>
					<input
						type="text"
						placeholder="Last Name"
						className="sign-up-text"
						value={credentials.last_name}
            name="last_name"
            required
						onChange={handleChange}
          />
          <input
						type="password"
						placeholder="Password"
						className="sign-up-text"
						value={credentials.password}
            name="password"
            required
            pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
            title="Must contain at least one number and one uppercase and lowercase letter, and at least 8 or more characters"
						onChange={handleChange}
					/>
					<input
						type="email"
						placeholder="Email"
						className="sign-up-text"
						value={credentials.email}
            name="email"
            required
						onChange={handleChange}
          />
          <span className="birthday">Birthday:</span>
					<input
						type="date"
						placeholder="birthday"
						className="sign-up-text"
						value={credentials.birthday}
            name="birthday"
            required
						onChange={handleChange}
					/>
					<button className="sign-up-btn">Sign Up</button>
				</form>
				<div className="sign-in-div">
					Aready have an account? <Link to={"/"} className="log-in-link">Log in</Link>
				</div>
			</div>
      </div>
	);
}
