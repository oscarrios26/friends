import "./Profile.css";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPosts, getPost, editPost } from "../../services/posts";
import { getUser, editUser } from "../../services/users";
import { createBio, getBio } from "../../services/bio";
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
  const [mainUserData, setMainUserData] = useState()
  const [posts, setPosts] = useState([]);
  const [bio, setBios] = useState({});
  const [trigger, setTrigger] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [openBioModal, setOpenBioModal] = useState(false);
  const [modalPic, setModalPic] = useState('');
  const [text, setText] = useState('')
  const [postComments, setPostComments] = useState([])
  const [profilePic, setProfilePic] = useState('')
  const [btn, setBtn] = useState(false)
  const [userBio, setUserBio] = useState({
    userId: routerParams.userId
  })
  
            const s3 = new AWS.S3({
    accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID,
    secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY,
    region: process.env.REACT_APP_REGION
          });
  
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

        const bioResp = await getBio(routerParams.userId);  
      
        const currentUsr = await getUser(mainUser.id)
        setMainUserData(currentUsr)
        console.log(currentUsr, user)
        for (let i = 0; i < currentUsr.following.length; i++) {
          if (currentUsr.following[i].userId === user._id) {
            setBtn(true)
        }
        }
        setBios(...bioResp)
    } 
      fetchPosts();
    }
  }, [routerParams.userId, trigger, mainUser.id]);

  const handleClick = (e) => {
    console.log(e)
    let copy = Object.entries(e.target)
    setPostComments(copy[1][1].comments)
    setOpenModal(!openModal)
    setModalPic(e.target.alt)
    setText(e.target.name)
  }

  const handleCloseModal = () => {
    setOpenModal(!openModal)
  }

  const handleFileChange = (e) => {
    let file = e.target.files[0]
    setProfilePic(file)
  }

    const handleSubmit = async(e) => {
      e.preventDefault();
      try {
        const params = {
        Bucket: 'friends-pictures',
        Key: `${profilePic.name}`,
        Body: profilePic
      };
      await s3.upload(params, function(error, data) {
        if (error) {
          throw error
        }
      }).promise()
      const responce = await createBio({...userBio, key:profilePic.name})
      setOpenBioModal(!openBioModal)
      setTrigger(!trigger)
      return responce
    } catch (error) {
      throw error
    }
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
    console.log(e)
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
              bio && bio.userId === mainUser.id
              ?
              <EditBio bioData={bio} setTrigger={setTrigger} />
             :null
            }
            </div>
            <h3 className="about-me">About Me</h3>
              <p>{`${userData.first_name} ${userData.last_name}`}</p>

            <p>Birthday: {userData.birthday}</p>
            {
              bio ?
                <>
                <p>Gender: {bio.gender}</p>
                  <p>Relationship Status: {bio.relationshipStatus}</p>
                  <p>From: {bio.city},{bio.state} {bio.country}</p>
                </>
                :
                routerParams.userId === mainUser.id 
                ?
                  <button className="bioBtn" onClick={() => setOpenBioModal(!openBioModal)}>add bio</button> 
                  :
                  null
            }
					</span>
        </aside>
        <Modal isOpen={openBioModal} className="modal-container">
          <div className="bio-modal-container">
            <div className="close-modal-div">
              <button className="close-pic-btn" onClick={()=>setOpenBioModal(!openBioModal)}>X</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-div">
                Bio
                <select id="gender-select" onChange={(e) => setUserBio({...userBio, gender: e.target.value})} required>
                <option value="">--Gender--</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="non-binary">Non-Binary</option>
                <option value="other">Other</option>
              </select>
                <select id="relationshipStatus-select" onChange={(e) => setUserBio({ ...userBio, relationshipStatus: e.target.value })} required>
                <option value="">--Relationship Status--</option>
                <option value="single">Single</option>
                <option value="In a relationship">In a relationship</option>
                <option value="married">Married</option>
                <option value="divorced">Divorced</option>
                <option value="separated">Separated</option>
                <option value="widowed">Widowed</option>
              </select>
                <input type="text" className="Country" placeholder="Country" onChange={(e) => setUserBio({ ...userBio, country: e.target.value })} required/>
                <input type="text" className="State" placeholder="State" onChange={(e) => setUserBio({ ...userBio, state: e.target.value })} required/>
                <input type="text" className="City" placeholder="City" onChange={(e) => setUserBio({ ...userBio,city: e.target.value  })} required/>
                <label for="files" className="profile-title">Profile Picture</label>
                <input id="files" type="file" accept="image/*" required onChange={handleFileChange}>
                </input>
                <button>Submit</button>
              </div>
            </form>
          </div>
      </Modal>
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
              profilePic = {bio && bio.key ? bio.key : null}  
              />
              :
              null
          }

					</div>
          {   
            posts.map((post) => (
						<div className="card">
              <div className="user-card">
                  { bio &&
                bio.key ?
                  <img
									src={`https://friends-pictures.s3.us-east-2.amazonaws.com/${bio.key}`}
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
