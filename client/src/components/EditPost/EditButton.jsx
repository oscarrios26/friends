import "./EditButton.css"


export default function EditButton({setStyle, style}) {



  const handleClick = () => {
    
    setStyle({
      ...style,
      visibility: "visible",
      filter: "blur(3px)"
   })
    
    
    
  }

  
  return (
    <div>
      <button className="edit-button" onClick={handleClick}><i class="fa fa-edit"></i></button>
    </div>
  )
}


