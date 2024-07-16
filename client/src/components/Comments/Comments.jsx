import "./Comments.css"
import { useState } from "react";
import { getPost, editPost } from "../../services/posts";
import { Link } from "react-router-dom";
import moment from "moment";
import Modal from "react-modal";
Modal.setAppElement("#root");

export default function Comments({ modal, comments, modalPost, userData, setTrigger, setModal, setComments, user }) {
  const s3Url = process.env.REACT_APP_WS_PREFIX

  const [commentText, setCommentText] = useState('')
  const [btn, setBtn] = useState(false)

  const handleChange = (e) => {
    setCommentText(e.target.value)
    if (e.target.value === '') {
      setBtn(true)
    } else {
      setBtn(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTrigger((prev)=>!prev)
    setBtn(false)
      let today = new Date();
      let date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
      let time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
    let dateTime = date + "-" + time;
    if (commentText !== '') {
      try {
        const postResp = await getPost(modalPost.postId)
        const updatePost = {
          ...postResp,
          comments: [
            ...postResp.comments,
            {
              comment: commentText,
              profilePic: userData.bio.key,
              first_name: user.first_name,
              last_name: user.last_name,
              date: dateTime,
              id: user.id
            }
          ]
        }
        await editPost(modalPost.postId, updatePost)
        setCommentText('')
        const postResponse = await getPost(modalPost.postId)
        setComments(postResponse.comments)
      } catch (error) {
        throw error
      }
    } else {
      setBtn(true)
    }
  }

  return (
    <div>
      <Modal isOpen={modal} className="modal-container">
        <form action="POST" onSubmit={handleSubmit}>
          <div className="comments-modal-div">
            <div className="exit"><p onClick={(prev)=> setModal(!prev)}>X</p></div>
                <div className="comments-div">
                  <div className="postInfo">
                    <img src={`${s3Url}/${modalPost.profilePic}`} alt="" className="userPicModal"/>
                    <h3>{modalPost.first_name} {modalPost.last_name}</h3>
                    <p className="comment-moment">{moment(modalPost.date).fromNow()}</p>
                  </div>
                  <div className="postValue">
                    <p>{modalPost.post_msg}</p>
                  </div>
                  <div className="comment-text">
                    <textarea
                    className="comment-textarea"
                    placeholder="Comment"
                    autoFocus
                    value={commentText}
                    onChange={handleChange} />
                    <button disabled={btn} className="comment-btn">Submit</button>
                  </div>
                  
                  <div className="all-comments-div">
                    <hr width="95%" />
                    {comments  &&
                      comments.map((e) => (
                        <>
                          <div className="post-comments">
                            <img className="user-pic" src={`${s3Url}/${e.profilePic}`} alt="profile-pic" />
                            <Link to={`/profile/${e.id}`} className="username">
                            <p>{e.first_name} {e.last_name}</p>
                            </Link>
                          <p className="moment">{moment(e.date).fromNow()}</p>
                        </div>
                          <p>{e.comment}</p>
                        </>
                      ))
                    }
                  </div>
                </div>
              </div>
            </form>
          </Modal>
    </div>
  )
}
