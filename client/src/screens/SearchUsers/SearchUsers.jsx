import "./SearchUsers.css"
import { getUsers } from "../../services/users"
import { useState, useEffect } from "react"
import { useParams } from "react-router-dom";
import { getBio } from "../../services/bio";
import { Link } from "react-router-dom";
import Layout from '../../components/Layout/Layout'

export default function SearchUsers() {
  const [users, setUsers] = useState([])
  const [userBio, setUserBio] = useState('')
  const routerParams = useParams();

  useEffect(() => {
      const fetchUsers = async () => {
        try {
          const users = await getUsers()
          let searchResults = users.filter(user => user.first_name === routerParams.name)
          setUsers(searchResults)
          const bio = await getBio(routerParams.userId)
          setUserBio(bio[0] ? bio[0] : null)
        } catch (error) {
          throw error
        }
      }
      fetchUsers()
    
  }, [routerParams.name, routerParams.userId])
  
  return (
    <Layout>
    <div className="parent-search">
    <div className="search-container">
      {users.map(user => (
        <div className="search-users-div">
        {userBio
          ?
            <>
              <div className="user-avatar">
                 <img src={`https://friends-pictures.s3.us-east-2.amazonaws.com/${userBio.key}`} alt="" className="user-picture"/>
                <Link to={`/profile/${userBio.userId}`}>
                  <p>{`${user.first_name} ${user.last_name}`}</p>
                </Link>
              
              </div>
              <div className="btn-div">
                <button className="add-friend-btn">Add Friend</button>
              </div>
            </>
          :
            <>
              <div className="user-avatar">
              <img src={`https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png`} alt="" className="user-picture"/>
                <p>{`${user.first_name} ${user.last_name}`}</p>
              </div>
              <div className="btn-div">
                <button className="add-friend-btn">Add Friend</button>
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
