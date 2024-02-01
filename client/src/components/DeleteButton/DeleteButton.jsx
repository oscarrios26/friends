import "./DeleteButton.css"
import {deletePost} from "../../services/posts.js"
import AWS from 'aws-sdk'

export default function DeleteButton({postId, pictureId, setTrigger, image, s3Img}) {
  const s3 = new AWS.S3({
  accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID,
  secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY,
  region: process.env.REACT_APP_REGION
  });
  const handleClick = async () => {
    if (pictureId && s3Img) {
      await deletePost(postId)
      let params = {
      Bucket: "friends-pictures", 
      Key: `${s3Img}`
  };
    s3.deleteObject(params, function(err, data) {
    if (err) console.log(err, err.stack); 
      else console.log(data);    
      setTrigger((prev)=>!prev)
    })
    }
      else if (postId) {
      await deletePost(postId)
      setTrigger((prev)=>!prev)
    }
    else if (image) {
      let params = {
      Bucket: "friends-pictures", 
      Key: `${image}`
  };
   s3.deleteObject(params, function(err, data) {
    if (err) console.log(err, err.stack); 
    else console.log(data)
     setTrigger((prev)=>!prev) 
   })
    }      
  }

  return (
    <div>
      <button className="delete-post-btn" onClick={handleClick}>X</button>
    </div>
  )
}
