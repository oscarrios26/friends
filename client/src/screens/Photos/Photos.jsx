import './Photos.css'
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPhotos } from "../../services/posts";
import Layout from '../../components/Layout/Layout';
import Modal from "react-modal";

export default function Photos({user}) {
  const [posts, setPosts] = useState([])
  const [openModal, setOpenModal] = useState(false);
  const [modalPic, setModalPic] = useState('');
  const [render, setRerender] = useState(false);

  const routerParams = useParams();
  const s3Url = process.env.REACT_APP_WS_PREFIX
  
  useEffect(() => {
    const fetchPosts = async () => {
        try {
        const postResp = await getPhotos(routerParams.userId);  
        console.log(postResp)
        setPosts(postResp.reverse())
        setRerender(true)
        } catch (error) {
          console.error("An error occurred:", error.message);
        }
    } 
      fetchPosts();
      
  }, [routerParams.userId])

  const handleClick = async (pic) => {
    setOpenModal(!openModal)
    setModalPic(pic)
    }


  return (
    <Layout user={user}>
      <div className='friends-container'>
        <Link to={`/profile/${routerParams.userId}`} className='link'>
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-arrow-left-circle" viewBox="0 0 16 16">
          <path fill-rule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-4.5-.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z" />
          </svg>
        </Link>

      <div className='all-friends-div'>
        {
        render ?
        
        posts[0]&& posts[0].s3Img &&
        posts[0].s3Img ?
          posts.map((post) => (
            post.s3Img &&
            <img src={`${s3Url}/${post.s3Img}`} alt='avatar' className="user-pictures" onClick={() => handleClick(post.s3Img, post.post_msg, post.date, post._id)} />
          ))
          :
          <h1 className='p-friends'>No photos</h1>
          :
          null}
          </div>
      </div>
      <Modal isOpen={openModal} className="modal-container-pictures">
        <div className="photos-modal-div">
          <x className="close-pic-btn" onClick={(prev) => setOpenModal(!prev)}>X</x>
  
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="white" class="photos-return" viewBox="0 0 16 16" onClick={()=>setOpenModal(!openModal)}>
          <path fill-rule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-4.5-.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z"/>
          </svg>
          <div className="picture-modal-div">
            <img src={`${s3Url}/${modalPic}`} className="pictures-modal" alt="avatar" />
          </div>
        </div>
      </Modal>
    </Layout>
  )
}
