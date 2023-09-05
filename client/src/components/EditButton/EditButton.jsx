import "./EditButton.css"
import { useState } from "react";
import Modal from 'react-modal';
import {putPost} from "../../services/posts";
export default function EditButton({ postId, post, userId, setTrigger }) {
    Modal.setAppElement('#root');
 
  const [openModal, setOpenModal] = useState(false)
  const [editPost, setEditPost] = useState({
    post_msg: post
  })

  const handleChange = (e) => {
    setEditPost({
      ...editPost,
      [e.target.name]: e.target.value
    })
    
  }

  const handleClick = async() => {
    setOpenModal(!openModal);
    const updatedPost = await putPost(userId, postId, editPost)
    setEditPost(updatedPost)
    setTrigger((prev)=>!prev)
  }
  
  return (
    <div>

      <button className="edit-button" onClick={() => setOpenModal(!openModal)}><i class="fa fa-edit"></i></button>
      
       
      <Modal isOpen={openModal} className="parent-container">
         <div >
          <div className="edit-form-container">
            <span className="edit-post-span">Edit Post</span>
            <hr width="95%"/>
            <textarea
              className="edit-textarea"
              autoFocus
              value={editPost.post_msg}
              rows={3}
              cols={30}  
              name="post_msg"
              onChange={handleChange}
            />
            <button className="save-edit" onClick={handleClick}>Save</button>

          </div>
          </div>
       </Modal>
         
         
        
        

    </div>
      
     
    
  )
}


