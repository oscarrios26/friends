import "./Suggestions.css"
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUserSuggestions} from "../../services/users";

export default function Suggestions({user}) {
  const s3Url = process.env.REACT_APP_WS_PREFIX
  const [userList, setUserList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const fetchPosts = async () => {
        try {
        const suggestions = await getUserSuggestions()
        console.log(suggestions)
        let userIndex = suggestions.findIndex((e) => e._id === user)
        suggestions.splice(userIndex, 1)
        setUserList(suggestions)
        setLoading(false)
        }
        catch (error) {
          console.error("An error occurred:", error.message);
        }
      }
      fetchPosts();
    }
  }, [user]);

  return (
    <div className="friends-div">
      <div className="suggestion-p">Friend Suggestionss</div>
      <div className="suggestion-users-profile">
 { loading ? 
 <div className="loader"></div>:
              userList.map(user => (
                  <Link to={`/profile/${user._id}`} className="users-links">
                    <div className="users-div">
                    {user.bio && user.bio.key ? <img src={`${s3Url}/${user.bio.key}`} alt={user.first_name} className="users-pics" /> :
                      <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt={user.first_name} className="users-pics" />}
                      {`${user.first_name} ${user.last_name}`}
                    </div>
                  </Link>
              ))
              } 
      </div>
  </div>
  )
}
