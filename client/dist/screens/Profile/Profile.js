"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Profile;
require("./Profile.css");
const react_router_dom_1 = require("react-router-dom");
const react_1 = require("react");
const posts_1 = require("../../services/posts");
const users_1 = require("../../services/users");
const apiConfig_1 = require("../../services/apiConfig");
const PostForm_1 = __importDefault(require("../../components/PostForm/PostForm"));
const DeleteButton_1 = __importDefault(require("../../components/DeleteButton/DeleteButton"));
const EditButton_1 = __importDefault(require("../../components/EditButton/EditButton"));
const Layout_1 = __importDefault(require("../../components/Layout/Layout"));
const EditBio_1 = __importDefault(require("../../components/EditBio/EditBio"));
const moment_1 = __importDefault(require("moment"));
const Comments_1 = __importDefault(require("../../components/Comments/Comments"));
const Suggestions_1 = __importDefault(require("../../components/Suggestions/Suggestions"));
const react_loader_spinner_1 = require("react-loader-spinner");
const react_modal_1 = __importDefault(require("react-modal"));
react_modal_1.default.setAppElement("#root");
function Profile({ user, setRerender }) {
    const [userData, setUserData] = (0, react_1.useState)('');
    const [posts, setPosts] = (0, react_1.useState)([]);
    const [trigger, setTrigger] = (0, react_1.useState)(false);
    const [openModal, setOpenModal] = (0, react_1.useState)(false);
    const [modalPic, setModalPic] = (0, react_1.useState)('');
    const [postComments, setPostComments] = (0, react_1.useState)([]);
    const [addBtn, setAddBtn] = (0, react_1.useState)(false);
    const [modalPost, setModalPost] = (0, react_1.useState)({});
    const [commentText, setCommentText] = (0, react_1.useState)('');
    const [postId, setPostId] = (0, react_1.useState)('');
    const [modal, setModal] = (0, react_1.useState)(false);
    const [render, setRender] = (0, react_1.useState)(false);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [spinner, setSpinner] = (0, react_1.useState)(false);
    const routerParams = (0, react_router_dom_1.useParams)();
    const s3Url = process.env.REACT_APP_WS_PREFIX;
    (0, react_1.useEffect)(() => {
        if (user.id) {
            const fetchPosts = async () => {
                try {
                    const profileUser = await (0, users_1.getUser)(routerParams.userId);
                    setUserData(profileUser);
                    const postResp = await (0, posts_1.getPosts)(routerParams.userId);
                    setPosts(postResp.reverse());
                    setRender(true);
                    const following = await (0, users_1.getFriend)(user.id, routerParams.userId);
                    if (!following) {
                        setAddBtn(true);
                    }
                    else {
                        setAddBtn(false);
                    }
                    setLoading(false);
                }
                catch (error) {
                    await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
                }
            };
            fetchPosts();
        }
    }, [routerParams.userId, trigger, user.id]);
    const handleClick = async (pic, postId) => {
        setPostId(postId);
        setOpenModal(!openModal);
        setModalPic(pic);
        try {
            const comments = await (0, posts_1.getComments)(postId);
            setPostComments([...comments]);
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
    const handleAddFriend = async (e) => {
        try {
            const friend = {
                first_name: userData.first_name,
                last_name: userData.last_name,
                profile_pic: userData.bio && userData.bio.key,
                userId: userData._id
            };
            const resp = await Promise.all([(0, users_1.updateFollowing)(user.id, friend), (0, users_1.updateFollowed)(userData._id, {
                    first_name: user.first_name,
                    last_name: user.last_name,
                    profile_pic: user.bio && user.bio.key,
                    userId: user.id
                })]);
            if (resp) {
                setAddBtn(true);
                e.target.disabled = true;
                e.target.hidden = true;
                setRerender((prev) => !prev);
            }
        }
        catch (error) {
            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
        }
    };
    const handleComments = async (first_name, last_name, msg, date, userId, postId, comments) => {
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
                comments: comments,
                postId: postId
            });
            setTrigger(!trigger);
        }
        catch (error) {
            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
        }
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setSpinner(true);
        const today = new Date();
        const date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
        const time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
        const dateTime = date + "-" + time;
        try {
            const comment = {
                userId: user.id,
                postId: postId,
                first_name: user.first_name,
                last_name: user.last_name,
                comment: commentText,
                date: dateTime
            };
            await (0, posts_1.createComment)(comment);
            setCommentText('');
            setSpinner(false);
            const comments = await (0, posts_1.getComments)(postId);
            setPostComments([...comments]);
        }
        catch (error) {
            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
        }
    };
    return user = { user } >
        className;
    "profile-flex-container" >
        className;
    "profile-aside" >
        className;
    "profile-span" >
        className;
    "edit-profile-btn" >
        {
            routerParams, : .userId === user.id
                ?
                    to : 
        };
    {
        `/profile/${routerParams.userId}/photos`;
    }
    style = {};
    {
        textDecoration: 'none';
    }
}
 >
    className;
"photos-p" > Photos < /p>
    < /Link>
    < react_router_dom_1.Link;
to = {} `/profile/${routerParams.userId}/friends`;
style = {};
{
    textDecoration: 'none';
}
 >
    className;
"photos-p" > Friends < /p>
    < /Link>
    < EditBio_1.default;
mainUserData = { userData };
setTrigger = { setTrigger } /  > />;
to;
{
    `/profile/${routerParams.userId}/photos`;
}
style = {};
{
    textDecoration: 'none';
}
 >
    className;
"photos-p" > Photos < /p>
    < /Link>
    < react_router_dom_1.Link;
to = {} `/profile/${routerParams.userId}/friends`;
style = {};
{
    textDecoration: 'none';
}
 >
    className;
"photos-p" > Friends < /p>
    < /Link></ >
;
/div>;
{
    routerParams.userId === user.id ?
        '' :
        addBtn ?
            className : ;
    "add-btn-div" >
        onClick;
    {
        (e) => handleAddFriend(e);
    }
    className = "add-friend-btn" > Add;
    Friend < /button>
        < /div>;
    '';
}
className;
"about-me" > About;
Me < /h3>
    < div;
className = "user-bio-div" >
    {} < p > className;
"bio-data" > {} `${userData.first_name} ${userData.last_name}`;
/span></p > Birthday;
className;
"bio-data" > { userData, : .birthday } < /span></p > />;
"";
{
    userData.bio ?
        Gender : className;
    "bio-data" > { userData, : .bio.gender } < /span></p >
        Relationship;
    Status: className;
    "bio-data" > { userData, : .bio.relationshipStatus } < /span></p >
        From;
    className;
    "bio-data" > { userData, : .bio.city }, { userData, : .bio.state };
    {
        userData.bio.country;
    }
    /span></p >
        />;
    null;
}
/div>
    < div;
className = "suggestions-div-profile-pc" >
    user;
{
    user;
}
/>
    < /div>
    < /div>
    < /aside>
    < main;
className = "main-flex-container-profile" >
    { user, : .id === routerParams.userId
            ?
                className : , "post-form-div-profile":  >
            userId };
{
    routerParams.userId;
}
setTrigger = { setTrigger };
firstName = { user, : .first_name };
lastName = { user, : .last_name };
profilePic = { userData, : .bio && userData.bio.key ? userData.bio.key : null }
    /  >
    /div>;
className;
"user-profile-card" > /div>;
{
    render ?
        !posts.length ?
            className :  : ;
    "user-feed" > No;
    Post < /p>;
    loading ? className : ;
    "loader" > /div> :;
    posts.map((post) => className = "card-home-profile", key = { post, : ._id } >
        className, "user-card" >
        { userData, : .bio &&
                userData.bio.key ?
                src :  }, {} `${s3Url}/${userData.bio.key}`);
}
alt = "avatar";
className = "profile-pic" /  >
;
src;
"https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png";
alt = "avatar";
className = "profile-pic" /  >
;
/div>
    < div;
className = "flex-username" >
    className;
"username" > { userData, : .first_name };
{
    userData.last_name;
}
/p>
    < p;
className = "timestamp" > { moment(post) { }, : .date, "YYYY-MM-DD-HH:mm:ss": , : .fromNow() } < /p>
    < /div>;
{
    routerParams.userId === user.id
        ?
            postId : ;
    {
        post._id;
    }
    setTrigger = { setTrigger };
    s3Img = { post, : .s3Img } /  >
        postId;
    {
        post._id;
    }
    post = { post, : .post_msg };
    setTrigger = { setTrigger } /  >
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
handleComments(post.first_name, post.last_name, post.post_msg ? post.post_msg : '', post.date, post.userId, post._id, post.comments);
 >
    Commets
    < /span>
    < button;
className = "like-div";
onClick = {}();
handleLikes(post);
 >
    className;
"fa fa-thumbs-up" > /i>
    < span > { post, : .likes.length } < /span>
    < /button>
    < /div>
    < /div></ > ;
/div>;
null;
/main>
    < Comments_1.default;
modal = { modal };
modalPost = { modalPost };
userData = { userData };
setTrigger = { setTrigger };
setModal = { setModal };
userId = { user, : .id };
postId = { modalPost, : .postId };
trigger = { trigger } /  >
    className;
"profile-aside-pics" >
    className;
"profile-span-pics" >
    {
        posts, : .map((post) => (post.s3Img &&
            src) = {} `${s3Url}/${post.s3Img}`)
    };
alt = 'post';
className = "user-pictures";
onClick = {}();
handleClick(post.s3Img, post._id);
key = { post, : ._id } /  >
;
/span>
    < /aside>
    < /div>
    < react_modal_1.default;
isOpen = { openModal };
className = "modal-container-pc" >
    className;
"close-pic";
onClick = {}(prev);
setOpenModal(!prev);
 > X < /p>
    < img;
src = {} `${s3Url}/${modalPic}`;
className = "picture-modal-pc";
alt = "post" /  >
    action;
"POST";
onSubmit = { handleSubmit } >
    className;
"comment-text-div" >
    type;
"text";
placeholder = "Comment";
className = "comment-text";
value = { commentText };
onChange = {}(e);
setCommentText(e.target.value);
/>
    < button;
className = "comment-btn-pc" > {} /  >
;
"Submit";
/button>
    < /div>
    < /form>
    < div;
className = "parent-picture-div" >
    { postComments, : .map((post) => key = { post, : ._id } >
            className, "picture-comment-container" >
            { post, : .bio && post.bio.key ? src :  }, {} `${s3Url}/${post.bio.key}`) };
alt = { post, : .first_name };
className = "picture-comment-user" /  > ;
src;
"https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png";
alt = "avatar";
className = "picture-comment-user" /  > ;
to;
{
    `/profile/${post.userId}`;
}
className = "profile-link-pic";
onClick = {}(prev);
setOpenModal(!prev);
 > { post, : .first_name };
{
    post.last_name;
}
/p></Link >
    className;
"moment" > { moment(post) { }, : .date, "YYYY-MM-DD-HH:mm:ss": , : .fromNow() } < /p>
    < /div>
    < div >
    className;
"post-comment-pic" > { post, : .comment } < /p>
    < /div>
    < /div>;
/div>
    < /Modal>
    < /Layout>;
;
//# sourceMappingURL=Profile.js.map