import './Photos.css'
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getComments, createComment, getPhotos } from "../../services/posts";
import { getUser} from "../../services/users";
import Layout from '../../components/Layout/Layout';
import Modal from "react-modal";
import moment from "moment";

export default function Photos({user}) {
  const [posts, setPosts] = useState([])
  const [openModal, setOpenModal] = useState(false);
  const [commentsModal, setCommentsModal] = useState(false);
  const [modalPic, setModalPic] = useState('');
  const [postId, setPostId] = useState('')
  const [text, setText] = useState('')
  const [postComments, setPostComments] = useState([])
  const [commentText, setCommentText] = useState('')
  const routerParams = useParams();
  const s3Url = process.env.REACT_APP_WS_PREFIX
  
  useEffect(() => {
    const fetchPosts = async () => {
        try {
        const postResp = await getPhotos(routerParams.userId);  
        setPosts(postResp.reverse())
        } catch (error) {
          throw error
        }
    } 
      fetchPosts();
      
  }, [routerParams.userId])

  
    const handleClick = async (pic, msg, date, postId) => {
    setPostId(postId)
    setOpenModal(!openModal)
    setModalPic(pic)
    setText(msg)
    try {
      const comments = await getComments(postId)
        const commentArray = []
        for (let i = 0; i < comments.length; i++) {
          const profilePic = await getUser(comments[i].userId)
          comments[i].profilePic = profilePic.bio.key
          commentArray.push(comments[i])
        }
        setPostComments([...commentArray])
    } catch (error) {
      throw error
    }
    }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
      let today = new Date();
      let date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
      let time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
    let dateTime = date + "-" + time;
      try {
        const comment = {
          userId: user.id,
          postId: postId,
          first_name: user.first_name,
          last_name: user.last_name,
          comment: commentText,
          date: dateTime
        }
        await createComment(comment)
        setCommentText('')
        const comments = await getComments(postId)
        const commentArray = []
        for (let i = 0; i < comments.length; i++) {
          const profilePic = await getUser(comments[i].userId)
          comments[i].profilePic = profilePic.bio.key
          commentArray.push(comments[i])
        }
        setPostComments([...commentArray])
      } catch (error) {
        throw error
      }
  }


  return (
    <Layout>
      <div className='friends-container'>
        <Link to={`/profile/${routerParams.userId}`}>
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-arrow-left-circle" viewBox="0 0 16 16">
            <path fill-rule="evenodd" d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-4.5-.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z" />
          </svg>
        </Link>
        <div className='all-friends-div'>
          {!posts.length ?
            <h1 className='p-friends'>No photos</h1>
            :
            posts.map((post) => (
              post.s3Img &&
              <img src={`${s3Url}/${post.s3Img}`} alt='' className="user-pictures" onClick={() => handleClick(post.s3Img, post.post_msg, post.date, post._id)} />
            ))}
        </div>
      </div>
      <Modal isOpen={openModal} className="modal-container">
        <div className="pic-modal-div">
          <div className="picture-modal-div">
            <button className="close-pic-btn" onClick={(prev) => setOpenModal(!prev)}>X</button>
            <img src={`${s3Url}/${modalPic}`} className="picture-modal" alt="" />
          </div>
          <div className='picture-modal-comment-btn'>
            <p onClick={() => setCommentsModal(!commentsModal)}>Comments</p>
          </div>
        </div>
      </Modal>
      <Modal isOpen={commentsModal} className='comment-modal-container'>
        <div className="comment-modal-div">
          <button className="close-comment-btn" onClick={() => setCommentsModal(!commentsModal)}>X</button>
        </div>
        <p className='p-comments'>Comments</p>
          <div className="picture-comment-div"><p className="picture-comment">{text}</p></div>
          <div className="modal-comments">
            {postComments.map((post) => (
              <>
                <div className="picture-comment-container">
                  <img src={`${s3Url}/${post.profilePic}`} alt={post.first_name} className="picture-comment-user" />
                  <Link to={`/profile/${post.id}`} className="profile-link-pic" onClick={(prev) => setOpenModal(!prev)}><p>{post.first_name} {post.last_name}</p></Link>
                  <p className="moment">{moment(post.date, "YYYY-MM-DD-HH:mm:ss").fromNow()}</p>
                </div><div>
                  <p className="post-comment-pic">{post.comment}</p>
                </div>
              </>
            ))}
        </div>
        
          <form action="POST" onSubmit={handleSubmit}>
            <div className="comment-text-div">
              <input type="text" placeholder="Comment" className="comment-text" value={commentText} onChange={(e) => setCommentText(e.target.value)} />
              <button className='submit-comment' autoFocus='false'>Submit</button>
            </div>
          </form>

      </Modal>
    </Layout>
  )
}
