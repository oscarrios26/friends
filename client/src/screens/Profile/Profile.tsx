import "./Profile.css";
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPosts, getComments, createComment, triggerLike } from "../../services/posts";
import { getUser, updateFollowing, getFriend, updateFollowed } from "../../services/users";
import { errorLog } from "../../services/apiConfig";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Layout from "../../components/Layout/Layout";
import EditBio from "../../components/EditBio/EditBio";
import moment from "moment";
import Comments from "../../components/Comments/Comments";
import Suggestions from "../../components/Suggestions/Suggestions";
import { TailSpin } from "react-loader-spinner";
import Modal from "react-modal";
import type { User } from "../../App";
import type { ModalPost, Post, Comment } from "../../screens/Home/Home";
Modal.setAppElement("#root");

interface ProfileProps {
  user: User | null;
  setRerender: React.Dispatch<React.SetStateAction<boolean>>;
}
export default function Profile({ user, setRerender }: ProfileProps) {

  const [userData, setUserData] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [trigger, setTrigger] = useState<boolean>(false);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [modalPic, setModalPic] = useState<string>('');
  const [postComments, setPostComments] = useState<Comment[]>([])
  const [addBtn, setAddBtn] = useState<boolean>(false)
  const [modalPost, setModalPost] = useState<ModalPost | null>(null);
  const [commentText, setCommentText] = useState<string>('')
  const [postId, setPostId] = useState<string>('')
  const [modal, setModal] = useState<boolean>(false);
  const [render, setRender] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [spinner, setSpinner] = useState<boolean>(false);

  const routerParams = useParams<string>() as { userId: string };
  const s3Url = process.env.REACT_APP_WS_PREFIX

  useEffect(() => {
    if (!user || !routerParams.userId) return;
    if (user._id) {
      const fetchPosts = async () => {
        try {
          const profileUser = await getUser(routerParams.userId)
          setUserData(profileUser)
          const dateFormat = profileUser.birthday.split('-')
          const formattedDate = `${dateFormat[1]}/${dateFormat[2]}/${dateFormat[0]}`
          profileUser.birthday = formattedDate
          const postResp = await getPosts(routerParams.userId);
          setPosts(postResp.reverse())
          setRender(true)
          const following = await getFriend(user._id, routerParams.userId)
          if (!following) {
            setAddBtn(true)
          } else {
            setAddBtn(false)
          }
          setLoading(false)
        } catch (error: unknown) {
          await errorLog({ error_message: `An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: user._id });
        }
      }
      fetchPosts();
    }
  }, [routerParams.userId, trigger, user?._id]);


  const handleClick = async (pic: string, postId: string) => {
    setPostId(postId)
    setOpenModal(!openModal)
    setModalPic(pic)
    try {
      const comments = await getComments(postId)
      setPostComments([...comments])
    } catch (error: unknown) {
      const userId = user ? user._id : '';
      await errorLog({ error_message: `An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: userId });
    }
  }

  const handleLikes = async (post: Post) => {
      try {
        if (user) {
            await triggerLike(post._id, user._id)
            setTrigger(!trigger)
        }
      } catch (error: unknown) {
        const userId = user ? user._id : '';
        await errorLog({
          error_message: `An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`,
          user_id: userId
        });
      }
    }

  const handleAddFriend = async (e: React.MouseEvent<HTMLButtonElement>) => {
    try {
      if (!user || !user._id) return;
      if (userData) {
        const friend = {
          first_name: userData.first_name,
          last_name: userData.last_name,
          profile_pic: userData.bio && userData.bio.key || '',
          user_id: userData._id

        }

        const resp = await Promise.all([updateFollowing(user._id, friend), updateFollowed(userData._id, {
          first_name: user.first_name,
          last_name: user.last_name,
          profile_pic: user.bio && user.bio.key || '',
          user_id: user._id
        })])
        if (resp) {
          setAddBtn(false)
        }
      }
    } catch (error: unknown) {
      const userId = user ? user._id : '';
      await errorLog({ error_message: `An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: userId });
    }
  }

  const handleComments = async (first_name: string, last_name: string, msg: string, date: string, userId: string, postId: string, comments: Comment[]) => {
    try {
      setModal(!modal)
      const postUser = await getUser(userId)
      setModalPost({
        first_name: first_name,
        last_name: last_name,
        post_msg: msg,
        date: date,
        user_id: userId,
        profile_pic: postUser.bio && postUser.bio.key ? postUser.bio.key : '',
        comments: comments,
        post_id: postId
      })

      setTrigger(!trigger)

    } catch (error: unknown) {
      const userId = user ? user._id : '';
      await errorLog({ error_message: `An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: userId });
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
      await createComment(comment)
      setCommentText('')
      setSpinner(false)
      const comments = await getComments(postId)
      setPostComments([...comments])
    } catch (error: unknown) {
      const userId = user ? user._id : '';
      await errorLog({ error_message: `An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: userId });
    }
  }

  return (
    <Layout user={user} setRerender={setRerender} >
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

            {
              user && user._id &&
                routerParams.userId === user._id ?
                '' :
                addBtn ?
                  <div className="add-btn-div">
                    <button onClick={(e) => handleAddFriend(e)} className="add-friend-btn">Add Friend</button>
                  </div>
                  : ''
            }

            <h3 className="about-me">About Me</h3>

            <div className="user-bio-div">
              {
                userData ?
                  <><p><span className="bio-data">{`${userData.first_name} ${userData.last_name}`}</span></p><p>Birthday: <span className="bio-data">{userData.birthday}</span></p></>
                  :
                  ""
              }


              {userData &&
                userData.bio ?
                <>
                  <p>Gender: <span className="bio-data">{userData.bio.gender}</span></p>
                  <p>Relationship Status: <span className="bio-data">{userData.bio.relationship_status}</span></p>
                  <p>From: <span className="bio-data">{userData.bio.city} {userData.bio.state} {userData.bio.country}</span></p>
                </>
                :
                null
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
                  userId={routerParams.userId}
                  setTrigger={setTrigger}
                  firstName={user.first_name}
                  lastName={user.last_name}
                  profilePic={userData && userData.bio && userData.bio.key ? userData.bio.key : ''}
                />
              </div>
              :
              <div className="user-profile-card"></div>
          }
          {
            render ?
              !posts.length ?
                <p className="user-feed">No Post</p>
                :
                loading ? <div className="loader"></div> :
                  posts.map((post) => (
                    <div className="card-home-profile" key={post._id}>
                      <div className="user-card">
                        <div>
                          {userData && userData.bio &&
                            userData.bio.key ?
                            <img
                              src={`${s3Url}/${userData.bio.key}`}
                              alt="avatar"
                              className="profile-pic" />
                            :
                            <img
                              src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
                              alt="avatar"
                              className="profile-pic" />
                          }
                        </div>
                        <div className="flex-username">
                          <p className="username">{userData?.first_name} {userData?.last_name}</p>
                          <p className="timestamp">{moment(post.date, "YYYY-MM-DD-HH:mm:ss").fromNow()}</p>
                        </div>
                        {user && user._id &&
                          routerParams.userId === user._id
                          ?
                          <>
                            <DeleteButton
                              postId={post._id}
                              setTrigger={setTrigger}
                              s3Img={post.s3_img}
                              userId={user._id} />
                            <EditButton
                              postId={post._id}
                              post={post.post_msg}
                              setTrigger={setTrigger}
                              user={user} />
                          </>
                          :
                          null
                        }
                      </div>
                      <hr style={{ width: '95%' }} />
                      <div className="msg-div">
                        <div className="post-msg-div">
                          {post.post_msg}
                        </div>
                        {post.s3_img &&
                          <div className="picture-div">
                            <img src={`${s3Url}/${post.s3_img}`} alt="post" className="image-post" />
                          </div>
                        }
                      </div>
                      {
                        <>
                          <div className="comments-div-no-pic" style={{ marginTop: '80px' }}>
                            <hr style={{ width: '95%' }} />
                            <div className="comments-sub-div">
                              <span className="comments-link" onClick={() => handleComments(post.first_name, post.last_name, post.post_msg ? post.post_msg : '', post.date, post.user_id, post._id, post.comments)}>
                                Commets
                              </span>
                              <button className="like-div" onClick={() => handleLikes(post)}>
                                <i className="fa fa-thumbs-up" ></i>
                                <span>{post.likes.length}</span>
                              </button>
                            </div>
                          </div>
                        </>
                      }
                    </div>
                  )) : null}
        </main>
        {modalPost && <Comments modal={modal} modalPost={modalPost} setTrigger={setTrigger} setModal={setModal} userId={user?._id || ''} trigger={trigger} />}
        <aside className="profile-aside-pics">

          <span className="profile-span-pics">
            {
              posts.map((post) => (
                post.s3_img &&
                <img src={`${s3Url}/${post.s3_img}`} alt='post' className="user-pictures" onClick={() => handleClick(post && post.s3_img || '', post._id)} key={post._id} />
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
          {postComments.map((post) => (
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
