import "./Comments.css"
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getComments, createComment } from "../../services/posts";
import { errorLog } from "../../services/apiConfig";
import { TailSpin } from "react-loader-spinner";
import { type ModalPost } from "../../screens/Home/Home";
import moment from "moment";
import Modal from "react-modal";
Modal.setAppElement("#root");

interface CommentsProps {
  modal: boolean;
  modalPost: ModalPost
  setTrigger: React.Dispatch<React.SetStateAction<boolean>>;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  userId: string;
  trigger: boolean;
}

export default function Comments({ modal, modalPost, setTrigger, setModal, userId, trigger }: CommentsProps) {
  const s3Url = process.env.REACT_APP_WS_PREFIX

  const [commentText, setCommentText] = useState<string>('')
  const [btn, setBtn] = useState<boolean>(false)
  const [allComments, setAllCommetns] = useState<ModalPost[]>([])
  const [render, setRerender] = useState<boolean>(trigger)
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (modalPost.user_id) {
      const fetchPosts = async () => {
        try {
          const resp = await getComments(modalPost.post_id)
          if (resp) {
            setAllCommetns([...resp])
          }
        }
        catch (error: unknown) {
          await errorLog({ error_message: `An error occurred on Comments fetchPosts: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: userId });
        }
      }
      fetchPosts();
    }
  }, [trigger, modalPost.user_id, modalPost.post_id, userId])

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCommentText(e.target.value)
    if (e.target.value === '') {
      setBtn(true)
    } else {
      setBtn(false)
    }
  }

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    // setTrigger((prev) => !prev)
    // setBtn(false)
    console.log('ddldf')
    const today = new Date();
    const date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
    const time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
    const dateTime = date + "-" + time;
    if (commentText !== '') {
      try {
        const comment = {
          user_id: userId,
          post_id: modalPost.post_id,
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
      } catch (error: unknown) {
        await errorLog({ error_message: `An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: userId });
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
                  modalPost.profile_pic ? <img src={`${s3Url}/${modalPost.profile_pic}`} alt="avatar" className="userPicModal" />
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
                <hr style={{ width: '95%' }} />
                {allComments &&
                  allComments.map((comment) => (
                    <div key={comment.post_id}>
                      <div className="post-comments" >
                        {comment.bio && comment.bio.key ?
                          <img className="user-pic" src={`${s3Url}/${comment.bio.key}`} alt="avatar" />
                          :
                          <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt="avatar" className="profile-pic-comments" />
                        }

                        <Link to={`/profile/${comment.user_id}`} className="username">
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
