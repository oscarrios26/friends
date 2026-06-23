"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Home;
require("./Home.css");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const posts_1 = require("../../services/posts");
const users_1 = require("../../services/users");
const apiConfig_1 = require("../../services/apiConfig");
const PostForm_1 = __importDefault(require("../../components/PostForm/PostForm"));
const DeleteButton_1 = __importDefault(require("../../components/DeleteButton/DeleteButton"));
const EditButton_1 = __importDefault(require("../../components/EditButton/EditButton"));
const Comments_1 = __importDefault(require("../../components/Comments/Comments"));
const Suggestions_1 = __importDefault(require("../../components/Suggestions/Suggestions"));
const Layout_1 = __importDefault(require("../../components/Layout/Layout"));
const moment_1 = __importDefault(require("moment"));
const react_modal_1 = __importDefault(require("react-modal"));
react_modal_1.default.setAppElement("#root");
function Home({ user, rerender }) {
    const [userPicture, setUserPicture] = (0, react_1.useState)('');
    const [posts, setPosts] = (0, react_1.useState)([]);
    const [trigger, setTrigger] = (0, react_1.useState)(false);
    const [modal, setModal] = (0, react_1.useState)(false);
    const [modalPost, setModalPost] = (0, react_1.useState)({});
    const [loading, setLoading] = (0, react_1.useState)(true);
    const s3Url = process.env.REACT_APP_WS_PREFIX;
    (0, react_1.useEffect)(() => {
        if (user.id) {
            const fetchPosts = async () => {
                try {
                    setUserPicture(user.bio && user.bio.key);
                    const friendsPosts = await (0, users_1.getFriendsPosts)(user.id);
                    setPosts(friendsPosts);
                    setLoading(false);
                }
                catch (error) {
                    await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
                }
            };
            fetchPosts();
        }
    }, [user, trigger, rerender]);
    const handleComments = async (first_name, last_name, msg, date, userId, postId) => {
        try {
            setModal(!modal);
            const postUser = await (0, users_1.getUser)(userId);
            setModalPost({
                first_name: first_name,
                last_name: last_name,
                post_msg: msg,
                date: date,
                userId: userId,
                profilePic: postUser.bio && postUser.bio.key ? postUser.bio.key : '',
                postId: postId
            });
        }
        catch (error) {
            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
        }
    };
    const handleLikes = async (post) => {
        try {
            if (!post.likes.includes(user.id)) {
                const likes = [...post.likes, user.id];
                await (0, posts_1.editLikes)(post._id, likes);
                setTrigger(!trigger);
            }
        }
        catch (error) {
            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
        }
    };
    return user = { user } >
        className;
    "home-flex-container" >
        className;
    "friend-suggestions-div" >
        className;
    "suggestion-span" >
        className;
    "suggestion-div" >
        user;
    {
        user.id;
    }
    />
        < /div>
        < /span>
        < /aside>
        < main;
    className = "home-card-container" >
        className;
    "home-postform" >
        userId;
    {
        user.id;
    }
    firstName = { user, : .first_name };
    lastName = { user, : .last_name };
    setTrigger = { setTrigger };
    profilePic = { userPicture }
        /  >
        /div>;
    {
        user.following && !user.following.length && !posts
            ?
                className : ;
        "user-followers" > No;
        followers;
        to;
        show.Please;
        add. < /p>;
        loading ?
            className : ;
        "loader" > /div>;
        posts.map((post) => className = "card-home", key = { post, : ._id } >
            className, "user-card" >
            {
                post, : .bio && post.bio.key ?
                    src : 
            }, {} `${s3Url}/${post.bio.key}`);
    }
    alt = "avatar";
    className = "profile-pic" /  >
    ;
    src;
    "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png";
    alt = "avatar";
    className = "profile-pic" /  >
    ;
}
/div>
    < div;
className = "flex-username" >
    to;
{
    `/profile/${post.userId}`;
}
className = "username" > { post, : .first_name };
{
    post.last_name;
}
/p></Link >
    className;
"timestamp" > { moment(post) { }, : .date, "YYYY-MM-DD-HH:mm:ss": , : .fromNow() } < /p>
    < /div>;
{
    user.id === post.userId
        ?
            postId : ;
    {
        post._id;
    }
    setTrigger = { setTrigger };
    s3Img = { post, : .s3Img };
    user = { user } /  >
        postId;
    {
        post._id;
    }
    post = { post, : .post_msg };
    setTrigger = { setTrigger };
    user = { user } /  >
        />;
    null;
}
/div>
    < hr;
width = "95%" /  >
    className;
"msg-div" >
    className;
"post-msg-div" >
    { post, : .post_msg }
    < /div>;
{
    post.s3Img &&
        className;
    "picture-div" >
        src;
    {
        `${s3Url}/${post.s3Img}`;
    }
    alt = "post";
    className = "image-post" /  >
        /div>;
}
/div>;
{
    className;
    "comments-div-no-pic";
    style = {};
    {
        marginTop: '80px';
    }
}
 >
    width;
"95%" /  >
    className;
"comments-sub-div" >
    className;
"comments-link";
onClick = {}();
handleComments(post.first_name, post.last_name, post.post_msg ? post.post_msg : '', post.date, post.userId, post._id);
 >
    Commets
    < /span>
    < button;
className = "like-div";
onClick = {}();
handleLikes(post);
 >
    className;
"fa fa-thumbs-up" > /i>;
{
    post.likes.length;
}
/button>
    < /div>
    < /div>
    < />;
/div>;
modal;
{
    modal;
}
modalPost = { modalPost };
setTrigger = { setTrigger };
setModal = { setModal };
userId = { user, : .id };
trigger = { trigger } /  >
    /main>
    < aside;
className = "rigth-aside" > /aside>
    < /div>
    < /Layout>;
;
//# sourceMappingURL=Home.js.map