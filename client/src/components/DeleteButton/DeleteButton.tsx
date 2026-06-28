import "./DeleteButton.css"
import { deletePost } from "../../services/posts.js"
import { errorLog } from "../../services/apiConfig.js";
import AWS from 'aws-sdk'

export default function DeleteButton({ postId, setTrigger, s3Img, user }) {
  const s3 = new AWS.S3({
    accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID,
    secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY,
    region: process.env.REACT_APP_REGION
  });
  const handleClick = async () => {
    try {
      if (s3Img) {
        await deletePost(postId)
        const params = {
          Bucket: "friends-pictures",
          Key: `${s3Img}`
        };
        s3.deleteObject(params, function (err, data) {
          setTrigger((prev) => !prev)
        })
      }
      else {
        await deletePost(postId)
        setTrigger((prev) => !prev)
      }
    } catch (error) {
      await errorLog({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
    }
  }

  return (
    <div>
      <button className="delete-post-btn" onClick={handleClick}>X</button>
    </div>
  )
}
