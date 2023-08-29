import "./LogIn.css"
import { useState } from "react"
import { signIn } from "../../services/users"
import { Link } from "react-router-dom"
import {useNavigate} from "react-router-dom"

export default function LogIn({ setUser }) {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
    isError: false,
    errorMsg: '',
  });
  

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    })

    
  }
  
  const onSignIn = async (event) => {
    event.preventDefault();
    try {
      const user = await signIn(credentials)
      setUser(user);
      localStorage.setItem("user", JSON.stringify(user));
      navigate('/home');
   } catch (error) {
      console.error(error)
      setUser({
        isError: true,
        errorMsg: 'Invalid Credentials',
        email: '',
        password: '',
      })
    }
    
  }
  const { email, password } = credentials

  return (
    <div>
     <div className="flex-container">
         <div className="flex-form-container">
        <form className="flex-form" onSubmit={onSignIn}>
            <input type='text'
              placeholder='email'
              className="text"
              value={email}
              name="email"
              onChange={handleChange}
            />
            <input type='text'
              placeholder='password'
              className="text"
              value={password}
              name="password"
              onChange={handleChange}
              />
              <button className="submit-btn">Log In</button>
          </form>
          <div className="sign-up-div">
            Don't have an account <Link to={`/sign-up`}><button className="sign-up-btn">Sign up</button></Link>
          </div>
          
        </div>
        
          </div>
    </div>  
  )
}
