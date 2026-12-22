import styles from './Profile.module.css';
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { s3Url } from "../../config";
import { useVerifyUserQuery, useGetUserQuery, useGetUserPostsQuery, useGetFriendQuery, useLazyGetCommentsQuery, useCreateCommentMutation, useUpdateFollowingMutation, type Comment, type Post, } from "../../app/userApi";
import { TailSpin } from "react-loader-spinner";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Layout from "../../components/Layout/Layout";
import EditBio from "../../components/EditBio/EditBio";
import moment from "moment";
import Comments from "../../components/Comments/Comments";
import Suggestions from "../../components/Suggestions/Suggestions";
import Modal from "react-modal";
import Likes from "../../components/Likes/Likes";
import { initialValues } from "../Home/Home";
import { skipToken } from "@reduxjs/toolkit/query/react";
import * as Sentry from "@sentry/react";
Modal.setAppElement("#root");


export default function Profile() {
    const routerParams = useParams<string>() as { userId: string };

    const { data: user } = useVerifyUserQuery();
    const { data: userData } = useGetUserQuery(routerParams.userId ?? skipToken);
    const { data: posts = [], isLoading } = useGetUserPostsQuery(routerParams.userId ?? skipToken);
    const { data: isFollowing = false, isLoading: isFollowingLoading } = useGetFriendQuery(user?._id && routerParams.userId ? { userId: user._id, friendId: routerParams.userId } : skipToken);

    const [fetchComments, { data: userComments = [] }] = useLazyGetCommentsQuery();
    const [updateFollowing] = useUpdateFollowingMutation();
    const [createComment, { isLoading: isCreatingComment }] = useCreateCommentMutation();

    const [openModal, setOpenModal] = useState<boolean>(false);
    const [modalPic, setModalPic] = useState<string>('');
    const [modalPost, setModalPost] = useState<Post | null>(initialValues);
    const [commentText, setCommentText] = useState<string>('')
    const [postId, setPostId] = useState<string>('')
    const [modal, setModal] = useState<boolean>(false);


    const handleClick = async (pic: string, postId: string) => {
        setPostId(postId)
        setOpenModal((prev) => !prev);
        setModalPic(pic)
        try {
            await fetchComments(postId).unwrap();
        } catch (error: unknown) {
            Sentry.captureException(error);
        }
    }


    const handleAddFriend = async () => {
        if (!user?._id || !userData?._id) return;

        try {
            await updateFollowing({
                id: user._id,
                targetId: userData._id,
            }).unwrap();
        } catch (error: unknown) {
            Sentry.captureException(error);
        }
    };

    const handleComments = (post: Post) => {
        setModal((prev) => !prev)
        setModalPost({
            ...post
        })
    }

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!user || !user._id) return;
        try {
            const comment = {
                user: user._id,
                postId: postId,
                comment_msg: commentText,
            }
            const resp = await createComment(comment).unwrap();
            if (resp) {
                setCommentText('')
            }
        } catch (error: unknown) {
            Sentry.captureException(error);
        }
    }


    return (
        <Layout>
            <div className={styles["profile-flex-container"]}>
                <aside className={styles["profile-aside"]}>
                    <div className={styles["profile-span"]}>
                        <div className={styles["edit-profile-btn"]}>
                            {user && user._id ===
                                routerParams.userId
                                ?
                                <>
                                    <Link to={`/profile/${routerParams.userId}/photos`} style={{ textDecoration: 'none' }}>
                                        <p className={styles["photos-p"]}>Photos</p>
                                    </Link>
                                    <Link to={`/profile/${routerParams.userId}/friends`} style={{ textDecoration: 'none' }}>
                                        <p className={styles["photos-p"]}>Friends</p>
                                    </Link>
                                    <EditBio mainUserData={userData} /></>
                                :
                                <>
                                    <Link to={`/profile/${routerParams.userId}/photos`} style={{ textDecoration: 'none' }}>
                                        <p className={styles["photos-p"]}>Photos</p>
                                    </Link>
                                    <Link to={`/profile/${routerParams.userId}/friends`} style={{ textDecoration: 'none' }}>
                                        <p className={styles["photos-p"]}>Friends</p>
                                    </Link></>
                            }
                        </div>
                        {
                            isFollowingLoading ? null :
                                user?._id !== routerParams.userId && !isFollowing ? (
                                    <div className={styles["add-btn-div"]}>
                                        <button onClick={handleAddFriend} className={styles["add-friend-btn"]}>
                                            Add Friend
                                        </button>
                                    </div>
                                ) : (
                                    null
                                )}

                        <h3 className={styles["about-me"]}>About Me</h3>
                        <div className={styles["user-bio-div"]}>
                            {
                                userData &&
                                <><p><span className={styles["bio-data"]}>{`${userData.first_name} ${userData.last_name}`}</span></p><p>Birthday: <span className={styles["bio-data"]}>{userData.birthday}</span></p></>
                            }
                            {userData &&
                                userData.bio &&
                                <>
                                    <p>Gender: <span className={styles["bio-data"]}>{userData.bio.gender}</span></p>
                                    <p>Relationship Status: <span className={styles["bio-data"]}>{userData.bio.relationship_status}</span></p>
                                    <p>From: <span className={styles["bio-data"]}>{userData.bio.city} {userData.bio.state} {userData.bio.country}</span></p>
                                </>
                            }
                        </div>
                        <div className={styles["suggestions-div-profile-pc"]}>
                            <Suggestions user={user} />
                        </div>
                    </div>
                </aside>
                <main className={styles["main-flex-container-profile"]} >
                    {
                        user && user._id === routerParams.userId
                            ?
                            <div className={styles["post-form-div-profile"]}>
                                <PostForm
                                    user={user}
                                />
                            </div>
                            :
                            <div className={styles["user-profile-card"]}></div>
                    }
                    {isLoading ? (
                        <div className="loader"></div>
                    ) : posts.length === 0 ? (
                        <p className={styles["user-feed"]}>No Posts</p>
                    ) : (
                        posts.map((post) => (
                            <div className={styles["card-home-profile"]} key={post._id}>
                                <div className={styles["user-card"]}>
                                    <div>
                                        <img
                                            src={
                                                userData?.bio?.key
                                                    ? `${s3Url}/${userData.bio.key}`
                                                    : `${import.meta.env.VITE_PROFILE_IMAGE}`
                                            }
                                            alt="avatar"
                                            className={styles["profile-pic"]}
                                        />
                                    </div>
                                    <div className={styles["flex-username"]}>
                                        <p className={styles.username}>
                                            {userData?.first_name} {userData?.last_name}
                                        </p>
                                        <p className={styles.timestamp}>
                                            {moment.utc(post.createdAt, "YYYY-MM-DD-HH:mm:ss").fromNow()}
                                        </p>
                                    </div>
                                    {user?._id === routerParams.userId && (
                                        <>
                                            <DeleteButton
                                                postId={post._id}
                                                s3Img={post.s3_img}
                                            />
                                            <EditButton
                                                postId={post._id}
                                                post={post.post_msg}
                                            />
                                        </>
                                    )}
                                </div>
                                <hr style={{ width: "100%" }} />
                                <div className={styles["msg-div"]}>
                                    <div className={styles["post-msg-div"]}>{post.post_msg}</div>
                                    {post.s3_img && (
                                        <div className={styles["picture-div"]}>
                                            <img
                                                src={`${s3Url}/${post.s3_img}`}
                                                alt="post"
                                                className={styles["image-post"]}
                                            />
                                        </div>
                                    )}
                                </div>
                                <div className={styles["comments-div-no-pic"]} style={{ marginTop: "80px" }}>
                                    <hr style={{ width: "100%" }} />
                                    <div className={styles["comments-sub-div"]}>
                                        <span
                                            className={styles["comments-link"]}
                                            onClick={() => handleComments(post)}
                                        >
                                            Comments
                                        </span>
                                        <Likes post={post} user={user} />
                                    </div>
                                </div>
                            </div>
                        ))
                    )}

                </main>
                {modalPost && <Comments modal={modal} modalPost={modalPost} setModal={setModal} userId={user?._id} />}
                <aside className={styles["profile-aside-pics"]}>
                    <span className={styles["profile-span-pics"]}>
                        {
                            posts.map((post) => (
                                post.s3_img &&
                                <img src={`${s3Url}/${post.s3_img}`} alt='post' className={styles["user-pictures"]} onClick={() => handleClick(post && post.s3_img || '', post._id || '')} key={post._id} />
                            ))
                        }
                    </span>
                </aside>
            </div>
            <Modal
                isOpen={openModal}
                onRequestClose={() => setOpenModal(false)}
                className={styles["modal-container-pc"]}
                overlayClassName={styles["modal-overlay-pc"]}
            >
                <p className={styles["close-pic"]} onClick={() => setOpenModal(false)}>X</p>
                <img src={`${s3Url}/${modalPic}`} className={styles["picture-modal-pc"]} alt="post" />
                <form action="POST" onSubmit={handleSubmit}>
                    <div className={styles["comment-text-div"]}>
                        <input
                            type="text"
                            placeholder="Comment"
                            className={styles["comment-text"]}
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                        />
                        <button className={styles["comment-btn-pc"]}>
                            {isCreatingComment ? (
                                <TailSpin
                                    height="20px"
                                    width="46px"
                                    color="red"
                                    ariaLabel="tail-spin-loading"
                                    radius="0"
                                    strokeWidth="4"
                                    visible={true}
                                />
                            ) : (
                                "Submit"
                            )}
                        </button>
                    </div>
                </form>

                <div className={styles["parent-picture-div"]}>
                    {!userComments.length ? (
                        <p className={styles["no-comments"]}>No comments yet.</p>
                    ) : (
                        userComments.map((post: Comment) => (
                            <div key={post._id} className={styles["comment-picture-div"]}>
                                <div className={styles["picture-comment-container"]}>
                                    {post.user.bio && post.user.bio.key ? (
                                        <img
                                            src={`${s3Url}/${post.user.bio.key}`}
                                            alt={post.user.bio.key}
                                            className={styles["picture-comment-user"]}
                                        />
                                    ) : (
                                        <img
                                            src={`${import.meta.env.VITE_PROFILE_IMAGE}`}
                                            alt="avatar"
                                            className={styles["picture-comment-user"]}
                                        />
                                    )}
                                    <Link
                                        to={`/profile/${post.user._id}`}
                                        className={styles["profile-link-pic"]}
                                        onClick={() => setOpenModal(false)}
                                    >
                                        <p>{post.user.first_name} {post.user.last_name}</p>
                                    </Link>
                                    <p className={styles.moment}>
                                        {moment.utc(post.createdAt, "YYYY-MM-DD-HH:mm:ss").fromNow()}
                                    </p>
                                </div>
                                <div>
                                    <p className={styles["post-comment-pic"]}>{post.comment_msg}</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </Modal>

        </Layout>
    );

}
