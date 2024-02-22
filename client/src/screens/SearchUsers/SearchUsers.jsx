import "./SearchUsers.css"
import { getUsers } from "../../services/users"
import { useState, useEffect } from "react"
import { useParams } from "react-router-dom";
import { getBios } from "../../services/bio";
import { editUser, getUser } from "../../services/users";
import { Link } from "react-router-dom";
import Layout from '../../components/Layout/Layout'

export default function SearchUsers({mainUser}) {
  const [users, setUsers] = useState([])
  const [usr, setUsr] = useState({})
  const routerParams = useParams();

  useEffect(() => {
    if (mainUser.id) {
      const fetchUsers = async () => {
        try {
          const users = await getUsers()
          const currentUser = await getUser(mainUser.id)
          setUsr(currentUser)

          let searchResults = users.filter(user => user.first_name === routerParams.name)
          let userIndex = searchResults.findIndex((user) => user._id === routerParams.userId)
          let targetUser = searchResults.splice(userIndex, 1)
          searchResults.unshift(...targetUser)
          const allBios = await getBios()
          for (let i = 0; i < searchResults.length; i++) {
            for (let k = 0; k < allBios.length; k++) {
              if (searchResults[i]._id === allBios[k].userId) {
                searchResults[i].picture = allBios[k].key
              }
            }
          }
          console.log(currentUser)
          console.log(searchResults)
          for (let i = 0; i < currentUser.following.length; i++) {
            for (let k = 0; k < searchResults.length; k++) {
              if (currentUser.following[i].userId === searchResults[k]._id) {
                searchResults[k].followingStatus = true
              } 
            }
          }
          setUsers(searchResults)
        
        } catch (error) {
          throw error
        }
      }
      fetchUsers()
    }
  }, [routerParams.name, routerParams.userId, mainUser.id])

  const handleClick = async (user, e) => {
    try {
      const followedUser = {
        following:[{
          first_name: user.first_name,
          last_name: user.last_name,
          profile_pic: user.picture,
          userId: user._id
        },
        ...usr.following
        ],
      }
      const resp = await editUser(mainUser.id, followedUser)
      if (resp) {
        e.target.innerText = 'Following'
        e.target.disabled = true
      }
    } catch (error) {
      throw error
    }
  }
  
  return (
    <Layout>
    <div className="parent-search">
    <div className="search-container">
      {users.map(user => (
        <div className="search-users-div">
        {user.picture
          ?
            <>
              <div className="user-avatar">
                <img src={`https://friends-pictures.s3.us-east-2.amazonaws.com/${user.picture}`} alt="" className="user-picture"/>
                <Link to={`/profile/${user._id}`}>
                  <p>{`${user.first_name} ${user.last_name}`}</p>
                </Link>
              
              </div>
              <div className="btn-div">
                {
                  user.followingStatus ? 
                    <button className="add-friend-btn" onClick={(e) => handleClick(user, e)} disabled>Following</button>
                    :
                    <button className="add-friend-btn" onClick={(e)=>handleClick(user, e)}>Add Friend</button>
                }
              </div>
            </>
          :
            <>
              <div className="user-avatar">
                <img src={`https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png`} alt="" className="user-picture" />
                <Link to={`/profile/${user._id}`}>
                <p>{`${user.first_name} ${user.last_name}`}</p>
                </Link>
              </div>
              <div className="btn-div">
                 {
                  user.followingStatus ? 
                    <button className="add-friend-btn" onClick={(e) => handleClick(user, e)} disabled>Following</button>
                    :
                    <button className="add-friend-btn" onClick={(e)=>handleClick(user, e)}>Add Friend</button>
                }
              </div>
            </>
          }
        </div>
      ))}
      </div>
      </div>
      </Layout>
  )
}
