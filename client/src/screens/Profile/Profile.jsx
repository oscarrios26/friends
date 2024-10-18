import "./Profile.css";
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPosts, editPost, getComments, createComment} from "../../services/posts";
import { getUser, editUser, getUsers } from "../../services/users";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Layout from "../../components/Layout/Layout";
import EditBio from "../../components/EditBio/EditBio";
import Modal from "react-modal";
import moment from "moment";
import Comments from "../../components/Comments/Comments";
Modal.setAppElement("#root");

export default function Profile({ mainUser, setRerender}) {
  
  const [userData, setUserData] = useState([])
  const [posts, setPosts] = useState([]);
  const [trigger, setTrigger] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [modalPic, setModalPic] = useState('');
  const [modalComment, setModalComment] = useState(false);
  const [text, setText] = useState('')
  const [postComments, setPostComments] = useState([])
  const [addBtn, setAddBtn] = useState(false)
  const [commentModal, setCommentModal] = useState({})
  const [comments, setComments] = useState([])
  // const [friends, setFriends] = useState([])
  const [commentText, setCommentText] = useState('')
  const [postId, setPostId] = useState('')
  const [userList, setUserList] = useState([])
  const [style, setStyle] = useState({})

  const routerParams = useParams();
  const s3Url = process.env.REACT_APP_WS_PREFIX

  useEffect(() => {
    if (mainUser.id) {
      const fetchPosts = async () => {
        try {
        const user = await getUser(routerParams.userId)
        const allUsers = await getUsers()
        setUserData(user)
        const postResp = await getPosts(routerParams.userId);  
        setPosts(postResp.reverse())
  
        for (let i = 0; i < mainUser.following.length; i++) {
          if (mainUser.following[i].userId === user._id) {
            setAddBtn(true)
        }
        }

        // const userFriends = []
        // for (let i = 0; i < user.following.length; i++){
        //     for (let k = 0; k < allUsers.length; k++) {
        //       if (user.following[i].userId === allUsers[k]._id) {
        //       userFriends.push(allUsers[k])
        //     }
        //   } 
        // }
        //   setFriends(userFriends)
          
        const userSuggestions = allUsers.slice()
        let userIndex = userSuggestions.findIndex((e) => e._id === mainUser.id)
        userSuggestions.splice(userIndex, 1)
        setUserList(userSuggestions)
        } catch (error) {
          throw error
        }
    } 
      fetchPosts();
    }
  }, [routerParams.userId, trigger, mainUser.id, mainUser.following]);


  const handleClick = async (pic, msg, date, postId) => {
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
      throw error
    }
  }

    const handleLikes = async (post) => {
      try {
      if (!post.likes.includes(mainUser.id)) {
        let updatedPost = {
        ...post,
        likes: [...post.likes, mainUser.id]
        }
        await editPost(post._id, updatedPost)
        setTrigger(!trigger)
      }
    } catch (error) {
      throw error
    }
    }
  
  const handleAddFriend = async (e) => {
    try {
        const followedUser = {
        following:[{
          first_name: userData.first_name,
          last_name: userData.last_name,
          profile_pic: userData.bio && userData.bio.key,
          userId: userData._id
        },
        ...mainUser.following
        ],
        }
        const resp = await editUser(mainUser.id, followedUser)
      if (resp) {
        setAddBtn(true)
        e.target.disabled = true
        e.target.hidden = true
        setRerender((prev)=> !prev)
        }
    } catch (error) {
      throw error
    }
  }

  const handleComments = async(first_name, last_name, msg, date, userId, postId, comments) => {
    setModalComment(!modalComment)
    setComments(comments)
    setCommentModal({
      first_name: first_name,
      last_name: last_name,
      post_msg: msg,
      date: date,
      userId: userId,
      profilePic: userData.bio.key,
      comments: comments,
      postId: postId
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
      let today = new Date();
      let date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
      let time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
    let dateTime = date + "-" + time;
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
        throw error
      }
  }

  function hello() {
    setStyle({ marginTop: "-250px"})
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
                  <><p className="photos-p">Photos</p>
                    <Link to={`/${routerParams.userId}/friends`} style={{ textDecoration: 'none' }}>
                      <p className="photos-p">Friends</p>
                    </Link>
                    <EditBio mainUserData={userData} setTrigger={setTrigger} /></>
                  :
                  <><p className="photos-p">Photos</p>
                  <Link to={`/${routerParams.userId}/friends`} style={{ textDecoration: 'none' }}>
                    <p className="photos-p">Friends</p>
                  </Link></>
              }
            </div>
            {routerParams.userId === mainUser.id
            ?
            null
            :
            addBtn ?
            null
              :
            <div className="add-btn">
            <button onClick={(e)=>handleAddFriend(e)} className="add-friend-btn">Add Friend</button>
            </div>
          }
            <h3 className="about-me">About Me</h3>
            <p><span className="bio-data">{`${userData.first_name} ${userData.last_name}`}</span></p>
            <p>Birthday: <span className="bio-data">{userData.birthday}</span></p>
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
            <div>
              <div className="friends-div">
                <div className="suggeston-p">Friend Suggestions</div>
                <div className="suggestion-users-profile">
                {userList.map((friend) => (
                <Link to={`/profile/${friend._id}`} className="users-links">
                    <div className="users-div-profile">
                    {friend.bio && friend.bio.key ? <img src={`${s3Url}/${friend.bio.key}`} alt={friend.first_name} className="users-pics-profile" /> :
                      <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt={friend.first_name} className="users-pics-profile" />}
                      {`${friend.first_name} ${friend.last_name}`}
                    </div>
                  </Link>
                ))}
                </div>
            </div>
          </div>
          </div>
        </aside>
        <main className="main-flex-container-profile" style={style}>
          <div className="post-form-div">
            {mainUser.id === routerParams.userId
              ?
          <PostForm
							userId={routerParams.userId}
              setTrigger={setTrigger}
              firstName={mainUser.first_name}
              lastName={mainUser.last_name}
              profilePic = {userData.bio && userData.bio.key ? userData.bio.key : null}  
              />
              :
              ()=> hello
          }
					</div>
          {   
            posts.map((post) => (
						<div className="card">
              <div className="user-card">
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
                  <button className="like-div" onClick={()=>handleLikes(post)}>
                    <i class="fa fa-thumbs-up" ></i>
                    <span>{post.likes.length}</span>
                  </button>
                  </div>
                </div></>}
						</div>
					))}
        </main>
        <Comments modal={modalComment} comments={comments} modalPost={commentModal} setModal={setModalComment} setTrigger={setTrigger} userData={userData} user={mainUser} setComments={setComments}/>
        <aside className="profile-aside-pics">
          
					<span className="profile-span-pics">
            {
              posts.map((post) => (
                post.s3Img && 
                <img src={`${s3Url}/${post.s3Img}`} alt='' className="user-pictures" onClick={()=>handleClick(post.s3Img, post.post_msg, post.date, post._id)} />
              ))
          }
					</span>
        </aside>
      </div>
      <Modal isOpen={openModal} className="modal-container">
        <div className="pic-modal-div">
          <div className="close-modal-div">
          <button className="close-pic-btn" onClick={(prev)=> setOpenModal(!prev)}>X</button>
          </div>
          <div className="picture-modal-div">
          <img src={`${s3Url}/${modalPic}`} className="picture-modal" alt="" />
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
              <button>Submit</button>
          </div>
          </form>
            </div>
          </div>
      </Modal>
		</Layout>
	);
}
