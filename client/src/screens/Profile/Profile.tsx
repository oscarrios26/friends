import "./Profile.css";
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { s3Url } from "../../config";
import { type Comment } from "../../app/userApi";
import { useVerifyUserQuery, useGetUserQuery, useGetUserPostsQuery, useGetFriendQuery, useLazyGetCommentsQuery, useUpdateFollowedMutation, useLazyGetUserQuery, useCreateCommentMutation } from "../../app/userApi";
import { TailSpin } from "react-loader-spinner";
import type { ModalPost } from "../../screens/Home/Home";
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
Modal.setAppElement("#root");


export default function Profile() {
    const { data: user } = useVerifyUserQuery();
    const routerParams = useParams<string>() as { userId: string };
    const { data: userData } = useGetUserQuery(routerParams.userId, { skip: !user?._id, });
    const { data: posts = [], isLoading } = useGetUserPostsQuery(routerParams.userId, { skip: !routerParams.userId });
    const { data: isFollowing = false } = useGetFriendQuery({ userId: user?._id || '', friendId: routerParams.userId || '' }, { skip: !user?._id || !routerParams.userId });
    const [fetchComments, { data: userComments = [] }] = useLazyGetCommentsQuery();
    const [followUser] = useUpdateFollowedMutation();
    const [triggerGetUser] = useLazyGetUserQuery();
    const [createComment] = useCreateCommentMutation();

    const [trigger, setTrigger] = useState<boolean>(false);
    const [openModal, setOpenModal] = useState<boolean>(false);
    const [modalPic, setModalPic] = useState<string>('');
    const [modalPost, setModalPost] = useState<ModalPost | null>(null);
    const [commentText, setCommentText] = useState<string>('')
    const [postId, setPostId] = useState<string>('')
    const [modal, setModal] = useState<boolean>(false);
    const [spinner, setSpinner] = useState<boolean>(false);


    const handleClick = async (pic: string, postId: string) => {
        setPostId(postId)
        setOpenModal(!openModal)
        setModalPic(pic)
        try {
            await fetchComments(postId).unwrap();
        } catch (error: unknown) {
        }
    }


    const handleAddFriend = async (e: React.MouseEvent<HTMLButtonElement>) => {
        try {
            if (!user || !user._id) return;
            if (userData && user?._id) {
                await followUser({
                    id: user._id,
                    followed: userData,
                }).unwrap();
            }
        } catch (error: unknown) {
        }
    }

    const handleComments = async (first_name: string, last_name: string, msg: string, date: string, userId: string, postId: string) => {
        try {
            setModal(!modal)
            const postUser = await triggerGetUser(userId).unwrap();
            if (postUser) {
                setModalPost({
                    first_name: first_name,
                    last_name: last_name,
                    post_msg: msg,
                    date: date,
                    user_id: userId,
                    profile_pic: postUser.bio && postUser.bio.key ? postUser.bio.key : '',
                    post_id: postId
                })
                setTrigger(!trigger)
            }
        } catch (error: unknown) {
        }
    }

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!user || !user._id) return;
        setSpinner(true)
        const today = new Date();
        const date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
        const time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
        const dateTime = date + "-" + time;
        try {
            const comment = {
                user_id: user._id,
                post_id: postId,
                first_name: user.first_name,
                last_name: user.last_name,
                comment: commentText,
                date: dateTime
            }
            const resp = await createComment(comment).unwrap();
            if (resp) {
                setCommentText('')
            }
        } catch (error: unknown) {
        } finally {
            setSpinner(false)
        }
    }

    return (
        <Layout>
            <div className="profile-flex-container">
                <aside className="profile-aside">
                    <div className="profile-span">
                        <div className="edit-profile-btn">
                            {user && user._id &&
                                routerParams.userId === user._id
                                ?
                                <>
                                    <Link to={`/profile/${routerParams.userId}/photos`} style={{ textDecoration: 'none' }}>
                                        <p className="photos-p">Photos</p>
                                    </Link>
                                    <Link to={`/profile/${routerParams.userId}/friends`} style={{ textDecoration: 'none' }}>
                                        <p className="photos-p">Friends</p>
                                    </Link>
                                    <EditBio mainUserData={userData} setTrigger={setTrigger} /></>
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
                        {user?._id !== routerParams.userId && isFollowing ? (
                            <div className="add-btn-div">
                                <button onClick={handleAddFriend} className="add-friend-btn">
                                    Add Friend
                                </button>
                            </div>
                        ) : (
                            <div className="add-btn-div" style={{ visibility: 'hidden' }} />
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
                            <Suggestions user={user || null} />
                        </div>
                    </div>
                </aside>
                <main className="main-flex-container-profile" >
                    {
                        user && user._id === routerParams.userId
                            ?
                            <div className="post-form-div-profile">
                                <PostForm
                                    userId={routerParams.userId}
                                    firstName={user.first_name}
                                    lastName={user.last_name}
                                    profilePic={userData && userData.bio && userData.bio.key ? userData.bio.key : ''}
                                />
                            </div>
                            :
                            <div className="user-profile-card"></div>
                    }
                    {!isLoading && (
                        <>
                            {isLoading && <div className="loader"></div>}
                            {!isLoading && posts.length === 0 && <p className="user-feed">No Post</p>}
                            {!isLoading && posts.map((post) => (
                                <div className="card-home-profile" key={post._id}>
                                    <div className="user-card">
                                        <div>
                                            <img
                                                src={userData?.bio?.key ? `${s3Url}/${userData.bio.key}` : "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"}
                                                alt="avatar"
                                                className="profile-pic"
                                            />
                                        </div>
                                        <div className="flex-username">
                                            <p className="username">{userData?.first_name} {userData?.last_name}</p>
                                            <p className="timestamp">{moment(post.date, "YYYY-MM-DD-HH:mm:ss").fromNow()}</p>
                                        </div>
                                        {user?._id === routerParams.userId && (
                                            <>
                                                <DeleteButton
                                                    postId={post._id || ''}
                                                    s3Img={post.s3_img}
                                                />
                                                <EditButton
                                                    postId={post._id || ''}
                                                    post={post.post_msg}
                                                />
                                            </>
                                        )}
                                    </div>
                                    <hr style={{ width: '95%' }} />
                                    <div className="msg-div">
                                        <div className="post-msg-div">{post.post_msg}</div>
                                        {post.s3_img && (
                                            <div className="picture-div">
                                                <img src={`${s3Url}/${post.s3_img}`} alt="post" className="image-post" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="comments-div-no-pic" style={{ marginTop: '80px' }}>
                                        <hr style={{ width: '95%' }} />
                                        <div className="comments-sub-div">
                                            <span
                                                className="comments-link"
                                                onClick={() => handleComments(post.first_name, post.last_name, post.post_msg || '', post.date, post.user_id, post._id || '')}>
                                                Comments
                                            </span>
                                            <Likes post={post} user={user} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </>
                    )}
                </main>
                {modalPost && <Comments modal={modal} modalPost={modalPost} setModal={setModal} userId={user?._id || ''} />}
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
            <Modal isOpen={openModal} className="modal-container-pc">
                <p className="close-pic" onClick={(prev) => setOpenModal(!prev)}>X</p>
                <img src={`${s3Url}/${modalPic}`} className="picture-modal-pc" alt="post" />
                <form action="POST" onSubmit={handleSubmit}>
                    <div className="comment-text-div">
                        <input type="text" placeholder="Comment" className="comment-text" value={commentText} onChange={(e) => setCommentText(e.target.value)} />
                        <button className="comment-btn-pc">{spinner ? <TailSpin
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
                        <div key={post.post_id} className="comment-picture-div">
                            <div className="picture-comment-container" >
                                {post.bio && post.bio.key ? <img src={`${s3Url}/${post.bio.key}`} alt={post.first_name} className="picture-comment-user" /> : <img
                                    src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
                                    alt="avatar"
                                    className="picture-comment-user" />}
                                <Link to={`/profile/${post.user_id}`} className="profile-link-pic" onClick={(prev) => setOpenModal(!prev)}><p>{post.first_name} {post.last_name}</p></Link>
                                <p className="moment">{moment(post.date, "YYYY-MM-DD-HH:mm:ss").fromNow()}</p>
                            </div>
                            <div>
                                <p className="post-comment-pic">{post.comment}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Modal>
        </Layout>
    );
}
