"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = PostForm;
require("./PostForm.css");
const react_router_dom_1 = require("react-router-dom");
const react_1 = require("react");
const posts_1 = require("../../services/posts");
const apiConfig_1 = require("../../services/apiConfig");
const react_loader_spinner_1 = require("react-loader-spinner");
const aws_sdk_1 = __importDefault(require("aws-sdk"));
const randomstring_1 = __importDefault(require("randomstring"));
const react_modal_1 = __importDefault(require("react-modal"));
react_modal_1.default.setAppElement("#root");
function PostForm({ userId, setTrigger, profilePic, firstName, lastName }) {
    const [openModal, setOpenModal] = (0, react_1.useState)(false);
    const [postMsg, setPostMsg] = (0, react_1.useState)("");
    const [selectedImage, setSelectedImage] = (0, react_1.useState)(null);
    const [imageUrl, setImageUrl] = (0, react_1.useState)(null);
    const [s3file, setS3file] = (0, react_1.useState)("");
    const [value, setValue] = (0, react_1.useState)(true);
    const [disabledStyle, setDisabledStyle] = (0, react_1.useState)({});
    const [loading, setLoading] = (0, react_1.useState)(false);
    const s3Url = process.env.REACT_APP_WS_PREFIX;
    (0, react_1.useEffect)(() => {
        if (selectedImage) {
            setImageUrl(URL.createObjectURL(selectedImage));
        }
    }, [selectedImage, userId]);
    const hadleClick = () => {
        setOpenModal(!openModal);
        if (postMsg === '' && selectedImage === null) {
            setDisabledStyle({
                opacity: '.1'
            });
        }
    };
    const s3 = new aws_sdk_1.default.S3({
        accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID,
        secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY,
        region: process.env.REACT_APP_REGION
    });
    const handleChange = (e) => {
        setPostMsg(e.target.value);
        if (e.target.value === '') {
            setDisabledStyle({
                opacity: '.1'
            });
            setValue(true);
        }
        else {
            setDisabledStyle({});
            setValue(false);
        }
    };
    const handleInputFile = (e) => {
        setDisabledStyle({});
        setValue(false);
        setSelectedImage(e.target.files[0]);
        const file = e.target.files[0];
        setS3file(file);
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setValue(true);
        const today = new Date();
        const date = today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
        const time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
        const dateTime = date + "-" + time;
        const randomStr = randomstring_1.default.generate(20);
        try {
            if (s3file && postMsg) {
                const postObject = {
                    post_msg: postMsg,
                    date: dateTime,
                    first_name: firstName,
                    last_name: lastName,
                    userId: userId,
                    s3Img: `${randomStr}/${dateTime}/${userId}`,
                };
                const params = {
                    Bucket: 'friends-pictures',
                    Key: `${randomStr}/${dateTime}/${userId}`,
                    Body: s3file
                };
                await s3.upload(params, async function (error, data) {
                    if (error) {
                        await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: userId });
                    }
                }).promise();
                await (0, posts_1.createPost)(postObject);
                setPostMsg("");
                setOpenModal(!openModal);
                setTrigger((prev) => !prev);
                setLoading(false);
            }
            if (s3file && postMsg === '') {
                const params = {
                    Bucket: 'friends-pictures',
                    Key: `${randomStr}/${dateTime}/${userId}`,
                    Body: s3file
                };
                await s3.upload(params, async function (error, data) {
                    if (error) {
                        await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: userId });
                    }
                }).promise();
                const postObject = {
                    date: dateTime,
                    first_name: firstName,
                    last_name: lastName,
                    userId: userId,
                    s3Img: `${randomStr}/${dateTime}/${userId}`
                };
                await (0, posts_1.createPost)(postObject);
                setPostMsg("");
                setOpenModal(!openModal);
                setTrigger((prev) => !prev);
                setLoading(false);
            }
            if (!s3file && postMsg) {
                const postObject = {
                    post_msg: postMsg,
                    date: dateTime,
                    first_name: firstName,
                    last_name: lastName,
                    userId: userId
                };
                await (0, posts_1.createPost)(postObject);
                setPostMsg("");
                setOpenModal(!openModal);
                setTrigger((prev) => !prev);
                setLoading(false);
            }
            setSelectedImage(null);
            setImageUrl(null);
            setS3file('');
        }
        catch (error) {
            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: userId });
        }
    };
    return className = "input-post-container" >
        {} `/profile/${userId}`;
}
className = "profile-link";
style = {};
{
    textDecoration: 'none';
}
 >
    src;
{
    `${s3Url}/${profilePic}`;
}
alt = "avatar";
className = "profile-picture" /  >
    /Link>;
to;
{
    `/profile/${userId}`;
}
className = "profile-link";
style = {};
{
    textDecoration: 'none';
}
 >
    src;
"https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png";
alt = "avatar";
className = "profile-picture" /  >
    /Link>;
className;
"share-button";
onClick = { hadleClick } > Share;
/button>
    < /div>
    < react_modal_1.default;
isOpen = { openModal };
className = "modal-container";
autoFocus = { false:  } >
    action;
"post";
encType = "multipart/form-data";
onSubmit = { handleSubmit } >
    className;
"post-form-container" >
    className;
"exit-create-modal";
onClick = {}();
setOpenModal(!openModal);
 > X < /p>
    < div;
className = "post-div" >
    className;
"post-title" > Create;
Post < /span>
    < hr;
width = "95%" /  >
    className;
"post-textarea";
value = { postMsg };
name = "post_msg";
autoFocus = { true:  };
onChange = { handleChange }
    /  >
    /div>
    < div;
className = "img-container" >
    { imageUrl } && selectedImage && className;
"preview-image";
src = { imageUrl };
alt = { selectedImage, : .name } /  >
;
/div>
    < div;
className = "btn-container" >
    htmlFor;
"file-input" >
    className;
"gg-image" > /i>
    < /label>
    < input;
type = "file";
id = "file-input";
accept = "image/*";
name = "myFile";
onChange = { handleInputFile } /  >
    className;
"post-btn";
style = { disabledStyle };
disabled = { value } > {} /  >
;
"Post";
/button>
    < /div>
    < /div>
    < /form>
    < /Modal>
    < /div>;
;
//# sourceMappingURL=PostForm.js.map