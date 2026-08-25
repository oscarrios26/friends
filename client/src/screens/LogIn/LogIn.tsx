import "./LogIn.css";
import axios from 'axios';
import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signIn, createLink } from "../../services/users";
import { errorLog } from "../../services/apiConfig";
import { TailSpin } from "react-loader-spinner";
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { type User } from "../../App";
import Modal from "react-modal";
Modal.setAppElement("#root");

interface LogInProps {
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
}
interface LoginCredentials {
  email: string;
  password: string;
  isError: boolean;
  errorMsg: string;
}

export default function LogIn({ setUser }: LogInProps) {
  const navigate = useNavigate();
  const verificationRef = useRef<HTMLParagraphElement | null>(null);
  const divRef = useRef<HTMLDivElement | null>(null);
  const [modal, setModal] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: '',
    isError: false,
    errorMsg: '',
  })

  useEffect(() => {
    const logOut = () => {
      localStorage.removeItem("token");
    }
    logOut()
  }, [])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({
      ...credentials,
      [event.target.name]: event.target.value,
    })
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const closeModal = () => {
    setModal(false);
    setEmail('');
  }


  const onSignIn = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setLoading(true);
      const payload = await signIn(credentials) as User;
      if (payload) {
        setUser(payload);
        navigate("/home");
        setLoading(false);
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response) {

        if (error.response && error.response.status === 401) {
          setCredentials({
            isError: true,
            errorMsg: 'Invalid Credentials',
            email: '',
            password: '',
          })
          setLoading(false);
        } else if (error.response && error.response.status === 404) {
          {
            setCredentials({
              isError: true,
              errorMsg: 'No user found with that email',
              email: '',
              password: '',
            })
            setLoading(false);
          }
        }
      }
      await errorLog({ error_message: `An error occurred: ${(error as Error).message}`, user_id: `log-in-error ${credentials.email}` });
    }
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setLoading(true);
      const resp = await createLink({ email: email })
      if (resp) {
        setLoading(false);
        if (verificationRef.current) {
          verificationRef.current.textContent = "Link Sent"
        }
        if (divRef.current) {
          divRef.current.remove()
        }
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        setLoading(false);
        if (verificationRef.current) {
          verificationRef.current.textContent = "*No user found with that email*"
          verificationRef.current.style.color = "red"
          verificationRef.current.style.fontSize = "18px"
        }
      }
      await errorLog({ error_message: `An error occurred: ${(error as Error).message}`, user_id: `reset-pass-error ${email}` });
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
      <Modal isOpen={modal} className="password-modal" autoFocus={false}>
        <p className="exit-reset-modal" onClick={() => closeModal()}>X</p>
        <p className="reset-pass-p" ref={verificationRef}>Reset Password</p>
        <form action="POST" onSubmit={(event) => handleSubmit(event)}>
          <div className="reset-pass-div" ref={divRef}>
            <input type="text" placeholder="email" className="email-text" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <button className="reset-pass-btn">{loading ? <TailSpin
              height="15px"
              width="45px"
              color="red"
              ariaLabel="tail-spin-loading"
              radius="0"
              strokeWidth="4"
              visible={true} />
              : "Submit"
            }</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
