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
  const [disabledBtn, setDisabledBtn] = useState({})
  const routerParams = useParams();

  useEffect(() => {
      const fetchUsers = async () => {
        try {
          const users = await getUsers()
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
          setUsers(searchResults)
        } catch (error) {
          throw error
        }
      }
      fetchUsers()
    
  }, [routerParams.name, routerParams.userId])

  const handleClick = async(user, e) => {
    try {
      const currentUser = await getUser(mainUser.id)
      console.log(currentUser)
      const followedUser = {
        following:[{
          first_name: user.first_name,
          last_name: user.last_name,
          profile_pic: user.picture,
          userId: user._id
        },
        ...currentUser.following
        ],
          
          
      }
      console.log(followedUser)
      const resp = await editUser(mainUser.id, followedUser)
      if (resp) {
        e.target.innerText = 'Following'
        setDisabledBtn({
          cursor: 'not-allowed',
          pointerEvents: 'none'
        })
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
                <button className="add-friend-btn" onClick={(e)=>handleClick(user, e)} style={disabledBtn}>Add Friend</button>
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
                <button className="add-friend-btn" onClick={(e)=>handleClick(user, e)} style={disabledBtn}>Add Friend</button>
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
