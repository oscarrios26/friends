import "./SignUp.css"
import { useState } from "react"
import { signUp } from "../../services/users"
import { useNavigate } from "react-router-dom"

export default function LogIn({setUser}) {
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    birthday: '',
    username: '',
    isError: false,
    errorMsg: '',
  });
  

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    })

   
  }
  
  const navigate = useNavigate()

  const onSignUp = async (event) => {
    event.preventDefault();
    try {
      const user = await signUp(credentials)
      setUser(user)
      navigate("/home")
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
  const { email, password, first_name, last_name, birthday, username } = credentials

  return (
    <div>
     
     <div className="flex-container">
         <div className="flex-form-container">
        <form className="flex-form-signup" onSubmit={onSignUp}>
            <input type='text'
              placeholder='first Name'
              className="text"
              value={first_name}
              name="first_name"
              onChange={handleChange}
            />
            <input type='text'
              placeholder='last Name'
              className="text"
              value={last_name}
              name="last_name"
              onChange={handleChange}
              />
            <input type='date'
              placeholder='birthday'
              className="text"
              value={birthday}
              name="birthday"
              onChange={handleChange}
              />
            <input type='text'
              placeholder='username'
              className="text"
              value={username}
              name="username"
              onChange={handleChange}
              />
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
              <button className="signup-btn">Sign Up</button>
          </form>

       </div>
          </div>
    </div>  
  )
}


