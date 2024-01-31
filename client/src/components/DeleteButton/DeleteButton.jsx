import "./DeleteButton.css"
import {deletePost} from "../../services/posts.js"
import AWS from 'aws-sdk'

export default function DeleteButton({postId, postKey, setTrigger}) {
  const s3 = new AWS.S3({
  accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID,
  secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY,
  region: process.env.REACT_APP_REGION
  });
  const handleClick = async () => {
    console.log(postKey)
    if (postKey) {
      let params = {
      Bucket: "friends-pictures", 
      Key: `${postKey}`
  };
   s3.deleteObject(params, function(err, data) {
    if (err) console.log(err, err.stack); 
      else console.log(data);    
      setTrigger((prev)=>!prev)
   })
    }
    if (postId) {
      await deletePost(postId)
     setTrigger((prev)=>!prev)
    }
      
  }

  return (
    <div>
      <button className="delete-post-btn" onClick={handleClick}>X</button>
    </div>
  )
}
