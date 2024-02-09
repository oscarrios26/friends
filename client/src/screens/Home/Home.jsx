import "./Home.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllPosts } from "../../services/posts";
import { getUsers } from "../../services/users";
import { getBios } from "../../services/bio";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Layout from "../../components/Layout/Layout";
import moment from "moment";

export default function Home({ user }) {
  const [posts, setPosts] = useState([]);
  const [userList, setUserList] = useState([]);
  const [userPicture, setUserPicture] = useState('');
  const [trigger, setTrigger] = useState(false);

  useEffect(() => {
    if (user.id) {
      const fetchPosts = async () => {
        const allUsers = await getUsers()
        const resp = await getAllPosts(); 
        const allBios = await getBios()

        for (let i = 0; i < allUsers.length; i++){
          for (let k = 0; k < allBios.length; k++){
            if (allUsers[i]._id === allBios[k].userId) {
              allUsers[i].profilePic = allBios[k].profilePic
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
 
      resp.sort((a,b)=>{
        return new Date(b.date) - new Date(a.date);
      });
        
        for (let i = 0; i < resp.length; i++){
          for (let k = 0; k < allBios.length; k++){
            if (resp[i].userId === allBios[k].userId) {
              resp[i].profilePic = allBios[k].profilePic
            }
          }
        }

        for (let i = 0; i < resp.length; i++){
          for (let k = 0; k < allBios.length; k++){
            if (!resp[i].hasOwnProperty('post_msg')) {
              resp.splice(i, 1)
            } 
          }
        }
        setPosts(resp)
        
    }
     fetchPosts();
    }
   
  },[user.id, trigger]);

  return (
    <Layout user={user}>
      <div className="home-flex-container">
        <aside className="friend-suggestion-div">
              {user && (
              <Link to={`/profile/${user.id}`}>{user && user.first_name}</Link>
            )}
          <span className="suggestion-span">
            { 
              userList.map(user => (
                user.profilePic ?
                  <Link to={`/profile/${user._id}`}>
                    <div>
                      <img src={user.profilePic} alt={user.first_name} className="users-pics" />
                      {user.first_name}
                    </div>
                  </Link>
                  :
                  <Link to={`/profile/${user._id}`}>
                    <div>
                      <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt={user.first_name} className="users-pics" />
                      {user.first_name}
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
            posts.map((post) => (
            <div className="card">
              <div className="user-card">
                  {
                    post.profilePic ? 
                    <img
                    src={ post.profilePic}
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

