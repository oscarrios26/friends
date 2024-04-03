import "./Home.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllPosts, editPost, getPost, getUserPosts } from "../../services/posts";
import { getUsers } from "../../services/users";
import { getBios } from "../../services/bio";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Layout from "../../components/Layout/Layout";
import moment from "moment";
import Modal from "react-modal";
Modal.setAppElement("#root");

export default function Home({ user }) {
  const [posts, setPosts] = useState([]);
  const [userList, setUserList] = useState([]);
  const [userPicture, setUserPicture] = useState('');
  const [trigger, setTrigger] = useState(false);
  const [modal, setModal] = useState(false);
  const [modalPost, setModalPost] = useState({});
  const [comment, setComment] = useState({});
  const [postComments, setPostComments] = useState([]);
  const [likeCss, setLikeCss] = useState({});

  useEffect(() => {
    if (user.id) {
      const fetchPosts = async () => {
        const allUsers = await getUsers()
        const allPosts = await getAllPosts(); 
        const allBios = await getBios()
        const myPosts = await getUserPosts(user.id)

        for (let i = 0; i < allUsers.length; i++){
          for (let k = 0; k < allBios.length; k++){
            if (allUsers[i]._id === allBios[k].userId) {
              allUsers[i].profilePic = allBios[k].key
            }
          }
        }

          for (let i = 0; i < myPosts.length; i++){
          for (let k = 0; k < allBios.length; k++){
            if (myPosts[i].userId === allBios[k].userId) {
              myPosts[i].profilePic = allBios[k].key
            }
          }
        }
        
        const me = allUsers.find((e) => {
        return e._id === user.id
        })
        setUserPicture(me.profilePic)

        let userIndex = allUsers.findIndex((e) => e._id === user.id)
        allUsers.splice(userIndex, 1)
      setUserList(allUsers)
       
        for (let i = 0; i < allPosts.length; i++){
          for (let k = 0; k < allBios.length; k++){
            if (allPosts[i].userId === allBios[k].userId) {
              allPosts[i].profilePic = allBios[k].key
            }
          }
        }
        let userFriendsPosts = [...myPosts]
        for (let i = 0; i < me.following.length; i++) {
          for (let k = 0; k < allPosts.length; k++) {
            if (me.following[i].userId === allPosts[k].userId) {
              userFriendsPosts.push(allPosts[k])
            }
          }
        }

      userFriendsPosts.sort((a,b)=>{
        return new Date(b.date) - new Date(a.date);
      });
        
        setPosts(userFriendsPosts)
        
      setComment({
      first_name: user.first_name,
      last_name: user.last_name,
      id: user.id
        })
    }
     fetchPosts();
    }
  }, [user.id, trigger, user.first_name, user.last_name]);
  
  const handleComments = async(e) => {
    setModal(!modal)
    let copy = Object.entries(e.target)
    setPostComments(copy[1][1].comments)

    const allUsers = await getUsers()
    const allBios = await getBios()
    console.log(allBios)
       for (let i = 0; i < allUsers.length; i++){
          for (let k = 0; k < allBios.length; k++){
            if (allUsers[i]._id === allBios[k].userId) {
              allUsers[i].profilePic = allBios[k].key
            }
          }
        }
    console.log(allUsers)
    const postUser = allUsers.find((user) => {
      return user._id === e.target.attributes[5].value
    })
    setModalPost({
      first_name: e.target.attributes[1].value,
      post_msg: e.target.attributes[2].value,
      date: e.target.attributes[3].value,
      s3Img: e.target.attributes[4].value,
      userId: e.target.attributes[5].value,
      postId: e.target.attributes[6].value,
      profilePic: postUser.profilePic
    })
  }

  const handleChange = (e) => {
    let findPost = posts.find((post) => {
      return post._id === modalPost.postId
    })
    console.log(findPost.comments)
    setComment({
      post_msg: modalPost.post_msg,
      date: modalPost.date,
      first_name: modalPost.first_name,
      userId: modalPost.userId,
      s3Img: modalPost.s3Img,
      comments: [
           
          ...findPost.comments,
        
        {
        comment: e.target.value,
        profilePic: userPicture,
        first_name: user.first_name,
        last_name: user.last_name,
        id: user.id
      }
      
      ]
    })
  }

  const handleSubmit = async(e) => {
    try {
    e.preventDefault()
    await editPost(modalPost.postId, comment)
      const postResponse = await getPost(modalPost.postId)
      console.log(postResponse.comments)
    setPostComments(postResponse.comments)
    } catch (error) {
      throw error
    }
  }

  const handleLikes = async (e) => {
    try {
      setLikeCss({
        pointerEvents: 'none'
      })
      console.log('come on')
      const postResponse = await getPost(e.target.attributes[1].value)
      if (!postResponse.likes.includes(user.id)) {
        let updatedPost = {
        ...postResponse,
        likes: [...postResponse.likes, user.id]
        }
        await editPost(postResponse._id, updatedPost)
        setTrigger(!trigger)
      }
    } catch (error) {
      throw error
    }
  }



  return (
    <Layout user={user}>
      <div className="home-flex-container">
        <aside className="friend-suggestion-div">
              {user && (
              <Link to={`/profile/${user.id}`} className="profile-link">{user && `${user.first_name} ${user.last_name}`}</Link>
            )}
          <span className="suggestion-span">
            { 
              userList.map(user => (
                user.profilePic ?
                  <Link to={`/profile/${user._id}`}>
                    <div className="users-div">
                      <img src={`https://friends-pictures.s3.us-east-2.amazonaws.com/${user.profilePic}`} alt={user.first_name} className="users-pics" />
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
              userName={user.first_name}
              setTrigger={setTrigger}
              profilePic={ userPicture}
            />
          </div>
          {   
            !posts.length
              ?
              <h4> No followers to show. Please add.</h4>
          :
            posts.map((post) => (
            <div className="card">
              <div className="user-card">
                  {
                    post.profilePic ? 
                    <img
                    src={`https://friends-pictures.s3.us-east-2.amazonaws.com/${post.profilePic}`}
                    alt="avatar"
                    className="profile-pic"
                      />
                      :
                      <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt="avatar" className="profile-picture" />
                    
                    }
                <div className="flex-username">
                  <Link to={`/profile/${post.userId}`}><p className="username">{post.first_name}</p></Link>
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
                  <img src={`https://friends-pictures.s3.us-east-2.amazonaws.com/${post.s3Img}`} alt="" className="image-post"/>
                  </div>
                }
              </div>
              {post.pictureId ?
                  <>
                  <hr width="95%" />
                  <div className="comments-div" >
                      <span className="comments-link" name={post.first_name} post={post.post_msg ? post.post_msg : ''} date={post.date} picture={post.profilePic ? post.profilePic : ''} userId={post.userId} postId={post._id}  comments={post.comments} onClick={handleComments}>
                  Commets
                  </span>
                      <div className="like-div">
                    <i class="fa fa-thumbs-up" id={post._id} onClick={(e)=>handleLikes(e)} style={likeCss}></i>
                    {post.likes.length}
                  </div>
                    </div>
                  </> :
                <>
                  <div className="comments-div-no-pic" style={{ marginTop: '80px' }}>
                    <hr width="95%" />
                    <div className="comments-sub-div">
                        <span className="comments-link" name={post.first_name} post={post.post_msg ? post.post_msg : ''} date={post.date} picture={post.profilePic ? post.profilePic : ''} userId={post.userId} postId={post._id} comments={post.comments} onClick={handleComments}>
                  Commets
                  </span>
                  <div className="like-div">
                    <i class="fa fa-thumbs-up" id={post._id} onClick={(e)=>handleLikes(e)} style={likeCss}></i>
                    {post.likes.length}
                  </div>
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
                    <img src={`https://friends-pictures.s3.us-east-2.amazonaws.com/${modalPost.profilePic}`} alt="" className="userPicModal"/>
                    <h3>{modalPost.first_name}</h3>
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
                      onChange={handleChange} />
                    <button>Submit</button>
                  </div>
                  
                  <div className="all-comments-div">
                    <hr width="95%" />
                    {postComments  &&
                      postComments.map((e) => (
                        <>
                          <img src={`https://friends-pictures.s3.us-east-2.amazonaws.com/${e.profilePic}`} alt="" />
                          <p>{e.first_name}</p><p>{e.last_name}</p>
                          <p>{e.comment}</p>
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

