import styles from './Friends.module.css';
import { useParams, Link } from "react-router-dom";
import { useGetUserFriendsQuery, type User } from "../../app/userApi";
import { s3Url } from "../../config";
import { BsArrowLeftCircle } from "react-icons/bs";
import Layout from '../../components/Layout/Layout';
import { skipToken } from '@reduxjs/toolkit/query/react';

export default function Friends() {
    const routerParams = useParams<{ userId: string }>();
    const { data: friends = [], isLoading } = useGetUserFriendsQuery(routerParams.userId ?? skipToken);

    return (
        <Layout >
            <div className={styles['friends-container']}>
                <Link to={`/profile/${routerParams.userId}`} className={styles.link}>
                    <BsArrowLeftCircle size={30} color="#1d4ed8" />
                </Link>
                <div className={styles['all-friends-div']}>
                    {
                        isLoading ?
                            null
                            :
                            !friends.length ?
                                <h1 className={styles['p-friends']}>No friends</h1>
                                :
                                friends.map((friend: User) => (
                                    friend.bio && friend.bio.key ?
                                        <Link to={`/profile/${friend._id}`} style={{ textDecoration: 'none' }} key={friend._id}>
                                            <div className={styles['friend-div']}>
                                                <img src={`${s3Url}/${friend.bio.key}`} alt='avatar' className={styles['user-friends']} />
                                                <div className={styles['picture-name']}> <p className={styles['friend-name']}>{`${friend.first_name} ${friend.last_name}`}</p></div>
                                            </div>
                                        </Link>
                                        :
                                        <Link to={`/profile/${friend._id}`} style={{ textDecoration: 'none' }} key={friend._id}>
                                            <div className={styles['friend-div']}>
                                                <img
                                                    src={`${import.meta.env.VITE_PROFILE_IMAGE}`}
                                                    alt="avatar"
                                                    className={styles['user-friends']}
                                                />
                                                <div className={styles['picture-name']}><p className={styles['friend-name']}>{`${friend.first_name} ${friend.last_name}`}</p> </div>
                                            </div>
                                        </Link>
                                ))
                    }
                </div>
            </div>
        </Layout>
    )
}
