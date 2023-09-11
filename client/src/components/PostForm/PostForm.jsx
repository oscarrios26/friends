import "./PostForm.css"
import { createPost } from "../../services/posts"
import { useState } from "react"
import Modal from 'react-modal';

export default function PostForm(props) {
  const [post_msg, setPost_Msg] = useState('');
  const [openModal, setOpenModal] = useState(false)
  Modal.setAppElement('#root');

  let today = new Date();
  let date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
  let time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
  let dateTime = date+' '+time;
  console.log(dateTime)
  const handleChange = (e) => {
   setPost_Msg(e.target.value)
  }

  const handleSubmit = async(e) => {
    e.preventDefault();
    const postObject = {
      post_msg,
      userId: props.usr,
      date: dateTime
    }
    await createPost(props.usr, postObject);
    setPost_Msg('');
    setOpenModal(!openModal)
    props.setTrigger((prev) => !prev);
  }

  return (
    <div>
      
        <div className="input-post-div">
        <textarea
          className="input-post"
          placeholder="Share..."
          onClick={() => setOpenModal(!openModal)}
        />
        </div>



       
      <Modal isOpen={openModal} className="parent-container">
         <div >
          <div className="edit-form-container">
            <span className="edit-post-span">Create Post</span>
            <hr width="95%" />
            
              <textarea
              className="edit-textarea"
              value={post_msg}
              name="post_msg"
              onChange={handleChange}
              autoFocus
              rows={3}
              cols={30}  
              
            />
            <button className="save-edit" onClick={handleSubmit}>Save</button>
           
            

          </div>
          </div>
       </Modal>
       
    </div>
  )
}
