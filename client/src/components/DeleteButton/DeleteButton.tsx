import "./DeleteButton.css"
import { deletePost } from "../../services/posts"
import { errorLog } from "../../services/apiConfig";
import AWS from 'aws-sdk'
import type { User } from "../../App";

interface DeleteButtonProps {
  postId: string;
  setTrigger: React.Dispatch<React.SetStateAction<boolean>>;
  s3Img: string | undefined;
  user: User | null;
}

export default function DeleteButton({ postId, setTrigger, s3Img, user }: DeleteButtonProps) {
  const s3 = new AWS.S3({
    accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY || '',
    region: process.env.REACT_APP_REGION || ''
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
    } catch (error: unknown) {
      if (user && user._id) {
        await errorLog({ error_message: `An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: user._id });
      }
    }
  }

  return (
    <div>
      <button className="delete-post-btn" onClick={handleClick}>X</button>
    </div>
  )
}
