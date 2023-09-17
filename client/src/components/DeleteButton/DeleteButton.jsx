import "./DeleteButton.css"
import {deleteUserPost} from "../../services/posts.js"

export default function DeleteButton(props) {

  const handleClick = async () => {
    try {
      const response = await deleteUserPost(props.userId, props.postId)
      props.setTrigger((prev)=>!prev)
      return response
    } catch (error) {
      console.log(error)
      return error
    }
  }

  return (
    <div>
      <button className="delete-post-btn" onClick={handleClick}>X</button>
    </div>
  )
}
