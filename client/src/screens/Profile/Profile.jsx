import "./Profile.css";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPosts, getPost, editPost } from "../../services/posts";
import { getUser, editUser } from "../../services/users";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Layout from "../../components/Layout/Layout";
import Modal from "react-modal";
import moment from "moment";
import EditBio from "../../components/EditBio/EditBio";
import AWS from 'aws-sdk'
Modal.setAppElement("#root");

export default function Profile({ mainUser }) {
  const routerParams = useParams();
  const [userData, setUserData] = useState([])
  const [mainUserData, setMainUserData] = useState({})
  const [posts, setPosts] = useState([]);
  const [trigger, setTrigger] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [modalPic, setModalPic] = useState('');
  const [text, setText] = useState('')
  const [postComments, setPostComments] = useState([])
  const [btn, setBtn] = useState(false)
  
  useEffect(() => {
    if (mainUser.id) {
      const fetchPosts = async () => {
        const user = await getUser(routerParams.userId)
        let birthdayMonth = user.birthday.substring(5, 7)
        let birthDay = user.birthday.substring(8, 10)
        let birthYear = user.birthday.substring(0, 4)
        let birthdayFormat = `${birthdayMonth}-${birthDay}-${birthYear}`
        user.birthday = birthdayFormat
        setUserData(user)

        const postResp = await getPosts(routerParams.userId);  
        setPosts(postResp.reverse())
      
        const currentUsr = await getUser(mainUser.id)
        setMainUserData(currentUsr)
 
        for (let i = 0; i < currentUsr.following.length; i++) {
          if (currentUsr.following[i].userId === user._id) {
            setBtn(true)
        }
        }
    } 
      fetchPosts();
    }
  }, [routerParams.userId, trigger, mainUser.id]);

  const handleClick = (e) => {
    let copy = Object.entries(e.target)
    setPostComments(copy[1][1].comments)
    setOpenModal(!openModal)
    setModalPic(e.target.alt)
    setText(e.target.name)
  }

  const handleCloseModal = () => {
    setOpenModal(!openModal)
  }

    const handleLikes = async (e) => {
    try {
      const postResponse = await getPost(e.target.attributes[1].value)
      if (!postResponse.likes.includes(mainUser.id)) {
        let updatedPost = {
        ...postResponse,
        likes: [...postResponse.likes, mainUser.id]
        }
        await editPost(postResponse._id, updatedPost)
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
          profile_pic: userData.picture,
          userId: userData._id
        },
        ...mainUserData.following
        ],
        }
        const resp = await editUser(mainUser.id, followedUser)
          if (resp) {
            e.target.disabled = true
            e.target.hidden = true
        }
    } catch (error) {
      throw error
    }
  }

	return (
		<Layout user={mainUser}>
      <div className="profile-flex-container">
        <aside className="profile-pics-aside">
          <span className="pictures-span">
            <div className="edit-profile-btn">
              {
                routerParams.userId === mainUser.id 
                  ?
                  <EditBio mainUserData={mainUserData} setTrigger={setTrigger} />
                  :
                null
              }
            </div>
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
					</span>
        </aside>
        <main className="main-flex-container">
          {routerParams.userId === mainUser.id
            ?
            null
            :
            btn ?
            null
              :
            <div className="add-btn">
            <button onClick={(e)=>handleAddFriend(e)}>Add Friend</button>
            </div>
          }
          <div className="post-form-div">
            {mainUser.id === routerParams.userId
              ?
          		<PostForm
							userId={routerParams.userId}
              setTrigger={setTrigger}
              userName={mainUser.first_name}
              profilePic = {mainUserData.bio && mainUserData.bio.key ? mainUserData.bio.key : null}  
              />
              :
              null
          }

					</div>
          {   
            posts.map((post) => (
						<div className="card">
              <div className="user-card">
                  { userData.bio &&
                userData.bio.key ?
                  <img
									src={`https://friends-pictures.s3.us-east-2.amazonaws.com/${userData.bio.key}`}
									alt="avatar"
									className="profile-pic"/>
                    :
                  <img
									src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
									alt="avatar"
									className="profile-pic"/>
                  }

                <div className="flex-username">
                    <p className="username">{userData.first_name}</p>
									<p className="timestamp">{moment(post.date).fromNow()}</p>
								</div>
                  {
                    mainUser.id === post.userId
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
                <><hr width="95%" />
                  <div className="comments-div">
                  <span className="comments-link">
                    Commets
                  </span>
                  <div className="like-div">
                    <i class="fa fa-thumbs-up" id={post._id} onClick={handleLikes}></i>
                    <span>{post.likes.length}</span>
                  </div>
                  </div></> :
                <>
                  <div className="comments-div-no-pic" style={{ marginTop: '80px' }}>
                    <hr width="95%" />
                    <div className="comments-sub-div">
                    <span className="comments-link">
                    Commets
                  </span>
                  <div className="like-div">
                    <i class="fa fa-thumbs-up" id={post._id} onClick={handleLikes}></i>
                    <span>{post.likes.length}</span>
                  </div>
                  </div>
                </div></>}
						</div>
					))}
        </main>
			<aside className="profile-pics-aside">
					<span className="pictures-span">
            {
              posts.map((post) => (
                post.s3Img && 
                <img src={`https://friends-pictures.s3.us-east-2.amazonaws.com/${post.s3Img}`} alt={post.s3Img} name={post.post_msg} className="user-pictures" comments={post.comments} onClick={handleClick} />
              ))
           }
					</span>
        </aside>
      </div>
      <Modal isOpen={openModal} className="modal-container">
        <div className="pic-modal-div">
          <div className="close-modal-div">
           <button className="close-pic-btn" onClick={handleCloseModal}>X</button>
        </div>
          {text}
        <img src={`https://friends-pictures.s3.us-east-2.amazonaws.com/${modalPic}`} className="picture-modal" alt="" />
          <div className="modal-comments">
            {postComments.map((post) => (
              <>
                <img src={`https://friends-pictures.s3.us-east-2.amazonaws.com/${post.profilePic}`} alt={post.first_name} />
                <p>{post.first_name}</p>
                <p>{post.comment}</p>
              </>
            ))}
        </div>
          </div>
      </Modal>
		</Layout>
	);
}
