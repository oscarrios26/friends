import styles from './Home.module.css'
import { useState } from "react";
import { Link } from "react-router-dom";
import { s3Url } from "../../config";
import { useVerifyUserQuery, useGetFriendsPostsQuery } from "../../app/userApi";
import type { Post } from "../../app/userApi";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Comments from "../../components/Comments/Comments";
import Suggestions from "../../components/Suggestions/Suggestions"
import Likes from "../../components/Likes/Likes";
import Layout from "../../components/Layout/Layout";
import moment from "moment";
import Modal from "react-modal";
import { skipToken } from "@reduxjs/toolkit/query/react";
Modal.setAppElement("#root");

export const initialValues: Post = {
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
  const { data: posts = [], isLoading } = useGetFriendsPostsQuery(user?._id ?? skipToken);

  const [modal, setModal] = useState<boolean>(false);
  const [modalPost, setModalPost] = useState<Post>(initialValues)

  const handleComments = (post: Post) => {
    setModal((prev) => !prev);
    setModalPost({
      ...post
    })
  }



  if (isUserLoading || !user) {
    return (
      <Layout>
        <div className={styles["home-flex-container"]}>
          <main className={styles["home-card-container"]}>
            <div className={styles["loader-home"]}>Loading ...</div>
          </main>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className={styles["home-flex-container"]}>
        <aside className={styles["friend-suggestions-div"]}>
          <span className={styles["suggestion-span"]}>
            <div className={styles["suggestion-div"]}>
              <Suggestions user={user} />
            </div>
          </span>
        </aside>
        <main className={styles["home-card-container"]}>
          <div className={styles["home-postform"]}>
            <PostForm user={user} />
          </div>
          {
            isLoading ?
              <div className="loader"></div>
              :
              !user.following?.length && !posts.length
                ?
                <p className={styles["user-followers"]}> No followers to show. Please add.</p>
                :
                posts.map((post) => (
                  post.user &&
                  <div className={styles["card-home"]} key={post._id}>
                    <div className={styles["user-card"]}>
                      <div>
                        {
                          post.user.bio && post.user.bio.key ?
                            <img
                              src={`${s3Url}/${post.user.bio.key}`}
                              alt="avatar"
                              className={styles["profile-pic"]} />
                            :
                            <img src={`${import.meta.env.VITE_PROFILE_IMAGE}`} alt="avatar" className={styles["profile-pic"]} />
                        }
                      </div>
                      <div className={styles["flex-username"]}>
                        <Link to={`/profile/${post.user._id}`} className={styles.username}><p >{post.user.first_name} {post.user.last_name}</p></Link>
                        <p className={styles.timestamp}>
                          {moment.utc(post.createdAt, "YYYY-MM-DD-HH:mm:ss").fromNow()}
                        </p>

                      </div>
                      {
                        user._id === post.user._id &&
                        <>
                          <DeleteButton
                            postId={post._id}
                            s3Img={post.s3_img}
                          />
                          <EditButton
                            postId={post._id}
                            post={post.post_msg}
                          />
                        </>
                      }
                    </div>
                    <hr style={{ width: '100%' }} />
                    <div className={styles["msg-div"]}>
                      <div className={styles["post-msg-div"]}>
                        {post.post_msg}
                      </div>
                      {post.s3_img &&
                        <div className={styles["picture-div"]}>
                          <img src={`${s3Url}/${post.s3_img}`} alt="post" className={styles["image-post"]} />
                        </div>
                      }
                    </div>
                    {
                      <>
                        <div className={styles["comments-div-no-pic"]} style={{ marginTop: '80px' }}>
                          <hr style={{ width: '100%' }} />
                          <div className={styles["comments-sub-div"]}>
                            <span className={styles["comments-link"]} onClick={() => handleComments(post)}>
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
        <aside className={styles["rigth-aside"]}></aside>
      </div>
    </Layout>
  );

}

