import "./LogIn.css";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signIn, signOut } from "../../services/users";
import { TailSpin } from "react-loader-spinner";
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import Modal from "react-modal";
Modal.setAppElement("#root");

export default function LogIn({ setUser }) {
  const navigate = useNavigate();
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
    isError: false,
    errorMsg: '',
  })

  useEffect(() => {
    const logOut = async () => {
      try {
        await signOut();
      } catch (error) {
        console.error("An error occurred:", error.message);
      }
    }
    logOut()
  }, [])

  const handleChange = (event) => {
    setCredentials({
      ...credentials,
      [event.target.name]: event.target.value,
    })
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };


  const onSignIn = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      const payload = await signIn(credentials);
      if (payload) {
        setUser(payload);
        navigate("/home");
        setLoading(false);
      } else {
        setLoading(true);
        setCredentials({
          isError: true,
          errorMsg: 'Invalid Credentials',
          email: '',
          password: '',
        })
        setLoading(false);
      }
    } catch (error) {
      console.error("An error occurred:", error.message);
    }
  };

  return (
    <div className="log-in-container">
      <div className="flex-form-container">
        <span className="log-in-title">Log in</span>
        {credentials.isError === true ? <span className="error-msg">{credentials.errorMsg}</span> : <span className="error-msg"></span>}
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
          <div className="password-div">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              className="sign-in-text"
              value={credentials.password}
              name="password"
              required
              onChange={handleChange}
            />

            <span className="password-log-in"
              onClick={togglePasswordVisibility}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          <button className="log-in-btn">{loading ? <TailSpin
            height="19px"
            width="66px"
            color="red"
            ariaLabel="tail-spin-loading"
            radius="0"
            strokeWidth="4"
            visible={true} />
            : "Log In"}
          </button>
        </form>
        <div className="sign-up-div">
          Don't have an account? <Link to={`/sign-up`} className="sign-up-link"> Sign up</Link>
        </div>
        <p className="forgot-password" onClick={() => setModal(!modal)}>forgot password?</p>
      </div>
      <Modal isOpen={modal} className="password-modal">
        <p className="exit-reset-modal" onClick={() => setModal(!modal)}>X</p>
        <p className="reset-pass-p">Reset Password</p>
        <form action="POST">
          <div className="reset-pass-div">
            <input type="text" placeholder="email" className="email-text" required />
            <button className="reset-pass-btn">Submit</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
