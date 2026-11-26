import "./Comments.css"
import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetCommentsQuery, useCreateCommentMutation, type Comment } from "../../app/userApi"
import { s3Url } from "../../config";
import { TailSpin } from "react-loader-spinner";
import { type Post } from "../../app/userApi";
import moment from "moment";
import Modal from "react-modal";
import { skipToken } from "@reduxjs/toolkit/query/react";
import * as Sentry from "@sentry/react";
Modal.setAppElement("#root");

interface CommentsProps {
    modal: boolean;
    modalPost: Post | undefined;
    setModal: React.Dispatch<React.SetStateAction<boolean>>;
    userId?: string | undefined;
}


export default function Comments({ modal, modalPost, setModal, userId }: CommentsProps) {

    const { data: comments = [], isLoading } = useGetCommentsQuery(modal && modalPost?._id ? modalPost._id : skipToken);

    const [triggerCreateComment, { isLoading: isSubmitting }] = useCreateCommentMutation()

    const [commentText, setCommentText] = useState<string>('')
    if (!modalPost) return null;


    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setCommentText(e.target.value)
    }

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (commentText.trim() === "" || !modalPost._id || !userId) return;
        try {
            const comment = {
                postId: modalPost._id,
                user: userId,
                comment_msg: commentText,
            }
            setCommentText('')
            await triggerCreateComment(comment)
        } catch (error: unknown) {
            Sentry.captureException(error);
        }
    }


    return (
        <div>
            <Modal isOpen={modal} onRequestClose={() => setModal((prev) => !prev)} className="modal-comment">
                <form action="POST" onSubmit={handleSubmit}>
                    <div className="comments-modal-div">
                        <div className="exit"><p onClick={() => setModal((prev) => !prev)}>X</p></div>
                        <div className="comments-div">
                            <div className="postInfo">
                                {
                                    modalPost.user?.bio.key ? <img src={`${s3Url}/${modalPost.user?.bio.key}`} alt="avatar" className="userPicModal" />
                                        : <img src={`${import.meta.env.VITE_PROFILE_IMAGE}`} alt="avatar" className="profile-pic" />
                                }
                                <h3>{modalPost.user?.first_name} {modalPost.user?.last_name}</h3>
                                <p className="comment-moment">{moment(modalPost.createdAt).fromNow()}</p>
                            </div>
                            <div className="postValue">
                                <p>{modalPost.post_msg}</p>
                            </div>
                            <div className="comment-div">
                                <textarea
                                    className="comment-textarea"
                                    placeholder="Comment"
                                    aria-label="Create Comment"
                                    value={commentText}
                                    onChange={handleChange} />
                                <button className="comment-btn">{isSubmitting ? <TailSpin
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
                                {
                                    isLoading ? <div className="loading-spinner-comments">
                                        <TailSpin
                                            height="40px"
                                            width="40px"
                                            color="red"
                                            ariaLabel="tail-spin-loading"
                                            radius="0"
                                            strokeWidth="4"
                                            visible={true}
                                        />
                                    </div>
                                        :
                                        comments.map((comment: Comment) => (
                                            <div key={comment._id}>
                                                <div className="post-comments" >
                                                    {comment.user.bio && comment.user.bio.key ?
                                                        <img className="user-pic" src={`${s3Url}/${comment.user.bio.key}`} alt="avatar" />
                                                        :
                                                        <img src={`${import.meta.env.VITE_PROFILE_IMAGE}`} alt="avatar" className="profile-pic-comments" />
                                                    }
                                                    <Link to={`/profile/${comment.user._id}`} className="username">
                                                        <p>{comment.user.first_name} {comment.user.last_name}</p>
                                                    </Link>
                                                    <p className="moment">{moment(comment.createdAt).fromNow()}</p>

                                                </div>
                                                <p>{comment.comment_msg}</p>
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
