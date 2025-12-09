import "./Comments.css"
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getComments, createComment } from "../../services/posts";
import { getUser } from "../../services/users"
import moment from "moment";
import { TailSpin } from "react-loader-spinner";
import Modal from "react-modal";
Modal.setAppElement("#root");

export default function Comments({ modal, modalPost, setTrigger, setModal, userId, trigger }) {
  const s3Url = process.env.REACT_APP_WS_PREFIX

  const [commentText, setCommentText] = useState('')
  const [btn, setBtn] = useState(false)
  const [allComments, setAllCommetns] = useState([])
  const [render, setRerender] = useState(trigger)
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (modalPost.userId) {
      const fetchPosts = async () => {
        try {
          const comments = await getComments(modalPost.postId)
          const commentsArray = []
          for (let i = 0; i < comments.length; i++) {
            const profilePic = await getUser(comments[i].userId)
            if (profilePic.bio) {
              comments[i].profilePic = profilePic.bio.key
              commentsArray.push(comments[i])
            }
            else {
              commentsArray.push(comments[i])
            }
          }
          setAllCommetns([...commentsArray])
        }
        catch (error) {
          console.error("An error occurred:", error.message);
        }
      }
      fetchPosts();
    }
  }, [trigger, modalPost.userId, modalPost.postId])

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
    setLoading(true)
    setTrigger((prev) => !prev)
    setBtn(false)
    const today = new Date();
    const date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
    const time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
    const dateTime = date + "-" + time;
    if (commentText !== '') {
      try {
        const comment = {
          userId: userId,
          postId: modalPost.postId,
          first_name: modalPost.first_name,
          last_name: modalPost.last_name,
          comment: commentText,
          date: dateTime
        }
        setCommentText('')
        await createComment(comment)
        setTrigger((prev) => !prev)
        setRerender(!render)
        setLoading(false)
      } catch (error) {
        console.error("An error occurred:", error.message);
      }
    } else {
      setBtn(true)
    }
  }

  return (
    <div>
      <Modal isOpen={modal} className="modal-comment">
        <form action="POST" onSubmit={handleSubmit}>
          <div className="comments-modal-div">
            <div className="exit"><p onClick={(prev) => setModal(!prev)}>X</p></div>
            <div className="comments-div">
              <div className="postInfo">
                {
                  modalPost.profilePic ? <img src={`${s3Url}/${modalPost.profilePic}`} alt="avatar" className="userPicModal" />
                    : <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt="avatar" className="profile-pic" />
                }

                <h3>{modalPost.first_name} {modalPost.last_name}</h3>
                <p className="comment-moment">{moment(modalPost.date, "YYYY-MM-DD-HH:mm:ss").fromNow()}</p>
              </div>
              <div className="postValue">
                <p>{modalPost.post_msg}</p>
              </div>
              <div className="comment-div">
                <textarea
                  className="comment-textarea"
                  placeholder="Comment"
                  value={commentText}
                  onChange={handleChange} />
                <button disabled={btn} className="comment-btn">{loading ? <TailSpin
                  height="20px"
                  width="46px"
                  color="red"
                  ariaLabel="tail-spin-loading"
                  radius="0"
                  strokeWidth="4"
                  visible={true} />
                  : "Submit"}</button>
              </div>

              <div className="all-comments-div">
                <hr width="95%" />
                {allComments &&
                  allComments.map((comment) => (
                    <div key={comment._id}>
                      <div className="post-comments" >
                        {comment.profilePic ?
                          <img className="user-pic" src={`${s3Url}/${comment.profilePic}`} alt="avatar" />
                          :
                          <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt="avatar" className="profile-pic-comments" />
                        }

                        <Link to={`/profile/${comment.userId}`} className="username">
                          <p>{comment.first_name} {comment.last_name}</p>
                        </Link>
                        <p className="moment">{moment(comment.date, "YYYY-MM-DD-HH:mm:ss").fromNow()}</p>
                      </div>
                      <p>{comment.comment}</p>
                    </div>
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
