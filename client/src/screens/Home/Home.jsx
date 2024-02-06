import "./Home.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPosts } from "../../services/posts";
import { getBio } from "../../services/bio";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Layout from "../../components/Layout/Layout";
import moment from "moment";
import AWS from 'aws-sdk'

export default function Home({ user }) {
  const [posts, setPosts] = useState([]);
  const [aboutMe, setAboutMe] = useState({});
  const [trigger, setTrigger] = useState(false);

  useEffect(() => {
    if (user.id) {
       const fetchPosts = async () => {
        const s3 = new AWS.S3({
        accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID,
        secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY,
        region: process.env.REACT_APP_REGION
      });
      const listParams = {
        Bucket: 'friends-pictures',
      }
      const listedObjects = await s3.listObjectsV2(listParams).promise()
      const resp = await getPosts(user.id);  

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
         
         const aboutMeResponce = await getBio(user.id);
          setAboutMe(...aboutMeResponce)
    }
     fetchPosts();
    }
   
  },[user.id, trigger, ]);

  return (
    <Layout user={user}>
      <div className="home-flex-container">
        <aside className="friend-suggestion-div">
          <span className="suggestion-span">
            {user && (
              <Link to={`/profile/${user.id}`}>{user && user.first_name}</Link>
            )}
            <br />hsajkfhjksafhkjfhdjkf
            <br />hdjkfhdjkfhdjkfhdjkfhdkjh
            <br />hsajkfhjksafhkjfhdjkf
            <br />hdjkfhdjkfhdjkfhdjkfhdkj
            <br />hsajkfhjksafhkjfhdjkf
            <br />hdjkfhdjkfhdjkfhdjkfhdkjh
            <br />hsajkfhjksafhkjfhdjkf
            <br />hdjkfhdjkfhdjkfhdjkfhdkjh
            <br />hsajkfhjksafhkjfhdjkf
            <br />hdjkfhdjkfhdjkfhdjkfhdkjh
          </span>
        </aside>
        <main className="main-flex-container">
          <div className="post-form-div">
            <PostForm
              userId={user.id}
              setTrigger={setTrigger}
              profilePic={ aboutMe && aboutMe.profilePic}
            />
          </div>
          {   
            posts.map((post) => (
            <div className="card">
              <div className="user-card">
                  {
                    aboutMe ? 
                    <img
                    src={ aboutMe.profilePic}
                    alt="avatar"
                    className="profile-pic"
                      />
                      :
                      <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt="avatar" className="profile-picture"/>
                    }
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
        <aside className="rigth-aside"></aside>
      </div>
    </Layout>
  );
}

