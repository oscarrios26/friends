import "./Comments.css"
import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetCommentsQuery, useCreateCommentMutation, type Comment } from "../../app/userApi"
import { s3Url } from "../../config";
import { TailSpin } from "react-loader-spinner";
import { type ModalPost } from "../../screens/Home/Home";
import moment from "moment";
import Modal from "react-modal";
Modal.setAppElement("#root");

interface CommentsProps {
    modal: boolean;
    modalPost: ModalPost
    setModal: React.Dispatch<React.SetStateAction<boolean>>;
    userId: string;
}

export default function Comments({ modal, modalPost, setModal, userId }: CommentsProps) {
    const { data: comments = [], isLoading } = useGetCommentsQuery(modalPost.post_id, { skip: !modalPost.post_id });
    const [triggerCreateComment] = useCreateCommentMutation()

    const [commentText, setCommentText] = useState<string>('')
    const [btn, setBtn] = useState<boolean>(false)
    const [loading, setLoading] = useState<boolean>(false);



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
        if (commentText.trim() === '') {
            setBtn(true);
            return;
        }
        const today = new Date();
        const date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
        const time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
        const dateTime = date + "-" + time;
        try {
            setLoading(true)
            setBtn(false)
            const comment = {
                user_id: userId,
                post_id: modalPost.post_id,
                first_name: modalPost.first_name,
                last_name: modalPost.last_name,
                comment: commentText,
                date: dateTime
            }
            setCommentText('')
            await triggerCreateComment(comment)
        } catch (error: unknown) {
            setLoading(false)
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
                                {comments &&
                                    comments.map((comment: Comment) => (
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
