import styles from './Photos.module.css';
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { useGetPhotosQuery } from "../../app/userApi";
import { s3Url } from "../../config";
import Layout from '../../components/Layout/Layout';
import Modal from "react-modal";
import { BsArrowLeftCircle } from "react-icons/bs";
import { skipToken } from '@reduxjs/toolkit/query/react';
Modal.setAppElement("#root");

export default function Photos() {
    const routerParams = useParams<{ userId: string }>();
    const { data: photos = [], isLoading } = useGetPhotosQuery(routerParams.userId ?? skipToken);

    const [openModal, setOpenModal] = useState<boolean>(false);
    const [modalPic, setModalPic] = useState<string>('');


    const handleClick = (pic: string) => {
        setOpenModal((prev) => !prev);
        setModalPic(pic);
    }

    return (
        <Layout>
            <div className={styles['friends-container']}>
                <Link to={`/profile/${routerParams.userId}`} className={styles.link}>
                    <button type="button" className={styles['back-btn']} aria-label="Go back">
                        <BsArrowLeftCircle size={30} color="#1d4ed8" />
                    </button>
                </Link>
                <div className={styles['all-friends-div']}>
                    {
                        isLoading ? (
                            <div className="loader"></div>
                        ) : photos.length ? (
                            photos.map((post) => (
                                post.s3_img &&
                                <img key={post.s3_img} src={`${s3Url}/${post.s3_img}`} alt='avatar' className={styles['user-pictures-page']} onClick={() => handleClick(post.s3_img || '')} />
                            ))
                        ) : (
                            <h1 className={styles['p-friends']}>No photos</h1>
                        )
                    }
                </div>
            </div>

            <Modal
                isOpen={openModal}
                onRequestClose={() => setOpenModal((prev) => !prev)}
                className={styles['modal-container-pictures']}>
                <div className={styles['photos-modal-div']}>
                    <p className={styles['close-pic-btn']} onClick={() => setOpenModal((prev) => !prev)}>X</p>
                    <div className={styles['picture-modal-div']}>
                        {modalPic && <img src={`${s3Url}/${modalPic}`} className={styles['pictures-modal']} alt="avatar" />}
                    </div>
                </div>
            </Modal>
        </Layout>
    )

}
