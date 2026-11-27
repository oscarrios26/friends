import "./Profile.css";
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
            <div className="profile-flex-container">
                <aside className="profile-aside">
                    <div className="profile-span">
                        <div className="edit-profile-btn">
                            {user && user._id ===
                                routerParams.userId
                                ?
                                <>
                                    <Link to={`/profile/${routerParams.userId}/photos`} style={{ textDecoration: 'none' }}>
                                        <p className="photos-p">Photos</p>
                                    </Link>
                                    <Link to={`/profile/${routerParams.userId}/friends`} style={{ textDecoration: 'none' }}>
                                        <p className="photos-p">Friends</p>
                                    </Link>
                                    <EditBio mainUserData={userData} /></>
                                :
                                <>
                                    <Link to={`/profile/${routerParams.userId}/photos`} style={{ textDecoration: 'none' }}>
                                        <p className="photos-p">Photos</p>
                                    </Link>
                                    <Link to={`/profile/${routerParams.userId}/friends`} style={{ textDecoration: 'none' }}>
                                        <p className="photos-p">Friends</p>
                                    </Link></>
                            }
                        </div>
                        {
                            isFollowingLoading ? null :
                                user?._id !== routerParams.userId && !isFollowing ? (
                                    <div className="add-btn-div">
                                        <button onClick={handleAddFriend} className="add-friend-btn">
                                            Add Friend
                                        </button>
                                    </div>
                                ) : (
                                    null
                                )}

                        <h3 className="about-me">About Me</h3>
                        <div className="user-bio-div">
                            {
                                userData &&
                                <><p><span className="bio-data">{`${userData.first_name} ${userData.last_name}`}</span></p><p>Birthday: <span className="bio-data">{userData.birthday}</span></p></>
                            }
                            {userData &&
                                userData.bio &&
                                <>
                                    <p>Gender: <span className="bio-data">{userData.bio.gender}</span></p>
                                    <p>Relationship Status: <span className="bio-data">{userData.bio.relationship_status}</span></p>
                                    <p>From: <span className="bio-data">{userData.bio.city} {userData.bio.state} {userData.bio.country}</span></p>
                                </>
                            }
                        </div>
                        <div className="suggestions-div-profile-pc">
                            <Suggestions user={user} />
                        </div>
                    </div>
                </aside>
                <main className="main-flex-container-profile" >
                    {
                        user && user._id === routerParams.userId
                            ?
                            <div className="post-form-div-profile">
                                <PostForm
                                    user={user}
                                />
                            </div>
                            :
                            <div className="user-profile-card"></div>
                    }
                    {isLoading ? (
                        <div className="loader"></div>
                    ) : posts.length === 0 ? (
                        <p className="user-feed">No Posts</p>
                    ) : (
                        posts.map((post) => (
                            <div className="card-home-profile" key={post._id}>
                                <div className="user-card">
                                    <div>
                                        <img
                                            src={
                                                userData?.bio?.key
                                                    ? `${s3Url}/${userData.bio.key}`
                                                    : `${import.meta.env.VITE_PROFILE_IMAGE}`
                                            }
                                            alt="avatar"
                                            className="profile-pic"
                                        />
                                    </div>
                                    <div className="flex-username">
                                        <p className="username">
                                            {userData?.first_name} {userData?.last_name}
                                        </p>
                                        <p className="timestamp">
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
                                <hr style={{ width: "95%" }} />
                                <div className="msg-div">
                                    <div className="post-msg-div">{post.post_msg}</div>
                                    {post.s3_img && (
                                        <div className="picture-div">
                                            <img
                                                src={`${s3Url}/${post.s3_img}`}
                                                alt="post"
                                                className="image-post"
                                            />
                                        </div>
                                    )}
                                </div>
                                <div className="comments-div-no-pic" style={{ marginTop: "80px" }}>
                                    <hr style={{ width: "95%" }} />
                                    <div className="comments-sub-div">
                                        <span
                                            className="comments-link"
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
                <aside className="profile-aside-pics">
                    <span className="profile-span-pics">
                        {
                            posts.map((post) => (
                                post.s3_img &&
                                <img src={`${s3Url}/${post.s3_img}`} alt='post' className="user-pictures" onClick={() => handleClick(post && post.s3_img || '', post._id || '')} key={post._id} />
                            ))
                        }
                    </span>
                </aside>
            </div>
            <Modal isOpen={openModal} onRequestClose={() => setOpenModal((prev) => !prev)} className="modal-container-pc">
                <p className="close-pic" onClick={(prev) => setOpenModal(!prev)}>X</p>
                <img src={`${s3Url}/${modalPic}`} className="picture-modal-pc" alt="post" />
                <form action="POST" onSubmit={handleSubmit}>
                    <div className="comment-text-div">
                        <input type="text" placeholder="Comment" className="comment-text" value={commentText} onChange={(e) => setCommentText(e.target.value)} />
                        <button className="comment-btn-pc">{isCreatingComment ? <TailSpin
                            height="20px"
                            width="46px"
                            color="red"
                            ariaLabel="tail-spin-loading"
                            radius="0"
                            strokeWidth="4"
                            visible={true} />
                            : "Submit"}</button>
                    </div>
                </form>

                <div className="parent-picture-div">
                    {userComments.map((post: Comment) => (
                        <div key={post._id} className="comment-picture-div">
                            <div className="picture-comment-container" >
                                {post.user.bio && post.user.bio.key ? <img src={`${s3Url}/${post.user.bio.key}`} alt={post.user.bio.key} className="picture-comment-user" /> : <img
                                    src={`${import.meta.env.VITE_PROFILE_IMAGE}`}
                                    alt="avatar"
                                    className="picture-comment-user" />}
                                <Link to={`/profile/${post.user._id}`} className="profile-link-pic" onClick={(prev) => setOpenModal(!prev)}><p>{post.user.first_name} {post.user.last_name}</p></Link>
                                <p className="moment">{moment.utc(post.createdAt, "YYYY-MM-DD-HH:mm:ss").fromNow()}</p>
                            </div>
                            <div>
                                <p className="post-comment-pic">{post.comment_msg}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Modal>
        </Layout>
    );
}
