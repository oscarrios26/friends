import "./Profile.css";
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPosts, editLikes, getComments, createComment} from "../../services/posts";
import { getUser, updateFriends, getFriend } from "../../services/users";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Layout from "../../components/Layout/Layout";
import EditBio from "../../components/EditBio/EditBio";
import Modal from "react-modal";
import moment from "moment";
import Comments from "../../components/Comments/Comments";
import Suggestions from "../../components/Suggestions/Suggestions";
Modal.setAppElement("#root");

export default function Profile({ mainUser, setRerender}) {
  
  const [userData, setUserData] = useState('')
  const [posts, setPosts] = useState([]);
  const [trigger, setTrigger] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [modalPic, setModalPic] = useState('');
  const [text, setText] = useState('')
  const [postComments, setPostComments] = useState([])
  const [addBtn, setAddBtn] = useState(true)
  const [modalPost, setModalPost] = useState({})
  const [commentText, setCommentText] = useState('')
  const [postId, setPostId] = useState('')
  const [modal, setModal] = useState(false);
 
  const routerParams = useParams();
  const s3Url = process.env.REACT_APP_WS_PREFIX

  useEffect(() => {
    if (mainUser.id) {
      const fetchPosts = async () => {
        try {
        const user = await getUser(routerParams.userId)
        setUserData(user)
        const postResp = await getPosts(routerParams.userId);  
        setPosts(postResp.reverse())
 
        const following = await getFriend(mainUser.id, routerParams.userId)
        if(following){
          setAddBtn(true)
        }else{
          setAddBtn(false)
        }
      
        } catch (error) {
          console.error("An error occurred:", error.message);
        }
    } 
      fetchPosts();
    }
  }, [routerParams.userId, trigger, mainUser.id, mainUser.following]);


  const handleClick = async (pic, msg, postId) => {
    setPostId(postId)
    setOpenModal(!openModal)
    setModalPic(pic)
    setText(msg)
    try {
      const comments = await getComments(postId)
        const commentArray = []
        for (let i = 0; i < comments.length; i++) {
          const profilePic = await getUser(comments[i].userId)
          comments[i].profilePic = profilePic.bio.key
          commentArray.push(comments[i])
        }
        setPostComments([...commentArray])
    } catch (error) {
      console.error("An error occurred:", error.message);
    }
  }

    const handleLikes = async (post) => {
        try {
          if (!post.likes.includes(mainUser.id)) {
            const likes = [...post.likes, mainUser.id]
            await editLikes(post._id, likes)
            setTrigger(!trigger)
          }
        } catch (error) {
          console.error("An error occurred:", error.message);
        }
      }
  
  const handleAddFriend = async (e) => {
    try {
        const following = [{
          first_name: userData.first_name,
          last_name: userData.last_name,
          profile_pic: userData.bio && userData.bio.key,
          userId: userData._id
        },
        ...mainUser.following
        ]
        
        const resp = await updateFriends(mainUser.id, following)
      if (resp) {
        setAddBtn(true)
        e.target.disabled = true
        e.target.hidden = true
        setRerender((prev)=> !prev)
        }
    } catch (error) {
      console.error("An error occurred:", error.message);
    }
  }

  const handleComments = async (first_name, last_name, msg, date, userId, postId, comments) => {
    try {
    const postUser = await getUser(userId)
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
      setTrigger(!trigger)
    } catch (error) {
      console.error("An error occurred:", error.message);
    }
  finally{
    setModal(!modal)
  }
}


  const handleSubmit = async (e) => {
    e.preventDefault()
      const today = new Date();
      const date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
      const time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
    const dateTime = date + "-" + time;
      try {
        const comment = {
          userId: mainUser.id,
          postId: postId,
          first_name: mainUser.first_name,
          last_name: mainUser.last_name,
          comment: commentText,
          date: dateTime
        }
        await createComment(comment)
        setCommentText('')
        const comments = await getComments(postId)
        const commentArray = []
        for (let i = 0; i < comments.length; i++) {
          const profilePic = await getUser(comments[i].userId)
          comments[i].profilePic = profilePic.bio.key
          commentArray.push(comments[i])
        }
        setPostComments([...commentArray])
      } catch (error) {
        console.error("An error occurred:", error.message);
      }
  }

	return (
		<Layout user={mainUser}>
      <div className="profile-flex-container">
        <aside className="profile-aside">
          <div className="profile-span">
            <div className="edit-profile-btn">
              {
                routerParams.userId === mainUser.id 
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
            {routerParams.userId === mainUser.id
            ?
            null
            
            :
            addBtn ?
            false
              :
            <div className="add-btn-div">
            <button onClick={(e)=>handleAddFriend(e)} className="add-friend-btn">Add Friend</button>
            
            </div>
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
                <Suggestions user={mainUser}/> 
            </div>
            
          </div>
          {/* <div className="suggestions-div-profile">
            <Suggestions user={mainUser}/>  
          </div> */}
        </aside>
        <main className="main-flex-container-profile" >
            {mainUser.id === routerParams.userId
              ?
            <div className="post-form-div-profile">
          <PostForm
							userId={routerParams.userId}
              setTrigger={setTrigger}
              firstName={mainUser.first_name}
              lastName={mainUser.last_name}
              profilePic = {userData.bio && userData.bio.key ? userData.bio.key : null}  
              />
              </div>
              :
              <div className="user-profile-card"></div>
            }
          {   
            !posts ?
              <div className="no-post-div">
                <p className="no-post-p">No Post</p>
              </div>
              :
            posts.map((post) => (
						<div className="card-home-profile">
                <div className="user-card">
                  <div className="profile-pic-div">
                  { userData.bio &&
                userData.bio.key ?
                  <img
									src={`${s3Url}/${userData.bio.key}`}
									alt="avatar"
									className="profile-pic"/>
                    :
                  <img
									src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
									alt="avatar"
									className="profile-pic"/>
                  }
                </div>
                <div className="flex-username">
                    <p className="username">{userData.first_name} {userData.last_name}</p>
									<p className="timestamp">{moment(post.date, "YYYY-MM-DD-HH:mm:ss").fromNow()}</p>
								</div>
                  {
                    routerParams.userId === mainUser.id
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
                {post.s3Img  &&
                  <div className="picture-div">
                  <img src={`${s3Url}/${post.s3Img}`} alt="post" className="image-post"/>
                  </div>
                }
              </div>
              {
                <>
                  <div className="comments-div-no-pic">
                    <hr width="95%" />
                    <div className="comments-sub-div">
                    <span className="comments-link" onClick={()=> handleComments(post.first_name, post.last_name, post.post_msg ? post.post_msg : '', post.date, post.userId, post._id, post.comments)}>
                    Commets
                  </span>
                  <button className="like-div" onClick={()=>handleLikes(post)}>
                    <i class="fa fa-thumbs-up" ></i>
                    <span>{post.likes.length}</span>
                  </button>
                  </div>
                </div></>}
						</div>
					))}
        </main>
        <Comments modal={modal} modalPost={modalPost} userData={userData} setTrigger={setTrigger} setModal={setModal} userId={mainUser.id} postId={modalPost.postId} trigger={trigger}/>
        <aside className="profile-aside-pics">
          
					<span className="profile-span-pics">
            {
              posts.map((post) => (
                post.s3Img && 
                <img src={`${s3Url}/${post.s3Img}`} alt='post' className="user-pictures" onClick={()=>handleClick(post.s3Img, post.post_msg, post.date, post._id)} />
              ))
          }
					</span>
        </aside>
      </div>
      <Modal isOpen={openModal} className="modal-container-pc">
        <div className="pic-modal-div-pc">
          <div className="user-pic-div">
          <div className="close-modal-div-pc">
          <button className="close-pic-btn" onClick={(prev)=> setOpenModal(!prev)}>X</button>
          </div>
          <div className="picture-modal-div-pc">
          <img src={`${s3Url}/${modalPic}`} className="picture-modal-pc" alt="post" />
          </div>    
          </div>
          <div className="parent-comment-div">
            <div className="picture-comment-div"><p className="picture-comment">{text}</p>  </div>     
          <div className="modal-comments">
              {postComments.map((post) => (
                <>
                  <div className="picture-comment-container">
                    <img src={`${s3Url}/${post.profilePic}`} alt={post.first_name} className="picture-comment-user" />
                  <Link to={`/profile/${post.id}`} className="profile-link-pic" onClick={(prev)=>setOpenModal(!prev)}><p>{post.first_name} {post.last_name}</p></Link>
                  <p className="moment">{moment(post.date, "YYYY-MM-DD-HH:mm:ss").fromNow()}</p>
                </div><div>
                    <p className="post-comment-pic">{post.comment}</p>
                  </div>
                </>  
              ))}
            </div>
            <form action="POST" onSubmit={handleSubmit}>
            <div className="comment-text-div">
              <input type="text" placeholder="Comment" className="comment-text" value={commentText} onChange={(e)=> setCommentText(e.target.value)}/>
              <button className="comment-btn-pc">Submit</button>
          </div>
          </form>
            </div>
          </div>
      </Modal>
		</Layout>
	);
}
