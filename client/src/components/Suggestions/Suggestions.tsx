import "./Suggestions.css"
import { Link } from "react-router-dom";
import { useGetUserSuggestionsQuery, type User } from "../../app/userApi";
import { s3Url } from "../../config";

interface SuggestionsProps {
    user: User | null;
}

export default function Suggestions({ user }: SuggestionsProps) {
    const { data: posts = [], isLoading } = useGetUserSuggestionsQuery(user?._id || '')

    return (
        <div className="friends-div">
            <div className="suggestion-p">Friend Suggestionss</div>
            <div className="suggestion-users-profile">
                {isLoading ?
                    <div className="loader"></div> :
                    posts.map(user => (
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
