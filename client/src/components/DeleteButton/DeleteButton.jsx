import "./DeleteButton.css"
import {deletePost} from "../../services/posts.js"

export default function DeleteButton({postId, setTrigger}) {

  const handleClick = async () => {
    try {
      const resp = await deletePost(postId)
      setTrigger((prev)=>!prev)
      return resp
    } catch (error) {
      return error
    }
  }

  return (
    <div>
      <button className="delete-post-btn" onClick={handleClick}>X</button>
    </div>
  )
}
