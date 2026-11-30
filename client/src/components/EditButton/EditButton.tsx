import styles from './EditButton.module.css';
import { useState, useId } from "react";
import { useEditPostMutation } from "../../app/userApi";
import { TailSpin } from "react-loader-spinner";
import Modal from "react-modal";
import * as Sentry from "@sentry/react";
Modal.setAppElement("#root");

interface EditButtonProps {
    postId: string | undefined;
    post: string;
}
interface NewPost {
    post_msg: string;
}

export default function EditButton({ postId, post }: EditButtonProps) {
    const [triggerEditPost, { isLoading }] = useEditPostMutation()
    const textareaId = useId();

    const [openModal, setOpenModal] = useState<boolean>(false);
    const [newPost, setNewPost] = useState<NewPost>({ post_msg: post });

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const name = e.target.name as keyof NewPost;
        const value = e.target.value;
        setNewPost({
            [name]: value,
        });
    };

    const handleClick = async () => {
        if (!postId) return;
        setOpenModal((prev) => !prev);
        try {
            const resp = await triggerEditPost({ id: postId, newPost: newPost }).unwrap();
            if (resp) {
                setNewPost(resp);
            }
        } catch (error: unknown) {
            Sentry.captureException(error);
        }
    };

    return (
        <div>
            <button className={styles["edit-button"]} onClick={() => setOpenModal((prev) => !prev)}>
                <i className="fa fa-edit"></i>
            </button>
            <Modal isOpen={openModal} onRequestClose={() => setOpenModal((prev) => !prev)} className={styles["modal-container"]}>
                <div className={styles["edit-form-container"]}>
                    <p className={styles["exit-edit-modal"]} onClick={() => setOpenModal((prev) => !prev)}>X</p>
                    <div className={styles["post-div"]}>
                        <label htmlFor={textareaId} className={styles["edit-post-title"]}>
                            Edit Post
                        </label>
                        <hr style={{ width: "95%" }} />
                        <textarea
                            id={textareaId}
                            className={styles["edit-textarea"]}
                            autoFocus={true}
                            onFocus={(e) => {
                                const length = e.currentTarget.value.length;
                                e.currentTarget.setSelectionRange(length, length);
                            }}
                            value={newPost.post_msg}
                            name="post_msg"
                            onChange={handleChange}
                        />
                        <button className={styles["edit-btn"]} onClick={handleClick}>
                            {isLoading ? <TailSpin
                                height="20px"
                                width="46px"
                                color="red"
                                ariaLabel="tail-spin-loading"
                                radius="0"
                                strokeWidth="4"
                                visible={true} />
                                : "Save"}
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );

}
