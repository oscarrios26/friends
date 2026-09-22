import './Photos.css'
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPhotos } from "../../services/posts";
import { errorLog } from "../../services/apiConfig";
import type { User } from '../../App';
import Layout from '../../components/Layout/Layout';
import Modal from "react-modal";
Modal.setAppElement("#root");

interface PhotosProps {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  setRerender: React.Dispatch<React.SetStateAction<boolean>>;
}
interface Post {
  s3_img: string;
}

export default function Photos({ user, setUser, setRerender }: PhotosProps) {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState<boolean>(true);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [modalPic, setModalPic] = useState<string>('');

  const routerParams = useParams<{ userId: string }>();
  const s3Url = process.env.REACT_APP_WS_PREFIX
  const currentUserId = user?._id || '';

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const postResp = await getPhotos(routerParams.userId || '');
        if (postResp) {
          setPosts(postResp.reverse())
        }
      } catch (error: unknown) {
        await errorLog({ error_message: `An error occurred on Photos fetchPosts: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: currentUserId });
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, [routerParams.userId, currentUserId])

  const handleClick = (pic: string) => {
    setOpenModal(true);
    setModalPic(pic);
  }

  return (
    <Layout user={user} setUser={setUser} setRerender={setRerender} >
      <div className='friends-container'>
        <Link to={`/profile/${routerParams.userId}`} className='link'>
          <svg xmlns="http://w3.org" width="30" height="30" fill="currentColor" className="bi bi-arrow-left-circle" viewBox="0 0 16 16">
            <path d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-4.5-.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z" />
          </svg>
        </Link>
        <div className='all-friends-div'>
          {
            loading ? (
              <div className="photos-loading-placeholder" style={{ color: 'transparent' }}></div>
            ) : posts.length ? (
              posts.map((post) => (
                post.s3_img &&
                <img key={post.s3_img} src={`${s3Url}/${post.s3_img}`} alt='avatar' className="user-pictures" onClick={() => handleClick(post.s3_img)} />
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
