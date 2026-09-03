import "./SignUp.css";
import axios from 'axios';
import { type PayloadCredentials, type User } from "../../App";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signUp, getUser, updateFollowing, updateFollowed } from "../../services/users";
import { errorLog } from "../../services/apiConfig";
import { TailSpin } from "react-loader-spinner";
import { FaEye, FaEyeSlash } from 'react-icons/fa';

interface SignUpCredentials {
  first_name: string;
  last_name: string;
  birthday: string;
  email: string;
  password: string;
  confirmPassword: string;
  isError: boolean;
  errorMsg: string;
}

interface SignUpProps {
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  setRerender: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function SignUp({ setUser, setRerender }: SignUpProps) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [credentials, setCredentials] = useState<SignUpCredentials>({
    first_name: "",
    last_name: "",
    birthday: "",
    email: "",
    password: "",
    confirmPassword: "",
    isError: false,
    errorMsg: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };


  const onSignUp = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const date = new Date();
    const year = date.getFullYear();
    const minimumYear = year - 13
    const birthdayYear = credentials.birthday.slice(0, 4)
    try {
      if (credentials.password === credentials.confirmPassword) {
        if (+birthdayYear <= minimumYear) {
          if (credentials.email.includes('@') && credentials.email.includes('.', credentials.email.length - 4)) {
            setLoading(true);
            const resp = await signUp(credentials) as PayloadCredentials;
            if (resp) {
              const user = await getUser(resp._id);
              setUser(user);
              setLoading(false);
              setRerender(prev => !prev)
              navigate("/home");
            }

          } else {
            setLoading(true);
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
            setLoading(false);
          }
        }
        else {
          setLoading(true);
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
          setLoading(false);
        }
      } else {
        setLoading(true);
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
        setLoading(false);
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        setLoading(true);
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
        setLoading(false);
      }
      await errorLog({ error_message: `An error occurred: ${(error as Error).message}`, user_id: `sign-up-error ${credentials.email}` });
    }
  }

  return (
    <div className="sign-up-container">
      <div className="form-container">
        <span className="sign-up-title">Sign up</span>
        <div className="credentials-error">
          {credentials.isError === true ? <p>{credentials.errorMsg} </p> : ""}
        </div>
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
            type="email"
            placeholder="Email"
            className="sign-up-text"
            value={credentials.email}
            name="email"
            required
            size={30}
            onChange={handleChange}
          />

          <div className="password-div">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              className="sign-up-text"
              value={credentials.password}
              name="password"
              required
              pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
              title="Must contain at least one number and one uppercase and lowercase letter, and at least 8 or more characters"
              onChange={handleChange}
            />

            <span className="password-span"
              onClick={togglePasswordVisibility}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <input
            type={showPassword ? 'text' : 'password'}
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
            type="date"
            placeholder="Birthday"
            className="input-date"
            value={credentials.birthday}
            name="birthday"
            required
            onChange={handleChange}
          />
          <button className="sign-up-btn">{loading ? <TailSpin
            height="19px"
            width="66px"
            color="red"
            ariaLabel="tail-spin-loading"
            radius="0"
            strokeWidth="4"
            visible={true} />
            : "Submit"}
          </button>
        </form>
        <div className="sign-in-div">
          Aready have an account? <Link to={"/"} className="log-in-link">Log in</Link>
        </div>
      </div>
    </div>
  );
}
