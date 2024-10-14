import "./SignUp.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signUp } from "../../services/users";

export default function LogIn({ setUser }) {
  const navigate = useNavigate();
  
	const [credentials, setCredentials] = useState({
		first_name: "",
		last_name: "",
    birthday: "",
    email: "",
		password: "",
		confirmPassword: "",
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
    let minimumYear = year - 13
    let birthdayYear = credentials.birthday.slice(0, 4)
    try {
      if (credentials.password === credentials.confirmPassword) {
        if (+birthdayYear <= minimumYear) {
          if (credentials.email.includes('@') && credentials.email.includes('.',credentials.email.length - 4)) {
            const payload = await signUp(credentials);
            setUser(payload);
            navigate("/home");
          } else {
            setCredentials({
            isError: true,
            errorMsg: "Please enter a valid email address.",
            first_name: "",
            last_name: "",
            birthday: "",
            email: "",
            password: "",
            confirmPassword: "",
            });
            }
        }
        else {
          setCredentials({
          isError: true,
          errorMsg: "You need to be at least 13 years old to create an account. ",
          first_name: "",
		      last_name: "",
		      birthday: "",
          email: "",
          password: "",
          confirmPassword: "",
          });
        }
      } else {
          setCredentials({
          isError: true,
          errorMsg: "Password don't match. ",
          first_name: "",
          last_name: "",
          birthday: "",
          email: "",
          password: "",
          confirmPassword: "",
          });
      }
    } catch (error) {
      setCredentials({
        isError: true,
        errorMsg: "This email address has been taken. Do you already have an account?",
        first_name: "",
        last_name: "",
        birthday: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    }
    } 

  return (
		<div className="sign-up-container">
			<div className="form-container">
        <span className="sign-up-title">Sign up</span>
        {credentials.isError === true ? <span className="credentials-error">{credentials.errorMsg}</span> : <span className="credential-error"></span>  }
				<form className="form-sign-up" onSubmit={onSignUp}>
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
						type="text"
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
						type="text"
						placeholder="Confirm Password"
						className="sign-up-text"
						value={credentials.confirmPassword}
            name="confirmPassword"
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
            size="30"
						onChange={handleChange}
          />
          <span className="birthday">Birthday:</span>
					{/* <input
						type="date"
						className="input-date"
						value={credentials.birthday}
            name="birthday"
            required
						onChange={handleChange}
					/> */}
          <input placeholder = "Date" class = "textbox-n" type = "date" onfocus = "(this.type = 'date')"  id = "date"/>

					<button className="sign-up-btn">Sign Up</button>
				</form>
				<div className="sign-in-div">
					Aready have an account? <Link to={"/"} className="log-in-link">Log in</Link>
				</div>
			</div>
      </div>
	);
}
