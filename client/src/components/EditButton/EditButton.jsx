import "./EditButton.css"
import { useState } from "react";
import Modal from 'react-modal';

export default function EditButton({ postIdEdit, post }) {
  
 
  const [openModal, setOpenModal] = useState(false)


  Modal.setAppElement('#root');

  
  return (
    <div>

      <button className="edit-button" onClick={() => setOpenModal(!openModal)}><i class="fa fa-edit" postIdEdit={postIdEdit}></i></button>
      
       
      <Modal isOpen={openModal} className="parent-container">
         <div >
          <div className="edit-form-container">
            <span className="edit-post-span">Edit Post</span>
            <hr width="95%"/>
            <textarea
              className="edit-textarea"
              autoFocus
              value={post}
              rows={3}
              cols={30}  
              
            />
            <button className="save-edit" onClick={()=>setOpenModal(!openModal)}>Save</button>

          </div>
          </div>
       </Modal>
         
         
        
        

    </div>
      
     
    
  )
}


