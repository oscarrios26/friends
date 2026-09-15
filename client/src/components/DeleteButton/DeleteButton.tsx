import "./DeleteButton.css"
import { deletePost } from "../../services/posts";
import { errorLog } from "../../services/apiConfig";
import AWS from 'aws-sdk'

interface DeleteButtonProps {
  postId: string;
  setTrigger: React.Dispatch<React.SetStateAction<boolean>>;
  s3Img: string | undefined;
  userId: string;
}
const s3 = new AWS.S3({
  accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID || '',
  secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY || '',
  region: process.env.REACT_APP_REGION || ''
});

export default function DeleteButton({ postId, setTrigger, s3Img, userId }: DeleteButtonProps) {
  const handleClick = async () => {
    try {
      setTrigger((prev) => !prev)
      if (s3Img) {
        const resp = await deletePost(postId)
        if (resp) {
          const params = {
            Bucket: "friends-pictures",
            Key: `${s3Img}`
          };
          await s3.deleteObject(params).promise()
        }
        setTrigger((prev) => !prev)
      }
      else {
        const resp = await deletePost(postId)
        if (resp) {
          setTrigger((prev) => !prev)
        }
      }
    } catch (error: unknown) {
      await errorLog({ error_message: `An error occurred DeleteButton handleClick: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: userId });
    }
  }

  return (
    <div>
      <button className="delete-post-btn" onClick={handleClick}>X</button>
    </div>
  )
}