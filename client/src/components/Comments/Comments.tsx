import styles from './Comments.module.css';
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
            <Modal isOpen={modal} onRequestClose={() => setModal((prev) => !prev)} className={styles["modal-comment"]}>
                <form action="POST" onSubmit={handleSubmit}>
                    <div className={styles["comments-modal-div"]}>
                        <div className={styles.exit}><p onClick={() => setModal((prev) => !prev)}>X</p></div>
                        <div className={styles["comments-div"]}>
                            <div className={styles.postInfo}>
                                {
                                    modalPost.user?.bio.key ? <img src={`${s3Url}/${modalPost.user?.bio.key}`} alt="avatar" className={styles.userPicModal} />
                                        : <img src={`${import.meta.env.VITE_PROFILE_IMAGE}`} alt="avatar" className={styles["profile-pic"]} />
                                }
                                <h3>{modalPost.user?.first_name} {modalPost.user?.last_name}</h3>
                                <p className={styles["comment-moment"]}>{moment(modalPost.createdAt).fromNow()}</p>
                            </div>
                            <div className={styles.postValue}>
                                <p>{modalPost.post_msg}</p>
                            </div>
                            <div className={styles["comment-div"]}>
                                <textarea
                                    className={styles["comment-textarea"]}
                                    placeholder="Comment"
                                    aria-label="Create Comment"
                                    value={commentText}
                                    onChange={handleChange} />
                                <button className={styles["comment-btn"]}>{isSubmitting ? <TailSpin
                                    height="20px"
                                    width="46px"
                                    color="red"
                                    ariaLabel="tail-spin-loading"
                                    radius="0"
                                    strokeWidth="4"
                                    visible={true} />
                                    : "Submit"}</button>
                            </div>
                            <div className={styles["all-comments-div"]}>
                                {isLoading ? (
                                    <div className={styles["loading-spinner-comments"]}>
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
                                ) : !comments.length ? (
                                    <p className={styles["no-comments"]}>No comments yet.</p>
                                ) : (
                                    comments.map((comment: Comment) => (
                                        <div key={comment._id}>
                                            <div className={styles["post-comments"]}>
                                                {comment.user.bio && comment.user.bio.key ? (
                                                    <img
                                                        className={styles["user-pic"]}
                                                        src={`${s3Url}/${comment.user.bio.key}`}
                                                        alt="avatar"
                                                    />
                                                ) : (
                                                    <img
                                                        src={`${import.meta.env.VITE_PROFILE_IMAGE}`}
                                                        alt="avatar"
                                                        className={styles["profile-pic-comments"]}
                                                    />
                                                )}
                                                <Link to={`/profile/${comment.user._id}`} className={styles.username}>
                                                    <p>
                                                        {comment.user.first_name} {comment.user.last_name}
                                                    </p>
                                                </Link>
                                                <p className={styles.moment}>{moment(comment.createdAt).fromNow()}</p>
                                            </div>
                                            <p>{comment.comment_msg}</p>
                                        </div>
                                    ))
                                )}

                            </div>
                        </div>
                    </div>
                </form>
            </Modal>
        </div>
    )

}
