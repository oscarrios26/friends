import "./Suggestions.css"
import { Link } from "react-router-dom";
import { useGetUserSuggestionsQuery, type User } from "../../app/userApi";
import { s3Url } from "../../config";
import { skipToken } from "@reduxjs/toolkit/query";

interface SuggestionsProps {
    user?: User | undefined;
}

export default function Suggestions({ user }: SuggestionsProps) {
    const { data: users = [], isLoading } = useGetUserSuggestionsQuery(user?._id ?? skipToken)

    return (
        <div className="friends-div">
            <div className="suggestion-p">Friend Suggestionss</div>
            <div className="suggestion-users-profile">
                {isLoading ?
                    null :
                    users.map(user => (
                        <Link to={`/profile/${user._id}`} className="users-links" key={user._id}>
                            <div className="users-div">
                                {user.bio && user.bio.key ? <img src={`${s3Url}/${user.bio.key}`} alt={user.first_name} className="users-pics" /> :
                                    <img src={`${import.meta.env.VITE_PROFILE_IMAGE}`} alt={user.first_name} className="users-pics" />}
                                <div className="user-names">{`${user.first_name} ${user.last_name}`}</div>
                            </div>
                        </Link>
                    ))
                }
            </div>
        </div>
    )
}
