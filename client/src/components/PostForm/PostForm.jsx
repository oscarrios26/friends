import "./PostForm.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { createPost } from "../../services/posts";
import { errorLog } from "../../services/apiConfig";
import { TailSpin } from "react-loader-spinner";
import AWS from 'aws-sdk'
import randomstring from "randomstring";
import Modal from "react-modal";
Modal.setAppElement("#root");

export default function PostForm({ userId, setTrigger, profilePic, firstName, lastName }) {

  const [openModal, setOpenModal] = useState(false);
  const [postMsg, setPostMsg] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [s3file, setS3file] = useState("")
  const [value, setValue] = useState(true);
  const [disabledStyle, setDisabledStyle] = useState({})
  const [loading, setLoading] = useState(false);

  const s3Url = process.env.REACT_APP_WS_PREFIX

  useEffect(() => {
    if (selectedImage) {
      setImageUrl(URL.createObjectURL(selectedImage));
    }
  }, [selectedImage, userId]);


  const hadleClick = () => {
    setOpenModal(!openModal)
    if (postMsg === '' && selectedImage === null) {
      setDisabledStyle({
        opacity: '.1'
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
    if (e.target.value === '') {
      setDisabledStyle({
        opacity: '.1'
      })
      setValue(true)
    } else {
      setDisabledStyle({})
      setValue(false)
    }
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
    setLoading(true)
    setValue(true)
    const today = new Date();
    const date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
    const time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
    const dateTime = date + "-" + time;
    const randomStr = randomstring.generate(20);
    try {
      if (s3file && postMsg) {
        const postObject = {
          post_msg: postMsg,
          date: dateTime,
          first_name: firstName,
          last_name: lastName,
          userId: userId,
          s3Img: `${randomStr}/${dateTime}/${userId}`,
        };
        const params = {
          Bucket: 'friends-pictures',
          Key: `${randomStr}/${dateTime}/${userId}`,
          Body: s3file
        };
        await s3.upload(params, async function (error, data) {
          if (error) {
            await errorLog({ error_message: `An error occurred: ${error.message}`, user_id: userId });
          }
        }).promise()
        await createPost(postObject);
        setPostMsg("");
        setOpenModal(!openModal);
        setTrigger((prev) => !prev);
        setLoading(false)
      }
      if (s3file && postMsg === '') {
        const params = {
          Bucket: 'friends-pictures',
          Key: `${randomStr}/${dateTime}/${userId}`,
          Body: s3file
        };
        await s3.upload(params, async function (error, data) {
          if (error) {
            await errorLog({ error_message: `An error occurred: ${error.message}`, user_id: userId });
          }
        }).promise()

        const postObject = {
          date: dateTime,
          first_name: firstName,
          last_name: lastName,
          userId: userId,
          s3Img: `${randomStr}/${dateTime}/${userId}`
        };
        await createPost(postObject);
        setPostMsg("");
        setOpenModal(!openModal);
        setTrigger((prev) => !prev);
        setLoading(false)
      }
      if (!s3file && postMsg) {
        const postObject = {
          post_msg: postMsg,
          date: dateTime,
          first_name: firstName,
          last_name: lastName,
          userId: userId
        };
        await createPost(postObject);
        setPostMsg("");
        setOpenModal(!openModal);
        setTrigger((prev) => !prev);
        setLoading(false)
      }
      setSelectedImage(null)
      setImageUrl(null)
      setS3file('')
    } catch (error) {
      await errorLog({ error_message: `An error occurred: ${error.message}`, user_id: userId });
    }
  };

  return (
    <div>
      <div className="input-post-container">
        {
          profilePic ?
            <Link to={`/profile/${userId}`} className="profile-link" style={{ textDecoration: 'none' }}>
              <img src={`${s3Url}/${profilePic}`} alt="avatar" className="profile-picture" />
            </Link>
            :
            <Link to={`/profile/${userId}`} className="profile-link" style={{ textDecoration: 'none' }}>
              <img src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" alt="avatar" className="profile-picture" />
            </Link>
        }
        <button
          className="share-button"
          onClick={hadleClick} >Share...</button>
      </div>
      <Modal isOpen={openModal} className="modal-container" autoFocus={false}>
        <form action="post" encType="multipart/form-data" onSubmit={handleSubmit}>
          <div className="post-form-container">
            <p className="exit-create-modal" onClick={() => setOpenModal(!openModal)}>X</p>

            <div className="post-div">
              <span className="post-title">Create Post</span>
              <hr width="95%" />
              <textarea
                className="post-textarea"
                value={postMsg}
                name="post_msg"
                autoFocus={true}
                onChange={handleChange}
              />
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
              <label htmlFor="file-input">
                <i className="gg-image"></i>
              </label>
              <input
                type="file"
                id="file-input"
                accept="image/*"
                name="myFile"
                onChange={handleInputFile} />
              <button className="post-btn" style={disabledStyle} disabled={value}>{loading ? <TailSpin
                height="20px"
                width="46px"
                color="red"
                ariaLabel="tail-spin-loading"
                radius="0"
                strokeWidth="4"
                visible={true} />
                : "Post"}</button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}
