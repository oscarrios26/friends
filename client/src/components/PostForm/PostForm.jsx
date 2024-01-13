import "./PostForm.css";
import { createPost } from "../../services/posts";
import { useState, useEffect } from "react";
import Modal from "react-modal";

export default function PostForm(props) {
	const [post_msg, setPost_Msg] = useState("");
	const [openModal, setOpenModal] = useState(false);
	const [selectedImage, setSelectedImage] = useState(null);
	const [imageUrl, setImageUrl] = useState(null);
	const [postImage, setPostImage] = useState({});
	Modal.setAppElement("#root");

	function convertToBase64(file) {
		return new Promise((resolve, reject) => {
			const fileReader = new FileReader();
			fileReader.readAsDataURL(file);
			fileReader.onload = () => {
				resolve(fileReader.result);
			};
			fileReader.onerror = (error) => {
				reject(error);
			};
		});
	}

	useEffect(() => {
		if (selectedImage) {
			setImageUrl(URL.createObjectURL(selectedImage));
		}
	}, [selectedImage]);

	let today = new Date();
	let date =
		today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
	let time =
		today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
	let dateTime = date + " " + time;

	const handleChange = (e) => {
		setPost_Msg(e.target.value);
	};

	const handleInputFile = async (e) => {
		setSelectedImage(e.target.files[0]);
		const file = e.target.files[0];
		console.log(file);
		const base64 = await convertToBase64(file);
		setPostImage({ myFile: base64 });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		const postObject = {
			post_msg,
			userId: props.usr,
			date: dateTime,
			myFile: postImage.myFile,
		};
		await createPost(props.usr, postObject);
		setPost_Msg("");
		setOpenModal(!openModal);
		props.setTrigger((prev) => !prev);
	};

	return (
		<>
			<div className="input-post-div">
				<div className="input-post-container">
					<img src={props.imgUrl} alt="avatar" className="main-profile-pic" />

					<textarea
						className="input-post"
						placeholder="Share..."
						onClick={() => setOpenModal(!openModal)}
					/>
				</div>
				<div className="media-btns">
					<hr width="95%" />
				</div>
			</div>
			<Modal isOpen={openModal} className="parent-container">
				<form
					action="post"
					enctype="multipart/form-data"
					onSubmit={handleSubmit}
				>
					<div className="post-form-container">
						<div className="create-post-title">
							<span className="edit-post-span">Create Post</span>
							<hr width="95%" />
							<textarea
								className="edit-textarea"
								value={post_msg}
								name="post_msg"
								onChange={handleChange}
								autoFocus
							/>
						</div>
						<div className="img-container">
							{imageUrl && selectedImage && (
								<img
									className="preview-image"
									src={imageUrl}
									alt={selectedImage.name}
								/>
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
								onChange={handleInputFile}
							/>
							<button className="post-btn">Post</button>
						</div>
					</div>
				</form>
			</Modal>
		</>
	);
}
