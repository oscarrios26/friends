import "./Profile.css";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPosts } from "../../services/posts";
import { getUser, editUser } from "../../services/users";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Layout from "../../components/Layout/Layout";
import Modal from "react-modal";
import moment from "moment";
import AWS from 'aws-sdk'
import EditBio from "../../components/EditBio/EditBio";
Modal.setAppElement("#root");

export default function Profile({ mainUser }) {
  const [userData, setUserData] = useState([])
  const [posts, setPosts] = useState([]);
  const [trigger, setTrigger] = useState(false);
  const [pictures, setPictures] = useState([])
  const [openModal, setOpenModal] = useState(false);
  const [openBioModal, setOpenBioModal] = useState(false);
  const [modalPic, setModalPic] = useState('');
  const [text, setText] = useState('')
  const [userBio, setUserBio] = useState({})

  const routerParams = useParams();
  
  useEffect(() => {
    if (routerParams.userId) {
      const fetchPosts = async () => {
        const hi = await getUser(routerParams.userId)
        setUserData(hi)

        const resp = await getPosts(routerParams.userId);  

        const s3 = new AWS.S3({
        accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID,
        secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY,
        region: process.env.REACT_APP_REGION
      });
      const listParams = {
        Bucket: 'friends-pictures',
      }
        const listedObjects = await s3.listObjectsV2(listParams).promise()
 
      let sidePic = [...listedObjects.Contents]
         
    for (let i = 0; i < sidePic.length; i++){
      for (let y = 0; y < resp.length; y++){
        let copy = sidePic[i].Key.slice(0, 20)
        if (copy === resp[y].pictureId) {
          sidePic[i]['text'] = resp[y].post_msg
        }
      }
        }  
        let myPictures = []
        sidePic.forEach((pic) => {
          if (pic.Key.includes(routerParams.userId)) {
            myPictures.push(pic)
          }
      })
    setPictures(myPictures)
    let userPost = [...resp]
    let picturePrefix = []
    let updateUserPost = []

      listedObjects.Contents.forEach((ele) => {
      let firstIndex = ele.Key.indexOf('/')
      let lastIndex = ele.Key.indexOf('/', 21)
        ele.date = ele.Key.slice(firstIndex + 1, lastIndex)
    })

    userPost.push(...listedObjects.Contents)

    userPost.forEach((post) => {
      if (post.pictureId) {
        picturePrefix.push(post.pictureId)
      }
    })

      userPost.forEach((post) => {
      if (post.Key) {
        let copy = post.Key.slice(0, 20)
        if (picturePrefix.includes(copy) === false) {
        updateUserPost.push(post)
      }
      }
        else if  (!post.Key){
          updateUserPost.push(post)
      }
      })
         updateUserPost.sort((a,b)=>{
          return new Date(b.date) - new Date(a.date);
      });

        let myPosts = []
        for (let i = 0; i < updateUserPost.length; i++){
          if (!updateUserPost[i].Key) {
            myPosts.push(updateUserPost[i])
          }
          if (updateUserPost[i].Key) {
            if (updateUserPost[i].Key.includes(routerParams.userId)) {
              myPosts.push(updateUserPost[i])
            }
          }
        }
        setPosts(myPosts)
     
        
    } 
      fetchPosts();
     
      setUserBio({ ...userData })
      
    }
  }, [routerParams.userId, trigger]);

  const handleClick = (e) => {
    setOpenModal(!openModal)
    setModalPic(e.target.alt)
    setText(e.target.name)
  }

  const handleCloseModal = () => {
    setOpenModal(!openModal)
  }

  const handleFileChange = (e) => {
    let file = e.target.files[0]
    function getBase64(file) {
      let reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = function () {
        setUserBio({ ...userBio, bio: { ...userBio.bio, profilePic: reader.result } })
      };
      reader.onerror = function (error) {
        return error
      };
    }
    getBase64(file)
  }

    const handleSubmit = async(e) => {
      e.preventDefault();
    try {
      const responce = await editUser(userBio.id, userBio)
      setOpenBioModal(!openBioModal)
      setTrigger(!trigger)
      return responce
    } catch (error) {
      throw error
    }
  }

	return (
		<Layout user={mainUser}>
			<div className="profile-flex-container">
				<aside className="profile-pics-aside">
          <span className="pictures-span">
            <div className="about-me">About Me</div>
            <h3>{`${userData.first_name} ${userData.last_name}`}</h3>
            {userData && userData.bio &&
              userData.bio.gender !== '' ?
              <>
                {mainUser.id === routerParams.userId
                ?
                  <EditBio bioData={userData} setTrigger={setTrigger} />
                  :
                  null
                }
                
                <>
                <h3>{userData.bio.gender}</h3>
                <h3>{userData.bio.relationshipStatus}</h3>
                <h3>{userData.bio.country}</h3>
                <h3>{userData.bio.state}</h3>
                <h3>{userData.bio.city}</h3>
              </></> 
              :
                mainUser.id === routerParams.userId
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
                <select id="gender-select" onChange={(e) => setUserBio({...userBio, bio:{...userBio.bio, gender: e.target.value}})} required>
                <option value="">--Gender--</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="non-binary">Non-Binary</option>
                <option value="other">Other</option>
              </select>
                <select id="relationshipStatus-select" onChange={(e) => setUserBio({ ...userBio, bio: { ...userBio.bio, relationshipStatus: e.target.value } })} required>
                <option value="">--Relationship Status--</option>
                <option value="single">Single</option>
                <option value="In a relationship">In a relationship</option>
                <option value="married">Married</option>
                <option value="divorced">Divorced</option>
                <option value="separated">Separated</option>
                <option value="widowed">Widowed</option>
              </select>
                <input type="text" className="Country" placeholder="Country" onChange={(e) => setUserBio({ ...userBio, bio: { ...userBio.bio, country: e.target.value } })} required/>
                <input type="text" className="State" placeholder="State" onChange={(e) => setUserBio({ ...userBio, bio: { ...userBio.bio, state: e.target.value } })} required/>
                <input type="text" className="City" placeholder="City" onChange={(e) => setUserBio({ ...userBio, bio: { ...userBio.bio, city: e.target.value } })} required/>
                <label for="files" className="profile-title">Profile Picture</label>
                <input id="files" type="file" accept="image/*" required onChange={handleFileChange}>
                </input>
                <button>Submit</button>
              </div>
            </form>
          </div>
      </Modal>
        <main className="main-flex-container">
          <div className="post-form-div">
            {mainUser.id === routerParams.userId
              ?
          		<PostForm
							userId={routerParams.userId}
              setTrigger={setTrigger}
              profilePic = { userData.bio && userData.bio.profilePic}  
              />
              :
              null
          }

					</div>
          {   
            posts.map((post) => (
						<div className="card">
              <div className="user-card">
                  { userData && userData.bio && userData.bio.profilePic
                    ? 
                  <img
									src={userData.bio.profilePic}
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
                    mainUser.id === routerParams.userId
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
                {post.pictureId  &&
                  <div className="picture-div">
                  <img src={`https://friends-pictures.s3.us-east-2.amazonaws.com/${post.pictureId}/${post.date}/${post.userId}`} alt="" className="image-post"/>
                  </div>
                }
                {
                  post.Key &&       
                    <div className="picture-div">
                      <img src={`https://friends-pictures.s3.us-east-2.amazonaws.com/${post.Key}`} alt="" className="image-post"/>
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
                    <i class="fa fa-thumbs-up"></i>
                    <span>0</span>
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
                    <i class="fa fa-thumbs-up"></i>
                    <span>0</span>
                  </div>
                  </div>
                </div></>}
						</div>
					))}
        </main>
			<aside className="profile-pics-aside">
					<span className="pictures-span">
                {
              pictures.map((title) => (
                <img src={`https://friends-pictures.s3.us-east-2.amazonaws.com/${title.Key}`} alt={title.Key} name={title.text} className="user-pictures" onClick={handleClick} />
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
        <div className="modal-comments">Comments</div>
          </div>
      </Modal>
		</Layout>
	);
}
