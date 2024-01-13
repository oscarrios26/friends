// import "./ProfilePicture.css";
// import Avatar from "@mui/material/Avatar";
// import { updateUserBio } from "../../services/users";

// export default function ProfilePicture({ user, setRerender }) {
// 	console.log(user);
// 	function convertToBase64(file) {
// 		return new Promise((resolve, reject) => {
// 			const fileReader = new FileReader();
// 			fileReader.readAsDataURL(file);
// 			fileReader.onload = () => {
// 				resolve(fileReader.result);
// 			};
// 			fileReader.onerror = (error) => {
// 				reject(error);
// 			};
// 		});
// 	}
// 	const handleChange = async (e) => {
// 		const file = e.target.files[0];
// 		const base64 = await convertToBase64(file);
// 		const postObject = {
// 			bio: {
// 				profile_pic: base64,
// 			},
// 		};
// 		await updateUserBio(user.id, postObject);
// 		setRerender((prev) => !prev);
// 	};
// 	return (
// 		<div>
// 			<form enctype="multipart/form-data">
// 				<label for="profile-pic-input">
// 					<Avatar src="/broken-image.jpg" className="default-avatar" />
// 				</label>
// 				<input
// 					type="file"
// 					className="input-profile-pic"
// 					id="profile-pic-input"
// 					onChange={handleChange}
// 				/>
// 			</form>
// 		</div>
// 	);
// }
