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
        <div className='user-friends-div'>
      {
        friends.map((friend) => (
          friend && friend.bio && friend.bio.key ?
            <Link to={`/profile/${friend._id}`} style={{ textDecoration: 'none' }}>
              <div className='friend-div'>
              <img src={`${s3Url}/${friend.bio.key}`} alt='' className='user-friends' />
                <p className='friend-name'>{`${friend.first_name} ${friend.last_name}`}</p>
              </div>
            </Link>  
            :
            <Link to={`/profile/${friend._id}`} style={{ textDecoration: 'none' }}>
              <div className='friend-div'>
            <img
            src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
            alt=""
            className='user-friends'
              />
                <p className='friend-name'>{`${friend.first_name} ${friend.last_name}`}</p>
                </div>
            </Link>
            
          
        ))
          }
          </div>
      </div>
      </Layout>
  )
}
