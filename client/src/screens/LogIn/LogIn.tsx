import styles from "./LogIn.module.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TailSpin } from "react-loader-spinner";
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useSignInMutation, useCreateLinkMutation } from "../../app/userApi";
import Modal from "react-modal";
import * as Sentry from "@sentry/react";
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


  const [modal, setModal] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [credentials, setCredentials] = useState<LoginCredentials>(initialValues)
  const [errorMsg, setErrorMsg] = useState<string>('');



  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({
      ...credentials,
      [event.target.name]: event.target.value,
    })
  }

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  const closeModal = () => {
    setModal((prev) => !prev);
    setEmail('');
  }

  const errorMessage: Record<number, string> = {
    401: "Invalid Credentials",
    404: "No user found with that email",
  };

  const onSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg("");

    try {
      await signInTrigger(credentials).unwrap();
      navigate("/home");
    } catch (err: any) {
      const status = err?.originalStatus ?? err?.status;
      setErrorMsg(errorMessage[status] || err?.data?.message || "An unexpected error occurred.");
      setCredentials((prev) => ({ ...prev, password: "" }));
      Sentry.captureException(err);
    }
  };


  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg("");
    try {
      await createResetLinkTrigger({ email: email }).unwrap();
      setEmail('');
    } catch (error: unknown) {
      const err = error as { data?: { message?: string }, status?: number };
      setErrorMsg(
        err.status === 404
          ? "*No user found with that email*"
          : err?.data?.message || "Something went wrong."
      );
      Sentry.captureException(error);
    }
  };



  return (
    <div className={styles["log-in-container"]}>
      <div className={styles["flex-form-container"]}>
        <span className={styles["log-in-title"]}>Log in</span>
        {errorMsg && <span className={styles["error-msg"]}>{errorMsg}</span>}
        <form className={styles["log-in-form"]} onSubmit={onSignIn}>
          <input
            type="email"
            placeholder="Email"
            aria-label="Email"
            className={styles["sign-in-text"]}
            value={credentials.email}
            name="email"
            required
            onChange={handleChange}
          />
          <div className={styles["password-div"]}>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              aria-label="Password"
              className={styles["sign-in-text"]}
              value={credentials.password}
              name="password"
              required
              onChange={handleChange}
            />
            <span className={styles["password-log-in"]}
              onClick={togglePasswordVisibility}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          <button className={styles["log-in-btn"]}>{isLoading ? <TailSpin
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
        <div className={styles["sign-up-div"]}>
          Don't have an account? <Link to={`/sign-up`} className={styles["sign-up-link"]}> Sign up</Link>
        </div>
        <p className={styles["forgot-password"]} onClick={() => setModal((prev) => !prev)}>forgot password?</p>
      </div>

      <Modal isOpen={modal} onRequestClose={() => setModal((prev) => !prev)} className={styles["password-modal"]} autoFocus={false}>
        <p className={styles["exit-reset-modal"]} onClick={() => closeModal()}>X</p>
        <div className={styles["error-msg-div"]}>
          <p className={styles["reset-pass-p"]} style={errorMsg ? { color: "red", fontSize: "18px" } : undefined}>
            {isSending ? "Link Sent" : errorMsg || "Reset Password"}
          </p>
        </div>

        <form action="POST" onSubmit={(event) => handleSubmit(event)}>
          <div className={styles["reset-pass-div"]}>
            <input type="text" placeholder="email" className={styles["email-text"]} aria-label="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <button className={styles["reset-pass-btn"]}>{isSending ? <TailSpin
              height="20px"
              width="85px"
              color="red"
              ariaLabel="tail-spin-loading"
              radius="0"
              strokeWidth="4"
              visible={true} />
              : "Submit"
            }
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );

}
