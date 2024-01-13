import "./Home.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUserPosts } from "../../services/posts";
import PostForm from "../../components/PostForm/PostForm";
import DeleteButton from "../../components/DeleteButton/DeleteButton";
import EditButton from "../../components/EditButton/EditButton";
import Layout from "../../components/Layout/Layout";
import moment from "moment";

export default function Home({ user, rerender }) {
	const [allPosts, setAllPosts] = useState([]);
	const [trigger, setTrigger] = useState(false);
	// const [userBio, setUserBio] = useState({});

	// const localStorageUser = localStorage.getItem("user");
	// const parseUser = JSON.parse(localStorageUser);

	useEffect(() => {
			const getRequest = async () => {
				const resp = await getUserPosts(user.id);
				setAllPosts(resp.reverse());
			};
			getRequest();
		
	},[]);

	// let imgUrl;
	// if (userBio) {
	// 	imgUrl = userBio.userId.bio.profile_pic;
	// } else {
	// 	imgUrl =
	// 		"https://assets.goal.com/v3/assets/bltcc7a7ffd2fbf71f5/bltf7695f98c1f01bd9/62cbfb91c9db8842cf76cb5b/GHP_MESSI-BOOTS_16-9.jpg?auto=webp&format=pjpg&width=3840&quality=60";
	// }

	return (
		<Layout user={user}>
			<div className="center-container">
				<aside className="user-data-div">
					<span className="user-span">
						{user && (
							<Link to={`/profile/${user.id}`}>{user && user.username}</Link>
						)}
					</span>
				</aside>
				<main className="flex-container-card">
					<div className="card-container">
						<PostForm
							usr={user.id}
							setTrigger={setTrigger}
							// imgUrl={imgUrl}
						/>
					</div>
					{allPosts.map((ele) => (
						<div className="card">
							<div className="user-pic">
								{/* <img src={imgUrl} alt="avatar" className="profile-pic" /> */}

								<div className="flex-username">
									<p className="username">{ele.userId.username}</p>
									<p className="timestamp">{moment(ele.date).fromNow()}</p>
								</div>
								<DeleteButton
									userId={ele.userId._id}
									postId={ele._id}
									setTrigger={setTrigger}
								/>
								<EditButton
									postId={ele._id}
									post={ele.post_msg}
									userId={ele.userId._id}
									setTrigger={setTrigger}
								/>
							</div>
							<hr width="95%" />
							<div className="post-div">
								<h4 className="post-msg">{ele.post_msg}</h4>
								<img src={ele.myFile} alt="avatar" className="post-image" />
							</div>
						</div>
					))}
				</main>
			</div>
		</Layout>
	);
}
