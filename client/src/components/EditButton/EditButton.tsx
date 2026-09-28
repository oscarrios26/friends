import "./EditButton.css";
import { useState } from "react";
import { editPost } from "../../services/posts";
import { errorLog } from "../../services/apiConfig";
import { TailSpin } from "react-loader-spinner";
import type { User } from "../../App";
import Modal from "react-modal";
Modal.setAppElement("#root");

interface EditButtonProps {
  postId: string;
  post: string;
  setTrigger: React.Dispatch<React.SetStateAction<boolean>>;
  user: User | null;
}
interface NewPost {
  post_msg: string;
}

export default function EditButton({ postId, post, setTrigger, user }: EditButtonProps) {
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [newPost, setNewPost] = useState<NewPost>({ post_msg: post });
  const [loading, setLoading] = useState<boolean>(false);

  const currentUserId = user?._id;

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
      setLoading(true)
      const resp = await editPost(postId, newPost);
      if (resp) {
        setNewPost(resp);
        setTrigger((prev) => !prev);
      }
    } catch (error: unknown) {
      await errorLog({ error_message: `An error occurred EditButton handleClick: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: currentUserId || '' });
    } finally {
      setLoading(false)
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
              {loading ? <TailSpin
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
