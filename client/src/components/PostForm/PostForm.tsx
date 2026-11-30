import styles from './PostForm.module.css';
import { Link } from "react-router-dom";
import { useState, useEffect, useId } from "react";
import { useCreatePostMutation } from "../../app/userApi";
import { s3, s3Url } from "../../config";
import { TailSpin } from "react-loader-spinner";
import { heicTo } from 'heic-to';
import randomstring from "randomstring";
import Modal from "react-modal";
import * as Sentry from "@sentry/react";

Modal.setAppElement("#root");

interface PostFormProps {
    user: {
        _id: string;
        first_name: string;
        last_name: string;
        bio: {
            key?: string;
        };
    }
}

export default function PostForm({ user: { _id, bio: { key } } }: PostFormProps) {

    const [triggerCreatePost, { isLoading }] = useCreatePostMutation()
    const postTextareaId = useId();

    const [openModal, setOpenModal] = useState<boolean>(false);
    const [postMsg, setPostMsg] = useState<string>("");
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [s3file, setS3file] = useState<File | "">("");
    const [isConverting, setIsConverting] = useState(false);


    useEffect(() => {
        if (selectedImage) {
            setImageUrl(URL.createObjectURL(selectedImage));
        }
    }, [selectedImage]);


    const hadleClick = () => {
        setOpenModal((prev) => !prev);
    }

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setPostMsg(e.target.value);
    };

    const handleCloseModal = () => {
        setOpenModal(!openModal);
        setPostMsg("");
        setSelectedImage(null);
        setImageUrl(null);
        setS3file('');
    }

    const handleInputFile = async (e: React.ChangeEvent<HTMLInputElement>) => {


        const file = e.target.files && e.target.files[0];
        if (!file) return;

        const isHeic = file.name.toLowerCase().endsWith('.heic') || file.type === 'image/heic';

        if (isHeic) {
            setIsConverting(true);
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
                Sentry.captureException(error);
            } finally {
                setIsConverting(false);
            }
        } else {
            setSelectedImage(file);
            setS3file(file);
        }
    };


    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (postMsg === '' && s3file === '') return;
        const randomStr = randomstring.generate(20);
        try {
            if (s3file && postMsg) {
                const postObject = {
                    post_msg: postMsg,
                    user: _id,
                    s3_img: `${randomStr}/${_id}`,
                };
                const params = {
                    Bucket: 'friends-pictures',
                    Key: `${randomStr}/${_id}`,
                    Body: s3file
                };
                await s3.upload(params).promise()
                const resp = await triggerCreatePost(postObject);
                if (resp) {
                    setPostMsg("");
                    setOpenModal((prev) => !prev);
                }
            }
            if (s3file && postMsg === '') {
                const params = {
                    Bucket: 'friends-pictures',
                    Key: `${randomStr}/${_id}`,
                    Body: s3file
                };
                await s3.upload(params).promise()

                const postObject = {
                    user: _id,
                    s3_img: `${randomStr}/${_id}`,
                    post_msg: ''
                };
                const resp = await triggerCreatePost(postObject);
                if (resp) {
                    setPostMsg("");
                    setOpenModal((prev) => !prev);
                }
            }
            if (!s3file && postMsg) {
                const postObject = {
                    post_msg: postMsg,
                    user: _id,
                };
                const resp = await triggerCreatePost(postObject);
                if (resp) {
                    setPostMsg("");
                    setOpenModal((prev) => !prev);
                }
            }
            setSelectedImage(null)
            setImageUrl(null)
            setS3file('')
        } catch (error) {
            Sentry.captureException(error);
        }
    };

    return (
        <div>
            <div className={styles["input-post-container"]}>
                {
                    key ?
                        <Link to={`/profile/${_id}`} className={styles["profile-link"]} style={{ textDecoration: 'none' }}>
                            <img src={`${s3Url}/${key}`} alt="avatar" className={styles["profile-picture"]} />
                        </Link>
                        :
                        <Link to={`/profile/${_id}`} className={styles["profile-link"]} style={{ textDecoration: 'none' }}>
                            <img src={`${import.meta.env.VITE_PROFILE_IMAGE}`} alt="avatar" className={styles["profile-picture"]} />
                        </Link>
                }
                <button
                    className={styles["share-button"]}
                    onClick={hadleClick} >Share...</button>
            </div>

            <Modal isOpen={openModal} onRequestClose={() => setOpenModal((prev) => !prev)} className={styles["modal-container"]} autoFocus={false}>
                <form action="post" encType="multipart/form-data" onSubmit={handleSubmit}>
                    <div className={styles["post-form-container"]}>
                        <p className={styles["exit-create-modal"]} onClick={() => handleCloseModal()}>X</p>

                        <div className={styles["post-div"]}>
                            <label htmlFor={postTextareaId} className={styles["post-title"]}>
                                Create Post
                            </label>
                            <hr style={{ width: "95%" }} />
                            <textarea
                                id={postTextareaId}
                                className={styles["post-textarea"]}
                                value={postMsg}
                                name="post_msg"
                                autoFocus={true}
                                onChange={handleChange}
                            />
                        </div>
                        <div className={styles["img-container"]}>
                            {imageUrl && selectedImage && (
                                <img
                                    className={styles["preview-image"]}
                                    src={imageUrl}
                                    alt={selectedImage.name} />
                            )}
                        </div>
                        <div className={styles["btn-container"]}>
                            <label htmlFor='file-input' className={styles["file-label"]}>
                                <i className="gg-image"></i>
                            </label>
                            <input
                                type="file"
                                id='file-input'
                                className={styles["file-input"]}
                                aria-label="image"
                                accept=".jpg, .jpeg, .png, .webp, .heic, image/jpeg, image/png, image/webp, image/heic"
                                name="myFile"
                                onChange={handleInputFile}
                            />

                            <button
                                className={styles["post-btn"]}
                                disabled={isLoading || isConverting}
                            >
                                {isLoading || isConverting ? (
                                    <TailSpin
                                        height="20px"
                                        width="80px"
                                        color="red"
                                        ariaLabel="tail-spin-loading"
                                        radius="0"
                                        strokeWidth="4"
                                        visible={true}
                                    />
                                ) : (
                                    "Post"
                                )}
                            </button>


                        </div>
                    </div>
                </form>
            </Modal>
        </div>
    );

}