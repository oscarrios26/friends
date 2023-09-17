import "./PostForm.css"
import { createPost } from "../../services/posts"
import { useState, useEffect } from "react"
import Modal from 'react-modal';

export default function PostForm(props) {
  const [post_msg, setPost_Msg] = useState('');
  const [openModal, setOpenModal] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  Modal.setAppElement('#root');

  useEffect(() => {
    if (selectedImage) {
      setImageUrl(URL.createObjectURL(selectedImage));
      console.log('hi')
    }
  }, [selectedImage]);

  let today = new Date();
  let date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
  let time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
  let dateTime = date+' '+time;

  const handleChange = (e) => {
   setPost_Msg(e.target.value)
  }

  const handleInputFile = (e) => {
    setSelectedImage(e.target.files[0])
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
          <div className="post-form-container">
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
          {imageUrl && selectedImage && 
<>
              <div>Image Preview:</div>
             
              <img className="preview-image" src={imageUrl} alt={selectedImage.name} />        
            
</>
         
      }

          <div className="btn-container">
              <label for="file-input">
                
                  <i class="gg-image"></i>
              
              </label>
              <input
                type="file"
                id="file-input"
                accept="image/*"
                onChange={handleInputFile}  
              />
            <button className="post-btn" onClick={handleSubmit}>Post</button>
            </div>
  
            </div>
          </div>
       </Modal>
      </div>
  )
}
