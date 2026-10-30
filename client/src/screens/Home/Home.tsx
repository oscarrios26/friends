import "./Home.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { s3Url } from "../../config";
import { useVerifyUserQuery, useGetFriendsPostsQuery, useLazyGetUserQuery, type Comment } from "../../app/userApi";
import type { User } from "../../app//userApi";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Comments from "../../components/Comments/Comments";
import Suggestions from "../../components/Suggestions/Suggestions"
import Likes from "../../components/Likes/Likes";
import Layout from "../../components/Layout/Layout";
import moment from "moment";
import Modal from "react-modal";
import * as Sentry from "@sentry/react";


Modal.setAppElement("#root");

export interface ModalPost {
  first_name: string;
  last_name: string;
  post_msg: string;
  date: string;
  bio?: User["bio"];
  user_id: string;
  profile_pic: string;
  post_id: string;
}

const initialValues: ModalPost = {
  first_name: '',
  last_name: '',
  post_msg: '',
  date: '',
  user_id: '',
  profile_pic: '',
  post_id: '',
}

export default function Home() {
  const { data: user } = useVerifyUserQuery();
  const { data: posts = [], isLoading } = useGetFriendsPostsQuery(user?._id || '', { skip: !user?._id, });
  const [triggerGetUser] = useLazyGetUserQuery();

  const userPicture = user?.bio?.key || '';

  const [modal, setModal] = useState<boolean>(false);
  const [modalPost, setModalPost] = useState<ModalPost>(initialValues)

  const handleComments = async (first_name: string, last_name: string, msg: string, date: string, userId: string, postId: string) => {
    try {
      setModal(!modal)
      const postUser = await triggerGetUser(userId).unwrap();
      if (postUser) {
        setModalPost({
          first_name: first_name,
          last_name: last_name,
          post_msg: msg,
          date: date,
          user_id: userId,
          profile_pic: postUser.bio && postUser.bio.key ? postUser.bio.key : '',
          post_id: postId
        })
      }
    } catch (error: unknown) {
      // Sentry.captureException(error);
    }
  }



  if (!user) {
    return (
      <Layout>
        <div className="home-flex-container">
          <main className="home-card-container">
            <div className="loader">Loading ...</div>
          </main>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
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
              profilePic={userPicture}
            />
          </div>
          {
            user.following && !user.following.length && !posts
              ?
              <p className="user-followers"> No followers to show. Please add.</p>
              :
              isLoading ?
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
                        <Link to={`/profile/${post.user_id}`} className="username"><p >{post.first_name} {post.last_name}</p></Link>
                        <p className="timestamp">{moment(post.date, "YYYY-MM-DD-HH:mm:ss").fromNow()}</p>
                      </div>
                      {
                        user._id === post.user_id &&
                        <>
                          <DeleteButton
                            postId={post._id || ""}
                            s3Img={post.s3_img || ""}
                          />
                          <EditButton
                            postId={post._id || ""}
                            post={post.post_msg}
                          />
                        </>
                      }
                    </div>
                    <hr style={{ width: '95%' }} />
                    <div className="msg-div">
                      <div className="post-msg-div">
                        {post.post_msg}
                      </div>
                      {post.s3_img &&
                        <div className="picture-div">
                          <img src={`${s3Url}/${post.s3_img}`} alt="post" className="image-post" />
                        </div>
                      }
                    </div>
                    {
                      <>
                        <div className="comments-div-no-pic" style={{ marginTop: '80px' }}>
                          <hr style={{ width: '95%' }} />
                          <div className="comments-sub-div">
                            <span className="comments-link" onClick={() => handleComments(post.first_name, post.last_name, post.post_msg ? post.post_msg : '', post.date, post.user_id, post._id || '')}>
                              Commets
                            </span>
                            <Likes post={post} user={user} />
                          </div>
                        </div>
                      </>}
                  </div>
                ))}
          <Comments modal={modal} modalPost={modalPost} setModal={setModal} userId={user._id} />
        </main>
        <aside className="rigth-aside"></aside>
      </div>
    </Layout>
  );
}

