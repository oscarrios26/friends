import './Photos.css'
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
            <div className='friends-container'>
                <Link to={`/profile/${routerParams.userId}`} className='link'>
                    <button type="button" className="back-btn" aria-label="Go back">
                        <BsArrowLeftCircle size={30} color="#1d4ed8" />
                    </button>
                </Link>
                <div className='all-friends-div'>
                    {
                        isLoading ? (
                            <div className="loader"></div>
                        ) : photos.length ? (
                            photos.map((post) => (
                                post.s3_img &&
                                <img key={post.s3_img} src={`${s3Url}/${post.s3_img}`} alt='avatar' className="user-pictures-page" onClick={() => handleClick(post.s3_img || '')} />
                            ))
                        ) : (
                            <h1 className='p-friends'>No photos</h1>
                        )
                    }
                </div>
            </div>

            <Modal
                isOpen={openModal}
                onRequestClose={() => setOpenModal((prev) => !prev)}
                className="modal-container-pictures">
                <div className="photos-modal-div">
                    <p className="close-pic-btn" onClick={() => setOpenModal((prev) => !prev)}>X</p>
                    <div className="picture-modal-div">
                        {modalPic && <img src={`${s3Url}/${modalPic}`} className="pictures-modal" alt="avatar" />}
                    </div>
                </div>
            </Modal>
        </Layout>
    )
}
