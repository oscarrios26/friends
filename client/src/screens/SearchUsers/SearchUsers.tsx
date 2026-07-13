// import "./SearchUsers.css"
// import { useState, useEffect } from "react"
// import { Link } from "react-router-dom";
// import { useParams } from "react-router-dom";
// import { updateFollowing, updateFollowed, getSearchUsers } from "../../services/users";
// import { errorLog } from "../../services/apiConfig";
// import { TailSpin } from "react-loader-spinner";
// import Layout from '../../components/Layout/Layout'

// export default function SearchUsers({ user, setRerender }) {
//   const [users, setUsers] = useState([])
//   const [loading, setLoading] = useState(false);
//   const routerParams = useParams();

//   const s3Url = process.env.REACT_APP_WS_PREFIX

//   useEffect(() => {
//     if (user.id) {
//       const fetchUsers = async () => {
//         try {
//           const searchResults = await getSearchUsers(routerParams.first, routerParams.last)
//           for (let j = 0; j < searchResults.length; j++) {
//             if (searchResults[j].followed && searchResults[j].followed.some(followed => followed.userId === user.id)) {
//               searchResults[j].followingStatus = true
//             }
//           }
//           setUsers(searchResults)

//         } catch (error) {
//           await errorLog({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
//         }
//       }
//       fetchUsers()
//     }
//   }, [routerParams.name, routerParams.userId, user, routerParams.first, routerParams.last])

//   const handleClick = async (usr, e) => {
//     try {
//       setLoading(true)
//       const friend = {
//         first_name: usr.first_name,
//         last_name: usr.last_name,
//         profile_pic: usr.bio && usr.bio.key,
//         userId: usr._id
//       }
//       const resp = await Promise.all([updateFollowing(user.id, friend), updateFollowed(usr._id, {
//         first_name: user.first_name,
//         last_name: user.last_name,
//         profile_pic: user.bio && user.bio.key,
//         userId: user.id
//       })])
//       if (resp) {
//         setLoading(false)
//         setRerender((prev) => !prev)
//       }
//     } catch (error) {
//       await errorLog({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
//     }
//   }

//   return (
//     <Layout user={user}>
//       <div className="parent-search">
//         <div className="search-container">
//           {users.map(user => (
//             <div className="search-users-div" key={user._id}>
//               {

//                 <>
//                   <div className="user-avatar">
//                     {
//                       user.bio && user.bio.key ?
//                         <img src={`${s3Url}/${user.bio.key}`} alt="avatar" className="user-picture" />
//                         :
//                         <img src={`https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png`} alt="avatar" className="user-picture" />
//                     }
//                     <Link to={`/profile/${user._id}`}>
//                       <p className="search-username">{`${user.first_name} ${user.last_name}`}</p>
//                     </Link>
//                   </div>
//                   <div className="btn-div">
//                     {
//                       user.followingStatus ?
//                         <button className="folowing-btn" disabled>Following</button>
//                         :
//                         <button className="add-friend-btn" onClick={(e) => handleClick(user, e)}>{loading ? <TailSpin
//                           height="19px"
//                           width="66px"
//                           color="red"
//                           ariaLabel="tail-spin-loading"
//                           radius="0"
//                           strokeWidth="4"
//                           visible={true} />
//                           : "Add friend"}</button>
//                     }
//                   </div>
//                 </>

//               }
//             </div>
//           ))}
//         </div>
//       </div>
//     </Layout>
//   )
// }