"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = EditButton;
require("./EditButton.css");
const react_1 = require("react");
const posts_1 = require("../../services/posts");
const apiConfig_1 = require("../../services/apiConfig");
const react_loader_spinner_1 = require("react-loader-spinner");
const react_modal_1 = __importDefault(require("react-modal"));
react_modal_1.default.setAppElement("#root");
function EditButton({ postId, post, setTrigger, user }) {
    const [openModal, setOpenModal] = (0, react_1.useState)(false);
    const [newPost, setNewPost] = (0, react_1.useState)({ post_msg: post });
    const [loading, setLoading] = (0, react_1.useState)(false);
    const handleChange = (e) => {
        setNewPost({
            [e.target.name]: e.target.value,
        });
    };
    const handleClick = async () => {
        setOpenModal(!openModal);
        try {
            setLoading(true);
            const updatedPost = await (0, posts_1.editPost)(postId, newPost);
            setNewPost(updatedPost);
            setTrigger((prev) => !prev);
            setLoading(false);
        }
        catch (error) {
            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
        }
    };
    return className = "edit-button";
    onClick = {}();
    setOpenModal(!openModal);
}
 >
    className;
"fa fa-edit" > /i>
    < /button>
    < react_modal_1.default;
isOpen = { openModal };
className = "modal-container" >
    className;
"edit-form-container" >
    className;
"exit-edit-modal";
onClick = {}();
setOpenModal(!openModal);
 > X < /p>
    < div;
className = "post-div" >
    className;
"edit-post-title" > Edit;
Post < /span>
    < hr;
width = "95%" /  >
    className;
"edit-textarea";
value = { newPost, : .post_msg };
name = "post_msg";
onChange = { handleChange }
    /  >
    className;
"edit-btn";
onClick = { handleClick } >
    {} /  >
;
"Save";
/button>
    < /div>
    < /div>
    < /Modal>
    < /div>;
;
//# sourceMappingURL=EditButton.js.map