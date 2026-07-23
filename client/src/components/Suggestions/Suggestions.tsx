import "./Suggestions.css"
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUserSuggestions } from "../../services/users";
import { errorLog } from "../../services/apiConfig";
import type { User } from "../../App";

interface SuggestionsProps {
  user: User | null;
}

export default function Suggestions({ user }: SuggestionsProps) {
  const s3Url = process.env.REACT_APP_WS_PREFIX
  const [userList, setUserList] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (user) {
      const fetchPosts = async () => {
        try {
          const suggestions = await getUserSuggestions()
          const userIndex = suggestions.findIndex((e: User) => e._id === user._id)
          suggestions.splice(userIndex, 1)
          setUserList(suggestions)
          setLoading(false)
        }
        catch (error: unknown) {
          await errorLog({ error_message: `An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: user._id });
        }
      }
      fetchPosts();
    }
  }, [user]);

  return (
    <div className="friends-div">
      <div className="suggestion-p">Friend Suggestionss</div>
      <div className="suggestion-users-profile">
        {loading ?
          <div className="loader"></div> :
          userList.map(user => (
            <Link to={`/profile/${user._id}`} className="users-links" key={user._id}>
              <div className="users-div">
                {user.bio && user.bio.key ? <img src={`${s3Url}/${user.bio.key}`} alt={user.first_name} className="users-pics" /> :
                  <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt={user.first_name} className="users-pics" />}
                <div className="user-names">{`${user.first_name} ${user.last_name}`}</div>
              </div>
            </Link>
          ))
        }
      </div>
    </div>
  )
}
