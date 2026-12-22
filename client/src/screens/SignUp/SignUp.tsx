import styles from './SignUp.module.css';
import { useSignUpMutation } from "../../app/userApi"
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { TailSpin } from "react-loader-spinner";
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import * as Sentry from "@sentry/react";

interface SignUpCredentials {
    first_name: string;
    last_name: string;
    birthday: string;
    email: string;
    password: string;
    confirmPassword: string;
}

const initialValures: SignUpCredentials = {
    first_name: "",
    last_name: "",
    birthday: "",
    email: "",
    password: "",
    confirmPassword: "",
}

interface errorMessage {
    message: string;
    isError: boolean;
}

const initialErrorMessage: errorMessage = {
    message: "",
    isError: false,
}

export default function SignUp() {
    const navigate = useNavigate();
    const [signUp, { isLoading }] = useSignUpMutation();

    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [credentials, setCredentials] = useState<SignUpCredentials>(initialValures);
    const [errorMsg, setErrorMsg] = useState<errorMessage>(initialErrorMessage);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value,
        });
    };

    const togglePasswordVisibility = () => {
        setShowPassword((prev) => !prev);
    };

    const onSignUp = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setErrorMsg(initialErrorMessage);

        if (credentials.password !== credentials.confirmPassword) {
            setErrorMsg({ message: "Passwords don't match.", isError: true });
            return;
        }

        const minimumYear = new Date().getFullYear() - 13;
        const birthdayYear = Number(credentials.birthday.slice(0, 4));
        if (!birthdayYear || birthdayYear > minimumYear) {
            setErrorMsg({ message: "You need to be at least 13 years old to create an account.", isError: true });
            return;
        }

        try {
            const { confirmPassword, ...payload } = credentials;
            await signUp(payload).unwrap();
            navigate("/home");
        } catch (error: unknown) {
            const err = error as { data?: { message?: string }, status?: number };
            if (err.status === 409) {
                setErrorMsg({
                    message: "This email address has been taken. Do you already have an account?",
                    isError: true,
                });
            } else {
                setErrorMsg({
                    message: "Something went wrong. Please try again.",
                    isError: true,
                });
            }
            Sentry.captureException(error);
        }
    }


    return (
        <div className={styles["sign-up-container"]}>
            <div className={styles["form-container"]}>
                <span className={styles["sign-up-title"]}>Sign up</span>
                <div className={styles["credentials-error"]}>
                    {errorMsg.isError && <p>{errorMsg.message}</p>}
                </div>
                <form className={styles["form-sign-up"]} onSubmit={onSignUp}>
                    <input
                        type="text"
                        placeholder="First Name"
                        aria-label="First Name"
                        className={styles["sign-up-text"]}
                        value={credentials.first_name}
                        name="first_name"
                        required
                        onChange={handleChange}
                    />
                    <input
                        type="text"
                        placeholder="Last Name"
                        aria-label="Last Name"
                        className={styles["sign-up-text"]}
                        value={credentials.last_name}
                        name="last_name"
                        required
                        onChange={handleChange}
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        aria-label="Email"
                        className={styles["sign-up-text"]}
                        value={credentials.email}
                        name="email"
                        required
                        size={30}
                        onChange={handleChange}
                    />
                    <div className={styles["password-div"]}>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Password"
                            className={styles["sign-up-text"]}
                            aria-label="Password"
                            value={credentials.password}
                            name="password"
                            required
                            pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                            title="Must contain at least one number and one uppercase and lowercase letter, and at least 8 or more characters"
                            onChange={handleChange}
                        />
                        <span className={styles["password-span"]}
                            onClick={togglePasswordVisibility}
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </span>
                    </div>
                    <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Confirm Password"
                        className={styles["sign-up-text"]}
                        aria-label="Confirm Password"
                        value={credentials.confirmPassword}
                        name="confirmPassword"
                        required
                        pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                        title="Must contain at least one number and one uppercase and lowercase letter, and at least 8 or more characters"
                        onChange={handleChange}
                    />
                    <input
                        type={credentials.birthday ? "date" : "text"}
                        onFocus={(e) => (e.currentTarget.type = "date")}
                        onBlur={(e) => {
                            if (!e.currentTarget.value) e.currentTarget.type = "text";
                        }}
                        placeholder="Birthday"
                        aria-label="Birthday"
                        className={`${styles["sign-up-text"]} ${styles["input-date"]}`}
                        value={credentials.birthday}
                        name="birthday"
                        required
                        onChange={handleChange}
                    />

                    <button className={styles["sign-up-btn"]}>{isLoading ? <TailSpin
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
                <div className={styles["sign-in-div"]}>
                    Already have an account? <Link to={"/"} className={styles["log-in-link"]}>Log in</Link>
                </div>
            </div>
        </div>
    );

}

