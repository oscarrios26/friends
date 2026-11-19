import './Photos.css'
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { useGetPhotosQuery } from "../../app/userApi";
import { s3Url } from "../../config";
import Layout from '../../components/Layout/Layout';
import Modal from "react-modal";
Modal.setAppElement("#root");

export default function Photos() {
    const routerParams = useParams<{ userId: string }>();
    const { data: photos = [], isLoading } = useGetPhotosQuery(routerParams.userId || '', { skip: !routerParams.userId });
    console.log("photos", photos)

    const [openModal, setOpenModal] = useState<boolean>(false);
    const [modalPic, setModalPic] = useState<string>('');


    const handleClick = (pic: string) => {
        setOpenModal(true);
        setModalPic(pic);
    }

    return (
        <Layout>
            <div className='friends-container'>
                <Link to={`/profile/${routerParams.userId}`} className='link'>
                    <svg xmlns="http://w3.org" width="30" height="30" fill="currentColor" className="bi bi-arrow-left-circle" viewBox="0 0 16 16">
                        <path d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-4.5-.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z" />
                    </svg>
                </Link>
                <div className='all-friends-div'>
                    {
                        isLoading ? (
                            <div className="photos-loading-placeholder" style={{ color: 'transparent' }}></div>
                        ) : photos.length ? (
                            photos.map((post) => (
                                post.s3_img &&
                                <img key={post.s3_img} src={`${s3Url}/${post.s3_img}`} alt='avatar' className="user-pictures" onClick={() => handleClick(post.s3_img || '')} />
                            ))
                        ) : (
                            <h1 className='p-friends'>No photos</h1>
                        )
                    }
                </div>
            </div>

            <Modal
                isOpen={openModal}
                onRequestClose={() => setOpenModal(false)}
                className="modal-container-pictures"
            >
                <div className="photos-modal-div">
                    <p className="close-pic-btn" onClick={() => setOpenModal(false)}>X</p>
                    <div className="picture-modal-div">
                        {modalPic && <img src={`${s3Url}/${modalPic}`} className="pictures-modal" alt="avatar" />}
                    </div>
                </div>
            </Modal>
        </Layout>
    )
}
