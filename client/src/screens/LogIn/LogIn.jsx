import "./LogIn.css";
import { useState, useEffect } from "react";
import { signIn, signOut } from "../../services/users";
import { Link, useNavigate } from "react-router-dom";

export default function LogIn({ setUser }) {
  const navigate = useNavigate();
  
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
    isError: false,
    errorMsg: '',
    })
  
  useEffect(() => {
    const signOutt = async() => {
      await signOut();
    }
    signOutt()
  }, [])
  
  const handleChange = (event) => {
    setCredentials({
      ...credentials,
      [event.target.name]: event.target.value,
    })
  }
  
	const onSignIn = async (event) => {
		event.preventDefault();
		try { 
      const payload = await signIn(credentials);
      setUser(payload);
			navigate("/home");
    } catch (error) {
			setCredentials({
        isError: true,
        errorMsg: 'Invalid Credentials',
        email: '',
        password: '',
      })
		}
	};

  return (
    <div className="sign-in-flex-container">
      <div className="myFriendsTitle">myFriends</div>
      <div>
			<div className="flex-form-container">
        <span className="log-in-title">Log in</span>
        {credentials.isError === true ? <span className="error-msg">{credentials.errorMsg}</span> : <span className="error-msg"></span>  }
        <form className="log-in-form" onSubmit={onSignIn}>
					<input
						type="email"
						placeholder="Email"
						className="sign-in-text"
						value={credentials.email}
            name="email"
            required
						onChange={handleChange}
					/>
					<input
						type="password"
						placeholder="Password"
						className="sign-in-text"
						value={credentials.password}
            name="password"
            required
						onChange={handleChange}
					/>
					<button className="log-in-btn">Log In</button>
				</form>
				<div className="sign-up-div">
					Don't have an account? <Link to={`/sign-up`} className="sign-up-link"> Sign up</Link>
				</div>
        </div>
        </div>
      </div>
	);
}
