import "./EditButton.css";
import { useState } from "react";
import { useEditPostMutation } from "../../app/userApi";
import { TailSpin } from "react-loader-spinner";
import Modal from "react-modal";
Modal.setAppElement("#root");

interface EditButtonProps {
    postId: string;
    post: string;
}
interface NewPost {
    post_msg: string;
}

export default function EditButton({ postId, post }: EditButtonProps) {
    const [triggerEditPost, { isLoading }] = useEditPostMutation()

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
        setOpenModal(!openModal);
        try {
            const resp = await triggerEditPost({ id: postId, newPost: newPost }).unwrap();
            if (resp) {
                setNewPost(resp);
            }
        } catch (error: unknown) {
        } finally {
        }
    };

    return (
        <div>
            <button className="edit-button" onClick={() => setOpenModal(!openModal)}>
                <i className="fa fa-edit"></i>
            </button>
            <Modal isOpen={openModal} className="modal-container">
                <div className="edit-form-container">
                    <p className="exit-edit-modal" onClick={() => setOpenModal(!openModal)}>X</p>
                    <div className="post-div">
                        <span className="edit-post-title">Edit Post</span>
                        <hr style={{ width: "95%" }} />
                        <textarea
                            className="edit-textarea"
                            value={newPost.post_msg}
                            name="post_msg"
                            onChange={handleChange}
                        />
                        <button className="edit-btn" onClick={handleClick}>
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
