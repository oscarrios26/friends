import "./EditForm.css"

export default function EditForm({style}) {



  return (
    <div>
      <div className="parent-container" style={{visibility:  `${style.visibility}`}}>
    <div className="edit-form-container">
    
        <textarea />
        <button>Edit</button>
    
    </div> 
   </div>
    </div>
    
  )
}
