import "./Home.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { editLikes, getUserPosts } from "../../services/posts";
import { getUsers, getUser, getUserSuggestions } from "../../services/users";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Comments from "../../components/Comments/Comments";
import Suggestions from "../../components/Suggestions/Suggestions"
import Layout from "../../components/Layout/Layout";
import moment from "moment";
import Modal from "react-modal";
Modal.setAppElement("#root");

export default function Home({ user }) {
  const [userData, setUserData] = useState([])
  const [userPicture, setUserPicture] = useState('')
  const [posts, setPosts] = useState([]);
  const [trigger, setTrigger] = useState(false);
  const [modal, setModal] = useState(false);
  const [modalPost, setModalPost] = useState({});
  const [userList, setUserList] = useState([]);

  const s3Url = process.env.REACT_APP_WS_PREFIX

  useEffect(() => {
    if (user.id) {
      const fetchPosts = async () => {
      try {
        const suggestions = await getUserSuggestions()
        const myPosts = await getUserPosts(user.id)
        

        setUserData(user)
        setUserPicture(user.bio && user.bio.key)

        let allPosts = [...myPosts]
        if(user.following){
          for (let i = 0; i < user.following.length; i++) {
          let post = await getUserPosts(user.following[i].userId)
          allPosts.push(...post)
        }
        }
        
        for (let i = 0; i < allPosts.length; i++) {
          let user = await getUser(allPosts[i].userId)
          if(user.bio){
            allPosts[i].key = user.bio.key
          }
        }
        
        allPosts.sort((a,b)=>{
        return new Date(b.createdAt) - new Date(a.createdAt);
        });
        
      setPosts([...allPosts])
        let userIndex = suggestions.findIndex((e) => e._id === user.id)
        suggestions.splice(userIndex, 1)
        setUserList(suggestions)
        }
      catch (error) {
        console.error("An error occurred:", error.message);
      }
      }
    fetchPosts();
    }
  }, [user.id, trigger, user.first_name, user.last_name]);

  
  
  const handleComments = async (first_name, last_name, msg, date, userId, postId, comments) => {
    try {
    const postUser = await getUser(userId)
    setModal(!modal)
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
      console.error("An error occurred:", error.message);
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
      console.error("An error occurred:", error.message);
    }
  }

  return (
    <Layout user={user}>
      <div className="home-flex-container">
         <aside className="friend-suggestions-div">
          <span className="suggestion-span">
             <div className="suggeston-p">Friend Suggestions</div>
            <div className="suggestion-users">
            { 
              userList.map(user => (
                  <Link to={`/profile/${user._id}`} className="users-links">
                    <div className="users-div">
                    {user.bio && user.bio.key ? <img src={`${s3Url}/${user.bio.key}`} alt={user.first_name} className="users-pics" /> :
                      <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt={user.first_name} className="users-pics" />}
                      {`${user.first_name} ${user.last_name}`}
                    </div>
                  </Link>
              ))
              }
              </div>
          </span>
        </aside>
        <aside className="friend-suggestions-div-phone">
          <div className="postform-component-phone">
          <PostForm
            userId={user.id}
            firstName={user.first_name}
            lastName={user.last_name}
            setTrigger={setTrigger}
            profilePic={userPicture}
          />
          </div>
          <div className="suggestions-home-flex">
        <Suggestions user={user.id}/>   
          </div>
          
        </aside>
        <main className="main-flex-container">
          <div className="home-postform">
            <PostForm
            userId={user.id}
            firstName={user.first_name}
            lastName={user.last_name}
            setTrigger={setTrigger}
            profilePic={userPicture}
          />
          </div>
            
          {   
            user.following && !user.following.length
              ?
              <h4> No followers to show. Please add.</h4>
          :
            posts.map((post) => (
            <div className="card-home">
                <div className="user-card">
                  <div className="profile-pic-div">
                  {
                    post.key ? 
                    <img
                    src={`${s3Url}/${post.key}`}
                    alt="avatar"
                    className="profile-pic"/>
                    :
                    <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt="avatar" className="profile-pic" />
                    }
                    </div>
                <div className="flex-username">
                    <Link to={`/profile/${post.userId}`} className="username"><p >{post.first_name} {post.last_name}</p></Link>
                  <p className="timestamp">{moment(post.date, "YYYY-MM-DD-HH:mm:ss").fromNow()}</p>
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
                  <img src={`${s3Url}/${post.s3Img}`} alt="post" className="image-post"/>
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
          <Comments modal={modal} modalPost={modalPost} userData={userData} setTrigger={setTrigger} setModal={setModal} user={user} />
        </main>
        <aside className="rigth-aside"></aside>
      </div>
    </Layout>
  );
}

