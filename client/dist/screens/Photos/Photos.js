"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Photos;
require("./Photos.css");
const react_router_dom_1 = require("react-router-dom");
const react_1 = require("react");
const posts_1 = require("../../services/posts");
const apiConfig_1 = require("../../services/apiConfig");
const Layout_1 = __importDefault(require("../../components/Layout/Layout"));
const react_modal_1 = __importDefault(require("react-modal"));
react_modal_1.default.setAppElement("#root");
function Photos({ user }) {
    const [posts, setPosts] = (0, react_1.useState)([]);
    const [openModal, setOpenModal] = (0, react_1.useState)(false);
    const [modalPic, setModalPic] = (0, react_1.useState)('');
    const [render, setRerender] = (0, react_1.useState)(false);
    const routerParams = (0, react_router_dom_1.useParams)();
    const s3Url = process.env.REACT_APP_WS_PREFIX;
    (0, react_1.useEffect)(() => {
        const fetchPosts = async () => {
            try {
                const postResp = await (0, posts_1.getPhotos)(routerParams.userId);
                setPosts(postResp.reverse());
                setRerender(true);
            }
            catch (error) {
                await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
            }
        };
        fetchPosts();
    }, [routerParams.userId, user.id]);
    const handleClick = async (pic) => {
        setOpenModal(!openModal);
        setModalPic(pic);
    };
    return user = { user } >
        className;
    'friends-container' >
        to;
    {
        `/profile/${routerParams.userId}`;
    }
    className = 'link' >
        xmlns;
    "http://www.w3.org/2000/svg";
    width = "30";
    height = "30";
    fill = "currentColor";
    className = "bi bi-arrow-left-circle";
    viewBox = "0 0 16 16" >
        d;
    "M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-4.5-.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z" /  >
        /svg>
        < /Link>
        < div;
    className = 'all-friends-div' >
        {
            render,
            posts, [0]:  && posts[0].s3Img &&
                posts[0].s3Img ?
                posts.map((post) => (post.s3Img &&
                    key) = { post, : .s3Img }, src = {} `${s3Url}/${post.s3Img}`) : 
        };
    alt = 'avatar';
    className = "user-pictures";
    onClick = {}();
    handleClick(post.s3Img, post.post_msg, post.date, post._id);
}
/>;
className;
'p-friends' > No;
photos < /h1>;
null;
/div>
    < /div>
    < react_modal_1.default;
isOpen = { openModal };
className = "modal-container-pictures" >
    className;
"photos-modal-div" >
    className;
"close-pic-btn";
onClick = {}(prev);
setOpenModal(!prev);
 > X < /p>
    < div;
className = "picture-modal-div" >
    src;
{
    `${s3Url}/${modalPic}`;
}
className = "pictures-modal";
alt = "avatar" /  >
    /div>
    < /div>
    < /Modal>
    < /Layout>;
//# sourceMappingURL=Photos.js.map