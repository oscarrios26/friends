import "./LogIn.css";
import axios from 'axios';
import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TailSpin } from "react-loader-spinner";
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useSignInMutation, useCreateLinkMutation } from "../../app/userApi";
import Modal from "react-modal";
Modal.setAppElement("#root");

interface LoginCredentials {
  email: string;
  password: string;
  isError: boolean;
  errorMsg: string;
}

const initialValues: LoginCredentials = {
  email: '',
  password: '',
  isError: false,
  errorMsg: '',
}

export default function LogIn() {
  const navigate = useNavigate();
  const [signInTrigger, { isLoading }] = useSignInMutation();
  const [createResetLinkTrigger, { isLoading: isSending }] = useCreateLinkMutation();

  const verificationRef = useRef<HTMLParagraphElement | null>(null);
  const divRef = useRef<HTMLDivElement | null>(null);

  const [modal, setModal] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [credentials, setCredentials] = useState<LoginCredentials>(initialValues)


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
  const onSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await signInTrigger(credentials).unwrap();
      navigate("/home");
    } catch (error: any) {
      const status = error?.status;
      const backendMessage = error?.data?.message;

      if (status === 401) {
        setCredentials({
          isError: true,
          errorMsg: 'Invalid Credentials',
          email: '',
          password: '',
        });
      } else if (status === 404) {
        setCredentials({
          isError: true,
          errorMsg: 'No user found with that email',
          email: '',
          password: '',
        });
      } else {
        setCredentials({
          ...credentials,
          isError: true,
          errorMsg: backendMessage || 'An unexpected error occurred.',
        });
      }
    }
  };


  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const resp = await createResetLinkTrigger({ email: email })
      if (resp) {
        if (verificationRef.current) {
          verificationRef.current.textContent = "Link Sent"
        }
        if (divRef.current) {
          divRef.current.remove()
        }
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        if (verificationRef.current) {
          verificationRef.current.textContent = "*No user found with that email*"
          verificationRef.current.style.color = "red"
          verificationRef.current.style.fontSize = "18px"
        }
      }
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
          <button className="log-in-btn">{isLoading ? <TailSpin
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
            <button className="reset-pass-btn">{isSending ? <TailSpin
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
