"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = DeleteButton;
require("./DeleteButton.css");
const posts_js_1 = require("../../services/posts.js");
const apiConfig_1 = require("../../services/apiConfig");
const aws_sdk_1 = __importDefault(require("aws-sdk"));
function DeleteButton({ postId, setTrigger, s3Img, user }) {
    const s3 = new aws_sdk_1.default.S3({
        accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID,
        secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY,
        region: process.env.REACT_APP_REGION
    });
    const handleClick = async () => {
        try {
            if (s3Img) {
                await (0, posts_js_1.deletePost)(postId);
                const params = {
                    Bucket: "friends-pictures",
                    Key: `${s3Img}`
                };
                s3.deleteObject(params, function (err, data) {
                    setTrigger((prev) => !prev);
                });
            }
            else {
                await (0, posts_js_1.deletePost)(postId);
                setTrigger((prev) => !prev);
            }
        }
        catch (error) {
            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
        }
    };
    return className = "delete-post-btn";
    onClick = { handleClick } > X < /button>
        < /div>;
}
//# sourceMappingURL=DeleteButton.js.map