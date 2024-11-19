import "./Comments.css"
import { useState, useEffect } from "react";
import { getComments, createComment } from "../../services/posts";
import { getUser } from "../../services/users"
import { Link } from "react-router-dom";
import moment from "moment";
import Modal from "react-modal";
Modal.setAppElement("#root");

export default function Comments({ modal, modalPost, userData, setTrigger, setModal}) {
  const s3Url = process.env.REACT_APP_WS_PREFIX

  const [commentText, setCommentText] = useState('')
  const [btn, setBtn] = useState(false)
  const [allComments, setAllCommetns] = useState([])
  const [reload, setReload] = useState(false)
 
  useEffect(() => {
    if (modalPost.postId) {
      const fetchComments = async () => {
        try {
        const comments = await getComments(modalPost.postId)
        const commentArray = []
        for (let i = 0; i < comments.length; i++) {
          const profilePic = await getUser(comments[i].userId)
          comments[i].profilePic = profilePic.bio.key
          commentArray.push(comments[i])
        }
        setAllCommetns([...commentArray])
        } catch (error) {
          throw error
        }
      }
      fetchComments()
    }
  }, [modalPost, reload])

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
      const today = new Date();
      const date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
      const time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
    const dateTime = date + "-" + time;
    if (commentText !== '') {
      try {
        const comment = {
          userId: userData._id,
          postId: modalPost.postId,
          first_name: modalPost.first_name,
          last_name: modalPost.last_name,
          comment: commentText,
          date: dateTime
        }
        setCommentText('')
        await createComment(comment)
        setReload((prev)=>!prev)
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
                    <img src={`${s3Url}/${modalPost.profilePic}`} alt="avatar" className="userPicModal"/>
                    <h3>{modalPost.first_name} {modalPost.last_name}</h3>
                    <p className="comment-moment">{moment(modalPost.date, "YYYY-MM-DD-HH:mm:ss").fromNow()}</p>
                  </div>
                  <div className="postValue">
                    <p>{modalPost.post_msg}</p>
                  </div>
                  <div className="comment-text">
                    <textarea
                    className="comment-textarea"
                    placeholder="Comment"
                    value={commentText}
                    onChange={handleChange} />
                    <button disabled={btn} className="comment-btn">Submit</button>
                  </div>
                  
                  <div className="all-comments-div">
                    <hr width="95%" />
                    {allComments  &&
                      allComments.map((e) => (
                        <>
                          <div className="post-comments">
                            <img className="user-pic" src={`${s3Url}/${e.profilePic}`} alt="avatar" />
                            <Link to={`/profile/${e.id}`} className="username">
                            <p>{e.first_name} {e.last_name}</p>
                            </Link>
                          <p className="moment">{moment(e.date, "YYYY-MM-DD-HH:mm:ss").fromNow()}</p>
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
