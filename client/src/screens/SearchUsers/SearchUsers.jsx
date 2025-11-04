import "./SearchUsers.css"
import { useState, useEffect } from "react"
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { editUser } from "../../services/users";
import { getUsers } from "../../services/users"
import Layout from '../../components/Layout/Layout'

export default function SearchUsers({ user }) {
  const [users, setUsers] = useState([])
  const [usr, setUsr] = useState({})
  const routerParams = useParams();

  const s3Url = process.env.REACT_APP_WS_PREFIX

  useEffect(() => {
    if (user.id) {
      const fetchUsers = async () => {
        try {
          const users = await getUsers()
          setUsr(user)
          let searchResults = users.filter(user => `${user.first_name}${user.last_name}` === routerParams.name)
          let userIndex = searchResults.findIndex((user) => user._id === routerParams.userId)
          let targetUser = searchResults.splice(userIndex, 1)
          searchResults.unshift(...targetUser)
          for (let i = 0; i < user.following.length; i++) {
            for (let k = 0; k < searchResults.length; k++) {
              if (user.following[i].userId === searchResults[k]._id) {
                searchResults[k].followingStatus = true
              }
            }
          }
          setUsers(searchResults)

        } catch (error) {
          console.error("An error occurred:", error.message);
        }
      }
      fetchUsers()
    }
  }, [routerParams.name, routerParams.userId, user])

  const handleClick = async (user, e) => {
    try {
      const followedUser = {
        following: [{
          first_name: user.first_name,
          last_name: user.last_name,
          profile_pic: user.picture,
          userId: user._id
        },
        ...usr.following
        ],
      }
      const resp = await editUser(user.id, followedUser)
      if (resp) {
        e.target.innerText = 'Following'
        e.target.disabled = true
      }
    } catch (error) {
      console.error("An error occurred:", error.message);
    }
  }

  return (
    <Layout user={user}>
      <div className="parent-search">
        <div className="search-container">
          {users.map(user => (
            <div className="search-users-div" key={user._id}>
              {

                <>
                  <div className="user-avatar">
                    {
                      user.bio && user.bio.key ?
                        <img src={`${s3Url}/${user.bio.key}`} alt="avatar" className="user-picture" />
                        :
                        <img src={`https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png`} alt="avatar" className="user-picture" />
                    }
                    <Link to={`/profile/${user._id}`}>
                      <p className="search-username">{`${user.first_name} ${user.last_name}`}</p>
                    </Link>
                  </div>
                  <div className="btn-div">
                    {
                      user.followingStatus ?
                        <button className="folowing-btn" onClick={(e) => handleClick(user, e)} disabled>Following</button>
                        :
                        <button className="add-friend-btn" onClick={(e) => handleClick(user, e)}>Add Friend</button>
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