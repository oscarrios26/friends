import "./Suggestions.css"
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUsers} from "../../services/users";

export default function Suggestions({user}) {
  const s3Url = process.env.REACT_APP_WS_PREFIX
  const [userList, setUserList] = useState([]);
  useEffect(() => {
    if (user) {
      const fetchPosts = async () => {
        try {
          const allUsers = await getUsers()

          const userSuggestions = allUsers.slice()
          let userIndex = userSuggestions.findIndex((e) => e._id === user.id)
          userSuggestions.splice(userIndex, 1)
          setUserList(userSuggestions)
        }
        catch (error) {
          throw error
        }
      }
      fetchPosts();
    }
  }, [user]);

  return (
    <div className="friends-div">
      <div className="suggeston-p">Friend Suggestions</div>
      <div className="suggestion-users-profile">
      {userList.map((friend) => (
      <Link to={`/profile/${friend._id}`} className="users-links">
          <div className="users-div-profile">
          {friend.bio && friend.bio.key ? <img src={`${s3Url}/${friend.bio.key}`} alt={friend.first_name} className="users-pics-profile" /> :
            <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt={friend.first_name} className="users-pics-profile" />}
            {`${friend.first_name} ${friend.last_name}`}
          </div>
        </Link>
      ))}
      </div>
  </div>
  )
}
