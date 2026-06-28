import "./EditButton.css";
import { useState } from "react";
import { editPost } from "../../services/posts";
import { errorLog } from "../../services/apiConfig";
import { TailSpin } from "react-loader-spinner";
import Modal from "react-modal";
Modal.setAppElement("#root");

export default function EditButton({ postId, post, setTrigger, user }) {
  const [openModal, setOpenModal] = useState(false);
  const [newPost, setNewPost] = useState({ post_msg: post });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setNewPost({
      [e.target.name]: e.target.value,
    });
  };

  const handleClick = async () => {
    setOpenModal(!openModal);
    try {
      setLoading(true)
      const updatedPost = await editPost(postId, newPost);
      setNewPost(updatedPost);
      setTrigger((prev) => !prev);
      setLoading(false)
    } catch (error) {
      await errorLog({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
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
            <hr width="95%" />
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
