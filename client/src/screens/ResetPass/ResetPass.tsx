import "./ResetPass.css";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from 'react-router-dom';
import { verifyLink, updatePassword } from "../../services/users"
import { errorLog } from "../../services/apiConfig";
import type { User } from "../../App";
import Layout from "../../components/Layout/Layout";

interface ResetPassProps {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  setRerender: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function ResetPass({ user, setUser, setRerender }: ResetPassProps) {
  const { token, userId } = useParams<{ token: string; userId: string }>();
  const navigate = useNavigate();
  const [password, setPassword] = useState<string>('')
  const [confirmPassword, setConfirmPassword] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(true)
  const [expired, setExpired] = useState<boolean>(true)
  const [errorMsg, setErrorMsg] = useState<string>('')

  useEffect(() => {
    const verification = async () => {
      try {
        if (!userId || !token) return;
        const auth = await verifyLink(userId, token)
        if (auth === false) {
          setLoading(false)
          setExpired(true)
        }
        else if (auth === true) {
          setLoading(false)
          setExpired(false)
        }
      } catch (error: unknown) {
        await errorLog({ error_message: `An error occurred on ResetPass verification: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: userId || '' });
        setLoading(false)
        setExpired(true)
      } finally {
        localStorage.removeItem("accessToken");
      }
    }
    verification();
  }, [userId, token])


  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      if (!userId) return;
      if (password === confirmPassword) {
        const resp = await updatePassword(userId, { password: password })
        if (resp) {
          navigate("/");
        } else {
          setExpired(true)
        }
      } else if (password !== confirmPassword) {
        setErrorMsg("Password don't match")
      }
    } catch (error: unknown) {
      await errorLog({ error_message: `An error occurred on ResetPass handleSubmit: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: userId || '' });
    }
  };

  if (loading) return null;

  if (expired) {
    return (
      <Layout user={user} setUser={setUser} setRerender={setRerender} resetNavCss={true}>
        <div className="expired-msg">
          Link expired
        </div>
      </Layout>
    );
  }

  return (
    <Layout user={user} setUser={setUser} setRerender={setRerender} resetNavCss={true}>
      <main className="auth-container">
        <form action="POST" onSubmit={handleSubmit}>
          <div className="reset-pass">
            <div className="error-div">{errorMsg}</div>
            <p className="p-reset-pass">Reset Password</p>
            <input
              type="password"
              className="reset-pass-text"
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
              className="reset-pass-text"
              placeholder="Confirm Password"
              minLength={10}
              value={confirmPassword}
              required
              pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
              title="Must contain at least one number and one uppercase and lowercase letter, and at least 8 or more characters"
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button className="btn-reset">Submit</button>
          </div>
        </form>
      </main>
    </Layout>
  );

}
