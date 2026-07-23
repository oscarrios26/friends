import "./Home.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { editLikes } from "../../services/posts";
import { getUser, getFriendsPosts } from "../../services/users";
import { errorLog } from "../../services/apiConfig";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Comments from "../../components/Comments/Comments";
import Suggestions from "../../components/Suggestions/Suggestions"
import Layout from "../../components/Layout/Layout";
import moment from "moment";
import Modal from "react-modal";
import type { User } from "../../App";
Modal.setAppElement("#root");

interface HomeProps {
  user: User | null;
  rerender: boolean;
}
export interface ModalPost {
  comment?: string;
  first_name: string;
  last_name: string;
  post_msg: string;
  date: string;
  bio?: User["bio"];
  comments?: Comment[];
  userId: string;
  profilePic: string;
  postId: string;
}
export interface Comment {
  userId: string;
  postId: string;
  first_name: string;
  last_name: string;
  comment: string;
  date: string;
  bio?: {
    key: string;
  };
}
export interface Post {
  _id: string;
  userId: string;
  first_name: string;
  last_name: string;
  post_msg: string;
  date: string;
  s3Img?: string;
  bio?: {
    key: string;
  };
  likes: string[];
  comments: Comment[];
}



export default function Home({ user, rerender }: HomeProps) {
  const [userPicture, setUserPicture] = useState<string>('')
  const [posts, setPosts] = useState<Post[]>([]);
  const [trigger, setTrigger] = useState<boolean>(false);
  const [modal, setModal] = useState<boolean>(false);
  const [modalPost, setModalPost] = useState<ModalPost>({
    first_name: '',
    last_name: '',
    post_msg: '',
    date: '',
    userId: '',
    profilePic: '',
    postId: ''
  });
  const [loading, setLoading] = useState<boolean>(true);

  const s3Url = process.env.REACT_APP_WS_PREFIX

  useEffect(() => {
    if (user && user._id) {
      const fetchPosts = async () => {
        try {
          const userPicture = user.bio
          setUserPicture(userPicture && userPicture.key ? userPicture.key : '')
          const friendsPosts = await getFriendsPosts(user._id);

          setPosts(friendsPosts)
          setLoading(false)
        }
        catch (error: unknown) {
          await errorLog({
            error_message: `An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`,
            user_id: user._id
          });
        }
      }
      fetchPosts();
    }
  }, [user, trigger, rerender]);



  const handleComments = async (first_name: string, last_name: string, msg: string, date: string, userId: string, postId: string) => {
    try {
      setModal(!modal)
      const postUser = await getUser(userId)

      setModalPost({
        first_name: first_name,
        last_name: last_name,
        post_msg: msg,
        date: date,
        userId: userId,
        profilePic: postUser.bio && postUser.bio.key ? postUser.bio.key : '',
        postId: postId
      })
    } catch (error: unknown) {
      const userId = user ? user._id : '';
      await errorLog({
        error_message: `An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`,
        user_id: userId
      });
    }
  }

  const handleLikes = async (post: Post) => {
    try {
      if (user) {
        if (!post.likes.includes(user._id)) {
          const likes = [...post.likes, user._id]
          await editLikes(post._id, likes)
          setTrigger(!trigger)
        }
      }
    } catch (error: unknown) {
      const userId = user ? user._id : '';
      await errorLog({
        error_message: `An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`,
        user_id: userId
      });
    }
  }

  if (!user) {
    return (
      <Layout user={null}>
        <div className="home-flex-container">
          <main className="home-card-container">
            <div className="loader">Loading user profile information...</div>
          </main>
        </div>
      </Layout>
    );
  }

  return (
    <Layout user={user}>
      <div className="home-flex-container">
        <aside className="friend-suggestions-div">
          <span className="suggestion-span">
            <div className="suggestion-div">
              <Suggestions user={user} />
            </div>
          </span>
        </aside>
        <main className="home-card-container">
          <div className="home-postform">
            <PostForm
              userId={user._id}
              firstName={user.first_name}
              lastName={user.last_name}
              setTrigger={setTrigger}
              profilePic={userPicture}
            />
          </div>

          {
            user.following && !user.following.length && !posts
              ?
              <p className="user-followers"> No followers to show. Please add.</p>
              :
              loading ?
                <div className="loader"></div>
                :
                posts.map((post) => (
                  <div className="card-home" key={post._id}>
                    <div className="user-card">
                      <div>
                        {
                          post.bio && post.bio.key ?
                            <img
                              src={`${s3Url}/${post.bio.key}`}
                              alt="avatar"
                              className="profile-pic" />
                            :
                            <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt="avatar" className="profile-pic" />
                        }
                      </div>
                      <div className="flex-username">
                        <Link to={`/profile/${post.userId}`} className="username"><p >{post.first_name} {post.last_name}</p></Link>
                        <p className="timestamp">{moment(post.date, "YYYY-MM-DD-HH:mm:ss").fromNow()}</p>
                      </div>
                      {
                        user._id === post.userId
                          ?
                          <>
                            <DeleteButton
                              postId={post._id}
                              setTrigger={setTrigger}
                              s3Img={post.s3Img ? post.s3Img : ''}
                              user={user} />
                            <EditButton
                              postId={post._id}
                              post={post.post_msg}
                              setTrigger={setTrigger}
                              user={user} />
                          </>
                          :
                          null
                      }
                    </div>
                    <hr style={{ width: '95%' }} />
                    <div className="msg-div">
                      <div className="post-msg-div">
                        {post.post_msg}
                      </div>
                      {post.s3Img &&
                        <div className="picture-div">
                          <img src={`${s3Url}/${post.s3Img}`} alt="post" className="image-post" />
                        </div>
                      }
                    </div>
                    {
                      <>
                        <div className="comments-div-no-pic" style={{ marginTop: '80px' }}>
                          <hr style={{ width: '95%' }} />
                          <div className="comments-sub-div">
                            <span className="comments-link" onClick={() => handleComments(post.first_name, post.last_name, post.post_msg ? post.post_msg : '', post.date, post.userId, post._id)}>
                              Commets
                            </span>
                            <button className="like-div" onClick={() => handleLikes(post)} >
                              <i className="fa fa-thumbs-up"></i>
                              {post.likes.length}
                            </button>
                          </div>
                        </div>
                      </>}
                  </div>
                ))}
          <Comments modal={modal} modalPost={modalPost} setTrigger={setTrigger} setModal={setModal} userId={user._id} trigger={trigger} />
        </main>
        <aside className="rigth-aside"></aside>
      </div>
    </Layout>
  );
}

