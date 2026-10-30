import "./SearchUsers.css"
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useVerifyUserQuery, useGetSearchUsersQuery, useUpdateFollowedMutation } from "../../app/userApi";
import { TailSpin } from "react-loader-spinner";
import type { User } from "../../app/userApi"
import Layout from '../../components/Layout/Layout'


export default function SearchUsers() {
    const { data: user } = useVerifyUserQuery();

    const routerParams = useParams<{ first: string; last: string; userId: string }>();
    const currentUserId = user?._id || '';
    const searchFirst = routerParams.first || '';
    const searchLast = routerParams.last || '';

    const { data: users = [], refetch } = useGetSearchUsersQuery({ first: searchFirst, last: searchLast, id: currentUserId }, { skip: !searchFirst && !searchLast });

    const [followUser, { isLoading: isFollowLoading }] = useUpdateFollowedMutation();


    const handleClick = async (usr: User) => {
        try {
            if (!currentUserId || !user || !usr._id) return;
            const resp = await followUser({
                id: currentUserId,
                currentUser: user,
                targetUser: usr,
            }).unwrap();
            if (resp) {
                refetch()
            }
        } catch (error: unknown) {
        }
    }


    if (user?._id === routerParams.userId) {
        return (
            <Layout >
                <div className="parent-search">
                    <div className="search-container">
                        <div className="search-users-div">
                            {
                                <>
                                    <div className="user-avatar">
                                        {
                                            user && user.bio && user.bio.key ?
                                                <img src={`${s3Url}/${user.bio.key}`} alt="avatar" className="user-picture" />
                                                :
                                                <img src={`https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png`} alt="avatar" className="user-picture" />
                                        }
                                        {user && <Link to={`/profile/${user._id}`}>
                                            <p className="search-username">{`${user.first_name} ${user.last_name}`}</p>
                                        </Link>}
                                    </div>
                                    <div className="btn-div">
                                        <button className="following-btn" disabled>Add friend</button>
                                    </div>
                                </>
                            }
                        </div>
                    </div>
                </div>
            </Layout>
        )
    }

    return (
        <Layout >
            <div className="parent-search">
                <div className="search-container">
                    {users.map(usr => (
                        <div className="search-users-div" key={usr._id}>
                            {
                                <>
                                    <div className="user-avatar">
                                        {
                                            usr.bio && usr.bio.key ?
                                                <img src={`${s3Url}/${usr.bio.key}`} alt="avatar" className="user-picture" />
                                                :
                                                <img src={`https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png`} alt="avatar" className="user-picture" />
                                        }
                                        <Link to={`/profile/${usr._id}`}>
                                            <p className="search-username">{`${usr.first_name} ${usr.last_name}`}</p>
                                        </Link>
                                    </div>
                                    <div className="btn-div">
                                        {
                                            usr._id !== user?._id &&
                                                usr.following_status ?
                                                <button className="following-btn" disabled>Following</button>
                                                :
                                                <button className="add-friend-btn" onClick={() => handleClick(usr)}>{isFollowLoading ? <TailSpin
                                                    height="19px"
                                                    width="66px"
                                                    color="red"
                                                    ariaLabel="tail-spin-loading"
                                                    radius="0"
                                                    strokeWidth="4"
                                                    visible={true} />
                                                    : "Add friend"}</button>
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