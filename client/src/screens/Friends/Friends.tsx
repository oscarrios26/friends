import './Friends.css'
import { useParams, Link } from "react-router-dom";
import { useGetUserFriendsQuery, type User } from "../../app/userApi";
import { s3Url } from "../../config";
import Layout from '../../components/Layout/Layout';

export default function Friends() {
    const routerParams = useParams<{ userId: string }>();
    const { data: friends = [], isLoading } = useGetUserFriendsQuery(routerParams.userId || '', { skip: !routerParams.userId, });

    return (
        <Layout >
            <div className='friends-container'>
                <Link to={`/profile/${routerParams.userId}`} className='link'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-arrow-left-circle" viewBox="0 0 16 16">
                        <path d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-4.5-.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z" />
                    </svg>
                </Link>
                <div className='all-friends-div'>
                    {
                        isLoading &&
                            !friends.length ?
                            <h1 className='p-friends'>No friends</h1>
                            :
                            friends.map((friend: User) => (
                                friend.bio && friend.bio.key ?
                                    <Link to={`/profile/${friend._id}`} style={{ textDecoration: 'none' }} key={friend._id}>
                                        <div className='friend-div'>
                                            <img src={`${s3Url}/${friend.bio.key}`} alt='avatar' className='user-friends' />
                                            <div className='picture-name'> <p className='friend-name'>{`${friend.first_name} ${friend.last_name}`}</p></div>
                                        </div>
                                    </Link>
                                    :
                                    <Link to={`/profile/${friend._id}`} style={{ textDecoration: 'none' }} key={friend._id}>
                                        <div className='friend-div'>
                                            <img
                                                src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
                                                alt="avatar"
                                                className='user-friends'
                                            />
                                            <div className='picture-name'><p className='friend-name'>{`${friend.first_name} ${friend.last_name}`}</p> </div>
                                        </div>
                                    </Link>
                            ))
                    }
                </div>
            </div>
        </Layout>
    )
}
