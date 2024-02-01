import "./PostForm.css";
import { createPost } from "../../services/posts";
import { useState, useEffect } from "react";
import Modal from "react-modal";
import AWS from 'aws-sdk'
import randomstring from "randomstring";
Modal.setAppElement("#root");

export default function PostForm({ userId, setTrigger }) {

  const [openModal, setOpenModal] = useState(false);
	const [postMsg, setPostMsg] = useState("");
	const [selectedImage, setSelectedImage] = useState(null);
	const [imageUrl, setImageUrl] = useState(null);
  const [s3file, setS3file] = useState("")
  const [value, setValue] = useState(true);
  const [disabledStyle, setDisabledStyle] = useState({})
  
  useEffect(() => {
  if (selectedImage) {
    setImageUrl(URL.createObjectURL(selectedImage));
  }
  }, [selectedImage]);

	let today = new Date();
	let date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
	let time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
  let dateTime = date + "-" + time;
  
  const hadleClick = () => {
    setOpenModal(!openModal)
    if (postMsg === '' && selectedImage === null) {
      setDisabledStyle({
      opacity : '.1'
    })
    } 
  }

  const s3 = new AWS.S3({
    accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID,
    secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY,
    region: process.env.REACT_APP_REGION
  });
 
	const handleChange = (e) => {
    setPostMsg(e.target.value);
    setDisabledStyle({})
    setValue(false)
	};

  const handleInputFile = (e) => {
    setDisabledStyle({})
    setValue(false)
    setSelectedImage(e.target.files[0]);
    const file = e.target.files[0];
    setS3file(file)
	};

	const handleSubmit = async (e) => {
    e.preventDefault();
    setValue(true)
    let randomStr = randomstring.generate(20);
    if (s3file && postMsg) {
      const postObject = {
        post_msg:postMsg,
        userId: userId,
        pictureId: randomStr,
        date: dateTime,
        s3Img: `${randomStr}/${dateTime}/${userId}`
      };
      const params = {
        Bucket: 'friends-pictures',
        Key: `${randomStr}/${dateTime}/${userId}`,
        Body: s3file
      };
      await s3.upload(params, function(error, data) {
        if (error) {
          throw error
        }
      }).promise()
      await createPost(postObject);
      setPostMsg("");
      setOpenModal(!openModal);
      setTrigger((prev) => !prev);
    }
    if (s3file && postMsg === '') {
      const params = {
        Bucket: 'friends-pictures',
        Key: `${randomStr}/${dateTime}/${userId}`,
        Body: s3file
      };
      await s3.upload(params, function(error, data) {
        if (error) {
          throw error
        }
      }).promise()
      setOpenModal(!openModal);
      setTrigger((prev) => !prev);
    }
    if (!s3file && postMsg) {
      const postObject = {
        post_msg:postMsg,
        userId: userId,
        date: dateTime
      };
      await createPost(postObject);
      setPostMsg("");
      setOpenModal(!openModal);
      setTrigger((prev) => !prev);
    }
    setSelectedImage(null)
    setImageUrl(null)
    setS3file('')
	};

	return (
    <div>
      <div>
      <div className="input-post-container">
        <img src="data:image/jpeg;base64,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"
          alt="avatar"/>
        <textarea
          className="input-textarea"
          placeholder="Share..."
          onClick={hadleClick} />
      </div>
      <hr width="65%" />
      </div>
      <Modal isOpen={openModal} className="modal-container">
        <form action="post" enctype="multipart/form-data" onSubmit={handleSubmit}>
          <div className="post-form-container">
            <div className="post-div">
              <span className="post-title">Create Post</span>
              <hr width="95%" />
              <textarea
                className="post-textarea"
                value={postMsg}
                name="post_msg"
                onChange={handleChange}
                autoFocus />
            </div>
            <div className="img-container">
              {imageUrl && selectedImage && (
                <img
                  className="preview-image"
                  src={imageUrl}
                  alt={selectedImage.name} />
              )}
            </div>
            <div className="btn-container">
              <label for="file-input">
                <i class="gg-image"></i>
              </label>
              <input
                type="file"
                id="file-input"
                accept="image/*"
                name="myFile"
                onChange={handleInputFile} />
              <button className="post-btn" style={disabledStyle} disabled={value}>Post</button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
	);
}
