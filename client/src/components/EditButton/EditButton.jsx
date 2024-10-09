import "./EditButton.css";
import { useState } from "react";
import { editPost } from "../../services/posts";
import Modal from "react-modal";
	Modal.setAppElement("#root");
export default function EditButton({ postId, post, setTrigger }) {
	const [openModal, setOpenModal] = useState(false);
  const [newPost, setNewPost] = useState({
		post_msg: post,
	});

	const handleChange = (e) => {
		setNewPost({
			[e.target.name]: e.target.value,
		});
	};

	const handleClick = async () => {
    setOpenModal(!openModal);
    try {
    const updatedPost = await editPost(postId, newPost);
		setNewPost(updatedPost);
		setTrigger((prev) => !prev);
    } catch (error) {
      throw error
    }

	};

	return (
		<div>
			<button className="edit-button" onClick={() => setOpenModal(!openModal)}>
				<i class="fa fa-edit"></i>
			</button>
      <Modal isOpen={openModal} className="modal-container">
        <div className="edit-form-container">
          <div className="edit-modal-div">
            <button className="close-edit-modal" onClick={()=>setOpenModal(!openModal)}>X</button>
          </div>
						<span className="edit-post-title">Edit Post</span>
						<hr width="95%" />
						<textarea
							className="edit-textarea"
							autoFocus
							value={newPost.post_msg}
							name="post_msg"
							onChange={handleChange}
						/>
						<button className="edit-btn" onClick={handleClick}>
							Save
						</button>
					</div>
			</Modal>
		</div>
	);
}
