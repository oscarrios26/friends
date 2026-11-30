import styles from './ResetPass.module.css';
import { useState } from "react";
import { useParams, useNavigate } from 'react-router-dom';
import { useVerifyLinkQuery, useUpdatePasswordMutation } from "../../app/userApi"
import { skipToken } from '@reduxjs/toolkit/query';
import Layout from "../../components/Layout/Layout";
import * as Sentry from "@sentry/react";


export default function ResetPass() {
    const navigate = useNavigate();
    const { token, userId } = useParams<{ token: string; userId: string }>();

    const { data: isValid, isLoading } = useVerifyLinkQuery(userId && token ? { userId, token } : skipToken);
    const [updateUserPassword] = useUpdatePasswordMutation();

    const [password, setPassword] = useState<string>('')
    const [confirmPassword, setConfirmPassword] = useState<string>('')
    const [errorMsg, setErrorMsg] = useState<string>('')

    window.localStorage.removeItem("accessToken");


    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        try {
            if (!userId) return;
            if (password !== confirmPassword) {
                setErrorMsg("Passwords don't match");
                return;
            }
            if (password === confirmPassword) {
                const resp = await updateUserPassword({ userId, password })
                if (resp) {
                    navigate("/");
                }
            }
        } catch (error: unknown) {
            Sentry.captureException(error);
        }
    };

    if (isLoading) {
        return (
            <Layout resetPass={true}>
                <div className={styles["expired-msg"]}>
                    Loading...
                </div>
            </Layout>
        );
    }

    if (!isValid) {
        return (
            <Layout resetPass={true}>
                <div className={styles["expired-msg"]}>
                    Link expired
                </div>
            </Layout>
        );
    }

    return (
        <Layout resetPass={true}>
            <main className={styles["auth-container"]}>
                <form action="POST" onSubmit={handleSubmit}>
                    <div className={styles["reset-pass"]}>
                        <div className={styles["error-div"]}>{errorMsg}</div>
                        <p className={styles["p-reset-pass"]}>Reset Password</p>
                        <input
                            type="password"
                            className={styles["reset-pass-text"]}
                            aria-label="Password"
                            placeholder="New Password"
                            minLength={10}
                            value={password}
                            required
                            pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                            title="Must contain at least one number and one uppercase and lowercase letter, and at least 8 or more characters"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <input
                            type="password"
                            className={styles["reset-pass-text"]}
                            aria-label="Confirm Password"
                            placeholder="Confirm Password"
                            minLength={10}
                            value={confirmPassword}
                            required
                            pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                            title="Must contain at least one number and one uppercase and lowercase letter, and at least 8 or more characters"
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                        <button className={styles["btn-reset"]}>Submit</button>
                    </div>
                </form>
            </main>
        </Layout>
    );
}
