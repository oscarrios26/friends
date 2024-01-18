import "./LogIn.css";
import { useState, useEffect } from "react";
import { signIn, signOut } from "../../services/users";
import { Link, useNavigate } from "react-router-dom";

export default function LogIn({ setUser }) {

  const [form, setForm] = useState({
    email: '',
    password: '',
    isError: false,
    errorMsg: '',
    })
  

  const navigate = useNavigate();

  useEffect(() => {
    const signOutt = async() => {
      await signOut();
    }
    signOutt()
  }, [])
  
  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })
  }
  
	const onSignIn = async (event) => {
		event.preventDefault();
		try { 
      const token = await signIn(form);
      setUser(token);
			navigate("/home");
    } catch (error) {
			setForm({
        isError: true,
        errorMsg: 'Invalid Credentials',
        email: '',
        password: '',
      })
		}
	};

	return (
		<div className="flex-container">
			<div className="flex-form-container">
        <span className="login-title">Log in</span>
        {form.isError === true ? <span className="errorMsg">{form.errorMsg}</span> : <span className="errorMsg"></span>  }
        <form className="login-form" onSubmit={onSignIn}>
					<input
						type="text"
						placeholder="email"
						className="text"
						value={form.email}
            name="email"
            required
						onChange={handleChange}
					/>
					<input
						type="text"
						placeholder="password"
						className="text"
						value={form.password}
            name="password"
            required
						onChange={handleChange}
					/>
					<button className="login-btn">Log In</button>
				</form>
				<div className="sign-up-div">
					Don't have an account? <Link to={`/sign-up`} className="sign-up-btn"> Sign up</Link>
				</div>
			</div>
		</div>
	);
}
