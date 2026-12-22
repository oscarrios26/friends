import styles from './SearchUsers.module.css';
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useVerifyUserQuery, useGetSearchUsersQuery, useUpdateFollowingMutation } from "../../app/userApi";
import { TailSpin } from "react-loader-spinner";
import type { User } from "../../app/userApi"
import { s3Url } from "../../config";
import Layout from '../../components/Layout/Layout'
import { skipToken } from "@reduxjs/toolkit/query/react";
import * as Sentry from "@sentry/react";

export default function SearchUsers() {
    const { data: user } = useVerifyUserQuery();

    const routerParams = useParams<{ first: string; last: string; }>();
    const currentUserId = user?._id || '';
    const searchFirst = routerParams.first || '';
    const searchLast = routerParams.last || '';

    const { data: users = [], refetch } = useGetSearchUsersQuery(searchFirst && searchLast && currentUserId ? { searchFirst, searchLast, currentUserId } : skipToken);
    const [followUser, { isLoading: isFollowLoading }] = useUpdateFollowingMutation();


    const handleClick = async (usr: User) => {
        try {
            if (!currentUserId || !user || !usr._id) return;
            const resp = await followUser({
                id: currentUserId,
                targetId: usr._id,
            }).unwrap();
            if (resp) {
                refetch()
            }
        } catch (error: unknown) {
            Sentry.captureException(error);
        }
    }


    return (
        <Layout >
            <div className={styles["parent-search"]}>
                <div className={styles["search-container"]}>
                    {users.map(usr => (
                        <div className={styles["search-users-div"]} key={usr._id}>
                            {
                                <>
                                    <div className={styles["user-avatar"]}>
                                        {
                                            usr.bio && usr.bio.key ?
                                                <img src={`${s3Url}/${usr.bio.key}`} alt="avatar" className={styles["user-picture"]} />
                                                :
                                                <img src={`${import.meta.env.VITE_PROFILE_IMAGE}`} alt="avatar" className={styles["user-picture"]} />
                                        }
                                        <Link to={`/profile/${usr._id}`}>
                                            <p className={styles["search-username"]}>{`${usr.first_name} ${usr.last_name}`}</p>
                                        </Link>
                                    </div>
                                    <div className={styles["btn-div"]}>
                                        {
                                            usr.following_status ?
                                                <button className={styles["following-btn"]} disabled>Following</button>
                                                :
                                                <button className={styles["add-friend-btn"]} onClick={() => handleClick(usr)}>{isFollowLoading ? <TailSpin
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