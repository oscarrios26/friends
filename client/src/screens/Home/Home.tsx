import "./Home.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { s3Url } from "../../config";
import { useVerifyUserQuery, useGetFriendsPostsQuery } from "../../app/userApi";
import type { Post } from "../../app//userApi";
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

const initialValues: Post = {
  _id: "",
  post_msg: "",
  user: {
    _id: "",
    first_name: "",
    last_name: "",
    bio: {
      gender: "",
      relationship_status: "",
      country: "",
      state: "",
      city: "",
      key: "",
    },
  },
  s3_img: "",
  likes: [],
  comments: [],
  createdAt: "",
  updatedAt: "",
};

export default function Home() {
  const { data: user, isLoading: isUserLoading } = useVerifyUserQuery();
  const { data: posts = [], isLoading } = useGetFriendsPostsQuery(user?._id || "", { skip: !user?._id });
  const [modal, setModal] = useState<boolean>(false);
  const [modalPost, setModalPost] = useState<Post>(initialValues)

  const handleComments = async (post: Post) => {
    try {
      setModal(!modal)
      setModalPost({
        ...post
      })

    } catch (error: unknown) {
      // Sentry.captureException(error);
    }
  }



  if (isUserLoading || !user) {
    return (
      <Layout>
        <div className="home-flex-container">
          <main className="home-card-container">
            <div className="loader-home">Loading ...</div>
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
              user={user}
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
                  post.user &&
                  <div className="card-home" key={post._id}>
                    <div className="user-card">
                      <div>
                        {
                          post.user.bio && post.user.bio.key ?
                            <img
                              src={`${s3Url}/${post.user.bio.key}`}
                              alt="avatar"
                              className="profile-pic" />
                            :
                            <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt="avatar" className="profile-pic" />
                        }
                      </div>
                      <div className="flex-username">
                        <Link to={`/profile/${post.user._id}`} className="username"><p >{post.user.first_name} {post.user.last_name}</p></Link>
                        <p className="timestamp">
                          {moment.utc(post.createdAt, "YYYY-MM-DD-HH:mm:ss").fromNow()}
                        </p>

                      </div>
                      {
                        user._id === post.user._id &&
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
                            <span className="comments-link" onClick={() => handleComments(post)}>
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

