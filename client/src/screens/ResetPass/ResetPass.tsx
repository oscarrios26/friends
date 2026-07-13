// import "./ResetPass.css";
// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from 'react-router-dom';
// import { verifyLink, updatePassword } from "../../services/users"
// import { errorLog } from "../../services/apiConfig";

// export default function ResetPass() {
//   const { token, userId } = useParams();
//   const navigate = useNavigate();
//   const [password, setPassword] = useState('')
//   const [confirmPassword, setConfirmPassword] = useState('')
//   const [loading, setLoading] = useState(true)
//   const [expired, setExpired] = useState(true)
//   const [errorMsg, setErrorMsg] = useState('')

//   useEffect(() => {
//     const verification = async () => {
//       try {
//         const auth = await verifyLink(userId, token)
//         if (auth === false) {
//           setLoading(false)
//           setExpired(true)
//         }
//         else if (auth === true) {
//           setLoading(false)
//           setExpired(false)
//         }
//       } catch (error) {
//         await errorLog({ error_message: `An error occurred: ${error.message}`, user_id: userId });
//         setLoading(false)
//         setExpired(true)
//       }
//     }
//     verification();
//   }, [userId, token])


//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     try {
//       if (password === confirmPassword) {
//         const resp = await updatePassword(userId, { password: password })
//         if (resp) {
//           navigate("/");
//         } else {
//           setExpired(true)
//         }
//       } else if (password !== confirmPassword) {
//         setErrorMsg("Password don't match")
//       }
//     } catch (error) {
//       await errorLog({ error_message: `An error occurred: ${error.message}`, user_id: userId });
//     }
//   };


//   return (
//     <div className="parent-div">
//       {
//         loading ? ""
//           :
//           expired
//             ?

//             <div className="expired-msg reset-pass">
//               Link expired
//             </div>

//             :
//             <form action="POST" onSubmit={handleSubmit}>
//               <div className="reset-pass">
//                 <div className="error-div">{errorMsg}</div>
//                 <p className="p-reset-pass">Reset Password</p>

//                 <input type="text" className="reset-pass-text" placeholder="New Password" minlength="10" value={password} onChange={(e) => setPassword(e.target.value)} />
//                 <input type="text" className="reset-pass-text" placeholder="Confirm Password" minlength="10" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
//                 <button className="btn-reset">Submit</button>
//               </div>
//             </form>

//       }
//     </div>
//   );
// }
