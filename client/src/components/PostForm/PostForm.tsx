import "./PostForm.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCreatePostMutation } from "../../app/userApi";
import { s3, s3Url } from "../../config";
import { TailSpin } from "react-loader-spinner";
import { heicTo } from 'heic-to';
import randomstring from "randomstring";
import Modal from "react-modal";
Modal.setAppElement("#root");

interface PostFormProps {
    userId: string;
    profilePic: string;
    firstName: string;
    lastName: string;
}

export default function PostForm({ userId, profilePic, firstName, lastName }: PostFormProps) {
    const [triggerCreatePost] = useCreatePostMutation()
    const [openModal, setOpenModal] = useState<boolean>(false);
    const [postMsg, setPostMsg] = useState<string>("");
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [s3file, setS3file] = useState<File | "">("");
    const [value, setValue] = useState<boolean>(true);
    const [disabledStyle, setDisabledStyle] = useState<React.CSSProperties>({});
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        if (selectedImage) {
            setImageUrl(URL.createObjectURL(selectedImage));
        }
    }, [selectedImage]);


    const hadleClick = () => {
        setOpenModal(!openModal)
        if (postMsg === '' && selectedImage === null) {
            setDisabledStyle({
                opacity: '.1'
            })
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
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

    const handleCloseModal = () => {
        setOpenModal(!openModal);
        setPostMsg("");
        setSelectedImage(null);
        setImageUrl(null);
        setS3file('');
    }

    const handleInputFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        setDisabledStyle({});
        setValue(false);

        const file = e.target.files && e.target.files[0];
        if (!file) return;

        const isHeic = file.name.toLowerCase().endsWith('.heic') || file.type === 'image/heic';

        if (isHeic) {
            try {
                const resp = await heicTo({
                    blob: file,
                    type: 'image/jpeg',
                    quality: 0.8
                });
                if (resp) {
                    const convertedFile = new File(
                        [resp],
                        file.name.replace(/\.heic$/i, '.jpg'),
                        { type: 'image/jpeg' }
                    );

                    setSelectedImage(convertedFile);
                    setS3file(convertedFile);
                }
            } catch (error) {
            }
        } else {
            setSelectedImage(file);
            setS3file(file);
        }
    };


    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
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
                    user_id: userId,
                    s3_img: `${randomStr}/${dateTime}/${userId}`,
                };
                const params = {
                    Bucket: 'friends-pictures',
                    Key: `${randomStr}/${dateTime}/${userId}`,
                    Body: s3file
                };
                await s3.upload(params).promise()
                const resp = await triggerCreatePost(postObject);
                if (resp) {
                    setPostMsg("");
                    setOpenModal(!openModal);
                }
            }
            if (s3file && postMsg === '') {
                const params = {
                    Bucket: 'friends-pictures',
                    Key: `${randomStr}/${dateTime}/${userId}`,
                    Body: s3file
                };
                await s3.upload(params).promise()

                const postObject = {
                    date: dateTime,
                    first_name: firstName,
                    last_name: lastName,
                    user_id: userId,
                    s3_img: `${randomStr}/${dateTime}/${userId}`,
                    post_msg: ''
                };
                const resp = await triggerCreatePost(postObject);
                if (resp) {
                    setPostMsg("");
                    setOpenModal(!openModal);
                }
            }
            if (!s3file && postMsg) {
                const postObject = {
                    post_msg: postMsg,
                    date: dateTime,
                    first_name: firstName,
                    last_name: lastName,
                    user_id: userId
                };
                const resp = await triggerCreatePost(postObject);
                if (resp) {
                    setPostMsg("");
                    setOpenModal(!openModal);
                }
            }
            setSelectedImage(null)
            setImageUrl(null)
            setS3file('')
        } catch (error) {
        } finally {
            setLoading(false)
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
                        <p className="exit-create-modal" onClick={() => handleCloseModal()}>X</p>

                        <div className="post-div">
                            <span className="post-title">Create Post</span>
                            <hr style={{ width: "95%" }} />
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
                                accept=".jpg, .jpeg, .png, .webp, .heic, image/jpeg, image/png, image/webp, image/heic"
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