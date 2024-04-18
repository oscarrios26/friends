import "./Home.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllPosts, editPost, getPost, getUserPosts } from "../../services/posts";
import { getUsers, getUser } from "../../services/users";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Layout from "../../components/Layout/Layout";
import moment from "moment";
import Modal from "react-modal";
Modal.setAppElement("#root");

export default function Home({ user }) {
  const [userData, setUserData] = useState([])
  const [posts, setPosts] = useState([]);
  const [userList, setUserList] = useState([]);
  const [userPicture, setUserPicture] = useState('');
  const [trigger, setTrigger] = useState(false);
  const [modal, setModal] = useState(false);
  const [modalPost, setModalPost] = useState({});
  const [comments, setComments] = useState([])
  const [commentText, setCommentText] = useState('')
  const [btn, setBtn] = useState(false)

  const s3Url = process.env.REACT_APP_WS_PREFIX

  useEffect(() => {
    if (user.id) {
      const fetchPosts = async () => {
        const allUsers = await getUsers()
        const allPosts = await getAllPosts(); 
        const myPosts = await getUserPosts(user.id)

        const currentUser = allUsers.find((usr) => {
        return usr._id === user.id
        })
        setUserData(currentUser)
        setUserPicture(currentUser.bio && currentUser.bio.key)
        let userIndex = allUsers.findIndex((e) => e._id === user.id)
        allUsers.splice(userIndex, 1)
        setUserList(allUsers)

        for (let i = 0; i < myPosts.length; i++) {
          myPosts[i].profile_pic = currentUser.bio.key
        }
        let userPosts = [...myPosts]
        for (let i = 0; i < currentUser.following.length; i++) {
          for (let k = 0; k < allPosts.length; k++) {
            if (currentUser.following[i].userId === allPosts[k].userId) {
              allPosts[k].profile_pic = currentUser.following[i].profile_pic
              userPosts.push(allPosts[k])
            }
          }
        }

      userPosts.sort((a,b)=>{
        return new Date(b.date) - new Date(a.date);
      });
      setPosts(userPosts)
    }
     fetchPosts();
    }
  }, [user.id, trigger, user.first_name, user.last_name]);
  
  const handleComments = async (first_name, last_name, msg, date, userId, postId, comments) => {
    try {
    const postUser = await getUser(userId)
    setModal(!modal)
    setComments(comments)
    setModalPost({
      first_name: first_name,
      last_name: last_name,
      post_msg: msg,
      date: date,
      userId: userId,
      profilePic: postUser.bio.key,
      comments: comments,
      postId: postId
    })
    } catch (error) {
      throw error
    }
  }

const handleChange = (e) => {
    setCommentText(e.target.value)
    if (e.target.value === '') {
      setBtn(true)
    } else {
      setBtn(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTrigger(!trigger)
    setBtn(false)
      let today = new Date();
      let date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
      let time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
    let dateTime = date + "-" + time;
    if (commentText !== '') {
      try {
        const postResp = await getPost(modalPost.postId)
        const updatePost = {
          ...postResp,
          comments: [
            ...postResp.comments,
            {
              comment: commentText,
              profilePic: userData.bio.key,
              first_name: user.first_name,
              last_name: user.last_name,
              date: dateTime,
              id: user.id
            }
          ]
        }
        await editPost(modalPost.postId, updatePost)
        setCommentText('')
        const postResponse = await getPost(modalPost.postId)
        setComments(postResponse.comments)
      } catch (error) {
        throw error
      }
    } else {
      setBtn(true)
    }
  }


  const handleLikes = async (post) => {
    try {
      if (!post.likes.includes(user.id)) {
        let updatedPost = {
        ...post,
        likes: [...post.likes, user.id]
        }
        await editPost(post._id, updatedPost)
        setTrigger(!trigger)
      }
    } catch (error) {
      throw error
    }
  }

  return (
    <Layout user={user}>
      <div className="home-flex-container">
        <aside className="friend-suggestions-div">
              {user && (
              <Link to={`/profile/${user.id}`} className="profile-link">{user && `${user.first_name} ${user.last_name}`}</Link>
            )}
          <span className="suggestion-span">
            { 
              userList.map(user => (
                user.bio && user.bio.key ?
                  <Link to={`/profile/${user._id}`}>
                    <div className="users-div">
                      <img src={`${s3Url}/${user.bio.key}`} alt={user.first_name} className="users-pics" />
                      {`${user.first_name} ${user.last_name}`}
                    </div>
                  </Link>
                  :
                  <Link to={`/profile/${user._id}`}>
                    <div className="users-div">
                      <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt={user.first_name} className="users-pics" />
                      {`${user.first_name} ${user.last_name}`}
                    </div>
                  </Link>
              ))
            }
          </span>
        </aside>
        <main className="main-flex-container">
          <div className="post-form-div">
            <PostForm
              userId={user.id}
              firstName={user.first_name}
              lastName={user.last_name}
              setTrigger={setTrigger}
              profilePic={ userPicture}
            />
          </div>
          {   
            user.following && !user.following.length
              ?
              <h4> No followers to show. Please add.</h4>
          :
            posts.map((post) => (
            <div className="card">
              <div className="user-card">
                  {
                    post.profile_pic ? 
                    <img
                    src={`${s3Url}/${post.profile_pic}`}
                    alt="avatar"
                    className="profile-pic"/>
                    :
                      <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt="avatar" className="profile-picture" />
                    }
                <div className="flex-username">
                    <Link to={`/profile/${post.userId}`}><p className="username">{post.first_name} {post.last_name}</p></Link>
                  <p className="timestamp">{moment(post.date).fromNow()}</p>
                </div>
                {
                    user.id === post.userId
                      ?
                      <>
                        <DeleteButton
                        postId={post._id}
                        setTrigger={setTrigger}
                        image={post.Key}
                        pictureId={post.pictureId}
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
                {post.s3Img  &&
                  <div className="picture-div">
                  <img src={`${s3Url}/${post.s3Img}`} alt="" className="image-post"/>
                  </div>
                }
              </div>
              {
                <>
                  <div className="comments-div-no-pic" style={{ marginTop: '80px' }}>
                    <hr width="95%" />
                    <div className="comments-sub-div">
                    <span className="comments-link" onClick={()=> handleComments(post.first_name, post.last_name, post.post_msg ? post.post_msg : '', post.date, post.userId, post._id, post.comments)}>
                  Commets
                    </span>
                    <button className="like-div" onClick={()=>handleLikes(post)} >
                    <i class="fa fa-thumbs-up"></i>
                    {post.likes.length}
                  </button>
                  </div>
                    </div>
                  </>}
            </div>
            ))}
            <Modal isOpen={modal} className="modal-container">
            <form action="" onSubmit={handleSubmit}>
              <div className="comments-modal-div">
                <div className="comments-div">
                  <div className="postInfo">
                    <img src={`${s3Url}/${modalPost.profilePic}`} alt="" className="userPicModal"/>
                    <h3>{modalPost.first_name} {modalPost.last_name}</h3>
                    <p>{moment(modalPost.date).fromNow()}</p>
                  </div>
                  <div className="postValue">
                    <p>{modalPost.post_msg}</p>
                  </div>
                  <div className="comment-text">
                    <textarea
                    className="comment-textarea"
                    placeholder="Comment"
                    autoFocus
                    value={commentText}
                    onChange={handleChange} />
                    <button disabled={btn}>Submit</button>
                  </div>
                  
                  <div className="all-comments-div">
                    <hr width="95%" />
                    {comments  &&
                      comments.map((e) => (
                        <>
                          <img src={`${s3Url}/${e.profilePic}`} alt="" />
                          <p>{e.first_name}</p><p>{e.last_name}</p>
                          <p>{e.comment}</p>
                          <p>{moment(e.date).fromNow()}</p>
                        </>
                      ))
                    }
                  </div>
                </div>
              </div>
            </form>
              </Modal>
        </main>
        <aside className="rigth-aside"></aside>
      </div>
    </Layout>
  );
}

