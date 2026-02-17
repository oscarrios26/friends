import "./Profile.css";
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPosts, editLikes, getComments, createComment } from "../../services/posts";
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
Modal.setAppElement("#root");

export default function Profile({ user, setRerender }) {

  const [userData, setUserData] = useState('')
  const [posts, setPosts] = useState([]);
  const [trigger, setTrigger] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [modalPic, setModalPic] = useState('');
  const [postComments, setPostComments] = useState([])
  const [addBtn, setAddBtn] = useState(false)
  const [modalPost, setModalPost] = useState({})
  const [commentText, setCommentText] = useState('')
  const [postId, setPostId] = useState('')
  const [modal, setModal] = useState(false);
  const [render, setRender] = useState(false);
  const [loading, setLoading] = useState(true);
  const [spinner, setSpinner] = useState(false);

  const routerParams = useParams();
  const s3Url = process.env.REACT_APP_WS_PREFIX

  useEffect(() => {
    if (user.id) {
      const fetchPosts = async () => {
        try {
          const profileUser = await getUser(routerParams.userId)
          setUserData(profileUser)
          const postResp = await getPosts(routerParams.userId);
          setPosts(postResp.reverse())
          setRender(true)
          const following = await getFriend(user.id, routerParams.userId)

          if (!following) {
            setAddBtn(true)
          } else {
            setAddBtn(false)
          }
          setLoading(false)
        } catch (error) {
          await errorLog({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
        }
      }
      fetchPosts();
    }
  }, [routerParams.userId, trigger, user.id]);


  const handleClick = async (pic, postId) => {
    setPostId(postId)
    setOpenModal(!openModal)
    setModalPic(pic)
    try {
      const comments = await getComments(postId)
      setPostComments([...comments])
    } catch (error) {
      await errorLog({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
    }
  }

  const handleLikes = async (post) => {
    try {
      if (!post.likes.includes(user.id)) {
        const likes = [...post.likes, user.id]
        await editLikes(post._id, likes)
        setTrigger(!trigger)
      }
    } catch (error) {
      await errorLog({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
    }
  }

  const handleAddFriend = async (e) => {
    try {
      const friend = {
        first_name: userData.first_name,
        last_name: userData.last_name,
        profile_pic: userData.bio && userData.bio.key,
        userId: userData._id
      }

      const resp = await Promise.all([updateFollowing(user.id, friend), updateFollowed(userData._id, {
        first_name: user.first_name,
        last_name: user.last_name,
        profile_pic: user.bio && user.bio.key,
        userId: user.id
      })])
      if (resp) {
        setAddBtn(true)
        e.target.disabled = true
        e.target.hidden = true
        setRerender((prev) => !prev)
      }
    } catch (error) {
      await errorLog({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
    }
  }

  const handleComments = async (first_name, last_name, msg, date, userId, postId, comments) => {
    try {
      setModal(!modal)
      const postUser = await getUser(userId)
      setModalPost({
        first_name: first_name,
        last_name: last_name,
        post_msg: msg,
        date: date,
        userId: userId,
        profilePic: postUser.bio && postUser.bio.key ? postUser.bio.key : '',
        comments: comments,
        postId: postId
      })

      setTrigger(!trigger)

    } catch (error) {
      await errorLog({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
    }
  }


  const handleSubmit = async (e) => {
    e.preventDefault()
    setSpinner(true)
    const today = new Date();
    const date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
    const time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
    const dateTime = date + "-" + time;
    try {
      const comment = {
        userId: user.id,
        postId: postId,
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
    } catch (error) {
      await errorLog({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
    }
  }

  return (
    <Layout user={user}>
      <div className="profile-flex-container">
        <aside className="profile-aside">
          <div className="profile-span">
            <div className="edit-profile-btn">
              {
                routerParams.userId === user.id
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
              routerParams.userId === user.id ?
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


              {
                userData.bio ?
                  <>
                    <p>Gender: <span className="bio-data">{userData.bio.gender}</span></p>
                    <p>Relationship Status: <span className="bio-data">{userData.bio.relationshipStatus}</span></p>
                    <p>From: <span className="bio-data">{userData.bio.city}, {userData.bio.state} {userData.bio.country}</span></p>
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
          {user.id === routerParams.userId
            ?
            <div className="post-form-div-profile">
              <PostForm
                userId={routerParams.userId}
                setTrigger={setTrigger}
                firstName={user.first_name}
                lastName={user.last_name}
                profilePic={userData.bio && userData.bio.key ? userData.bio.key : null}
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
                          {userData.bio &&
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
                          <p className="username">{userData.first_name} {userData.last_name}</p>
                          <p className="timestamp">{moment(post.date, "YYYY-MM-DD-HH:mm:ss").fromNow()}</p>
                        </div>
                        {
                          routerParams.userId === user.id
                            ?
                            <>
                              <DeleteButton
                                postId={post._id}
                                setTrigger={setTrigger}
                                s3Img={post.s3Img} />
                              <EditButton
                                postId={post._id}
                                post={post.post_msg}
                                setTrigger={setTrigger} />
                            </>
                            :
                            null
                        }
                      </div>
                      <hr width="95%" />
                      <div className="msg-div">
                        <div className="post-msg-div">
                          {post.post_msg}
                        </div>
                        {post.s3Img &&
                          <div className="picture-div">
                            <img src={`${s3Url}/${post.s3Img}`} alt="post" className="image-post" />
                          </div>
                        }
                      </div>
                      {
                        <>
                          <div className="comments-div-no-pic" style={{ marginTop: '80px' }}>
                            <hr width="95%" />
                            <div className="comments-sub-div">
                              <span className="comments-link" onClick={() => handleComments(post.first_name, post.last_name, post.post_msg ? post.post_msg : '', post.date, post.userId, post._id, post.comments)}>
                                Commets
                              </span>
                              <button className="like-div" onClick={() => handleLikes(post)}>
                                <i className="fa fa-thumbs-up" ></i>
                                <span>{post.likes.length}</span>
                              </button>
                            </div>
                          </div></>}
                    </div>
                  )) : null}
        </main>
        <Comments modal={modal} modalPost={modalPost} userData={userData} setTrigger={setTrigger} setModal={setModal} userId={user.id} postId={modalPost.postId} trigger={trigger} />
        <aside className="profile-aside-pics">

          <span className="profile-span-pics">
            {
              posts.map((post) => (
                post.s3Img &&
                <img src={`${s3Url}/${post.s3Img}`} alt='post' className="user-pictures" onClick={() => handleClick(post.s3Img, post._id)} key={post._id} />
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
            <div key={post._id}>
              <div className="picture-comment-container" >
                {post.bio && post.bio.key ? <img src={`${s3Url}/${post.bio.key}`} alt={post.first_name} className="picture-comment-user" /> : <img
                  src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
                  alt="avatar"
                  className="picture-comment-user" />}
                <Link to={`/profile/${post.userId}`} className="profile-link-pic" onClick={(prev) => setOpenModal(!prev)}><p>{post.first_name} {post.last_name}</p></Link>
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
