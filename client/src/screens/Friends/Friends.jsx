import './Friends.css'
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getUser, getUsers } from "../../services/users";
import Layout from '../../components/Layout/Layout';

export default function Friends() {
  const [friends, setFriends] = useState([])
  const [user, setUser] = useState({})
  const routerParams = useParams();
  const s3Url = process.env.REACT_APP_WS_PREFIX
  
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const users = await getUsers()
        const user = await getUser(routerParams.userId)
        setUser({...user})
        const userFriends = []
        for (let i = 0; i < user.following.length; i++){
            for (let k = 0; k < users.length; k++) {
              if (user.following[i].userId === users[k]._id) {
              userFriends.push(users[k])
            }
          } 
        }
          setFriends(userFriends)
      } catch (error) {
        throw error
      }
      
    }
    fetchUsers()
  }, [routerParams.userId])


  return (
    <Layout user={user}>
      <div className='friends-container'>
        <Link to={`/profile/${routerParams.userId}`} className='link'>
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-arrow-left-circle" viewBox="0 0 16 16">
          <path fill-rule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-4.5-.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z"/>
          </svg>
          </Link>
        <div className='all-friends-div'>
          {
            !friends.length ?
          <h1 className='p-friends'>No friends</h1>
          :
        friends.map((friend) => (
          friend && friend.bio && friend.bio.key ?
            <Link to={`/profile/${friend._id}`} style={{ textDecoration: 'none' }}>
              <div className='friend-div'>
                <img src={`${s3Url}/${friend.bio.key}`} alt='avatar' className='user-friends' />
                <div className='picture-name'> <p className='friend-name'>{`${friend.first_name} ${friend.last_name}`}</p></div>
              </div>
            </Link>  
            :
            <Link to={`/profile/${friend._id}`} style={{ textDecoration: 'none' }}>
              <div className='friend-div'>
            <img
            src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
            alt="avatar"
            className='user-friends'
                />
                <div className='picture-name'><p className='friend-name'>{`${friend.first_name} ${friend.last_name}`}</p> </div>
                
                </div>
            </Link>
        ))
          }
          </div>
      </div>
      </Layout>
  )
}
