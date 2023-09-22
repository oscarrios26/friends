import "./ProfilePicture.css";
// import { updateUserPost } from "../../services/posts";
import Avatar from "@mui/material/Avatar";

export default function ProfilePicture({ user }) {
	console.log(user);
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
	const handleChange = async (e) => {
		const file = e.target.files[0];
		const base64 = await convertToBase64(file);
		const postObject = {
			profile_pic: base64,
		};
		// await updateUserPost(user.id, postObject);
	};
	return (
		<div>
			<form action="post" enctype="multipart/form-data">
				<label for="profile-pic-input">
					<Avatar src="/broken-image.jpg" className="default-avatar" />
				</label>
				<input
					type="file"
					className="input-profile-pic"
					id="profile-pic-input"
					onChange={handleChange}
				/>
			</form>
		</div>
	);
}
