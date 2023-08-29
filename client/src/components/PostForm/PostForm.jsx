import "./PostForm.css"
import { createPost } from "../../services/posts"
import { useState } from "react"


export default function PostForm(props) {
  const [post_msg, setPost_Msg] = useState('');



  const handleChange = (e) => {
   setPost_Msg(e.target.value)
  }

  const handleSubmit = async(e) => {
    e.preventDefault();
    const postObject = {
      post_msg,
      userId: props.usr
    }
    await createPost(props.usr, postObject);
    setPost_Msg('');
    props.setTrigger((prev) => !prev);
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="input-post-div">
        <textarea
          className="input-post"
          placeholder="Share..."
          value={post_msg}
          name="post_msg"
          onChange={handleChange}
        />
          <button>Post</button>
        </div>

      </form>
       
    </div>
  )
}
