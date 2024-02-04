import "./Profile.css";
import { useEffect, useState } from "react";
import { getPosts } from "../../services/posts";
import { createBio } from "../../services/bio";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Layout from "../../components/Layout/Layout";
import Modal from "react-modal";
import moment from "moment";
import jwtDecode from "jwt-decode";
import AWS from 'aws-sdk'
Modal.setAppElement("#root");

export default function Profile({ user }) {
  const [posts, setPosts] = useState([]);
  const [trigger, setTrigger] = useState(false);
  const [pictures, setPictures] = useState([])
  const [openModal, setOpenModal] = useState(false);
  const [openBioModal, setOpenBioModal] = useState(false);
  const [modalPic, setModalPic] = useState('');
  const [text, setText] = useState('')
  const [bio, setBio] = useState({
    fullName: '',
    gender: '',
    relationshipStatus: '',
    country: '',
    state: '',
    city: '',
    profilePic: '',
    userId: jwtDecode(localStorage.getItem("token")).id
  })

  useEffect(() => {
    if (user.id) {
      const fetchPosts = async () => {
        const resp = await getPosts(user.id);  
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
     setPictures(sidePic)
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
        setPosts(updateUserPost)
        

    }
      fetchPosts();
    }
  }, [user.id, trigger]);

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
        setBio({...bio, profilePic: reader.result})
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
      const responce = await createBio(bio)
      setOpenBioModal(!openBioModal)
      return responce
    } catch (error) {
      throw error
    }
  }

	return (
		<Layout user={user}>
			<div className="profile-flex-container">
				<aside className="profile-pics-aside">
          <span className="pictures-span">
            <div className="about-me">About Me</div>
            <button className="bioBtn" onClick={()=>setOpenBioModal(!openBioModal)}>add bio</button>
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
              <input type="text" className="input-bio" placeholder="Full Name" onChange={(e)=> setBio({...bio, fullName: e.target.value})} required/>
              <select id="gender-select" onChange={(e)=> setBio({...bio, gender: e.target.value})} required>
                <option value="">--Gender--</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="non-binary">Non-Binary</option>
                <option value="other">Other</option>
              </select>
              <select id="relationshipStatus-select" onChange={(e)=> setBio({...bio, relationshipStatus: e.target.value})} required>
                <option value="">--Relationship Status--</option>
                <option value="single">Single</option>
                <option value="In a relationship">In a relationship</option>
                <option value="married">Married</option>
                <option value="divorced">Divorced</option>
                <option value="separated">Separated</option>
                <option value="widowed">Widowed</option>
              </select>
                <input type="text" className="Country" placeholder="Country" onChange={(e)=> setBio({...bio, country: e.target.value})} required/>
                <input type="text" className="State" placeholder="State" onChange={(e)=> setBio({...bio, state: e.target.value})} required/>
                <input type="text" className="City" placeholder="City" onChange={(e)=> setBio({...bio, city: e.target.value})} required/>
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
						<PostForm
							userId={user.id}
							setTrigger={setTrigger}
						/>
					</div>
          {   
            posts.map((post) => (
						<div className="card">
              <div className="user-card">
              
                <img
									src="data:image/jpeg;base64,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"
									alt="avatar"
									className="profile-pic"
								/>
                <div className="flex-username">
                    <p className="username">{user.first_name}</p>
									<p className="timestamp">{moment(post.date).fromNow()}</p>
								</div>
                
								<DeleteButton
                  postId={post._id}
                  setTrigger={setTrigger}
                  image={post.Key}  
                  pictureId={post.pictureId}
                  s3Img={post.s3Img}  
								/>
								<EditButton
									postId={post._id}
									post={post.post_msg}
									setTrigger={setTrigger}
								/>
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
