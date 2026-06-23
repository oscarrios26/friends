"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Comments;
require("./Comments.css");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const posts_1 = require("../../services/posts");
const apiConfig_1 = require("../../services/apiConfig");
const react_loader_spinner_1 = require("react-loader-spinner");
const moment_1 = __importDefault(require("moment"));
const react_modal_1 = __importDefault(require("react-modal"));
react_modal_1.default.setAppElement("#root");
function Comments({ modal, modalPost, setTrigger, setModal, userId, trigger }) {
    const s3Url = process.env.REACT_APP_WS_PREFIX;
    const [commentText, setCommentText] = (0, react_1.useState)('');
    const [btn, setBtn] = (0, react_1.useState)(false);
    const [allComments, setAllCommetns] = (0, react_1.useState)([]);
    const [render, setRerender] = (0, react_1.useState)(trigger);
    const [loading, setLoading] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => {
        if (modalPost.userId) {
            const fetchPosts = async () => {
                try {
                    const comments = await (0, posts_1.getComments)(modalPost.postId);
                    setAllCommetns([...comments]);
                }
                catch (error) {
                    await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: userId });
                }
            };
            fetchPosts();
        }
    }, [trigger, modalPost.userId, modalPost.postId, userId]);
    const handleChange = (e) => {
        setCommentText(e.target.value);
        if (e.target.value === '') {
            setBtn(true);
        }
        else {
            setBtn(false);
        }
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setTrigger((prev) => !prev);
        setBtn(false);
        const today = new Date();
        const date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
        const time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
        const dateTime = date + "-" + time;
        if (commentText !== '') {
            try {
                const comment = {
                    userId: userId,
                    postId: modalPost.postId,
                    first_name: modalPost.first_name,
                    last_name: modalPost.last_name,
                    comment: commentText,
                    date: dateTime
                };
                setCommentText('');
                await (0, posts_1.createComment)(comment);
                setTrigger((prev) => !prev);
                setRerender(!render);
                setLoading(false);
            }
            catch (error) {
                await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: userId });
            }
        }
        else {
            setBtn(true);
        }
    };
    return isOpen = { modal };
    className = "modal-comment" >
        action;
    "POST";
    onSubmit = { handleSubmit } >
        className;
    "comments-modal-div" >
        className;
    "exit" > onClick;
    {
        (prev) => setModal(!prev);
    }
     > X < /p></div >
        className;
    "comments-div" >
        className;
    "postInfo" >
        {
            modalPost, : .profilePic ? src : 
        };
    {
        `${s3Url}/${modalPost.profilePic}`;
    }
    alt = "avatar";
    className = "userPicModal" /  >
    ;
    src;
    "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png";
    alt = "avatar";
    className = "profile-pic" /  >
    ;
}
({ modalPost, : .first_name });
{
    modalPost.last_name;
}
/h3>
    < p;
className = "comment-moment" > { moment(modalPost) { }, : .date, "YYYY-MM-DD-HH:mm:ss": , : .fromNow() } < /p>
    < /div>
    < div;
className = "postValue" >
    { modalPost, : .post_msg } < /p>
    < /div>
    < div;
className = "comment-div" >
    className;
"comment-textarea";
placeholder = "Comment";
value = { commentText };
onChange = { handleChange } /  >
    disabled;
{
    btn;
}
className = "comment-btn" > {} /  >
;
"Submit";
/button>
    < /div>
    < div;
className = "all-comments-div" >
    width;
"95%" /  >
    { allComments } &&
    allComments.map((comment) => key = { comment, : ._id } >
        className, "post-comments" >
        { comment, : .bio && comment.bio.key ?
                className : , "user-pic": src = {} `${s3Url}/${comment.bio.key}` }, alt = "avatar" /  >
    , src, "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png", alt = "avatar", className = "profile-pic-comments" /  >
    , to, {} `/profile/${comment.userId}`, className = "username" >
        { comment, : .first_name }, { comment, : .last_name } < /p>
        < /Link>
        < p, className = "moment" > { moment(comment) { }, : .date, "YYYY-MM-DD-HH:mm:ss":  }).fromNow();
/p>
    < /div>
    < p > { comment, : .comment } < /p>
    < /div>;
/div>
    < /div>
    < /div>
    < /form>
    < /Modal>
    < /div>;
//# sourceMappingURL=Comments.js.map