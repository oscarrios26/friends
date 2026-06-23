"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = EditBio;
require("./EditBio.css");
const react_1 = require("react");
const users_1 = require("../../services/users");
const apiConfig_1 = require("../../services/apiConfig");
const react_loader_spinner_1 = require("react-loader-spinner");
const react_modal_1 = __importDefault(require("react-modal"));
const aws_sdk_1 = __importDefault(require("aws-sdk"));
react_modal_1.default.setAppElement("#root");
function EditBio({ mainUserData, setTrigger }) {
    const [userData, setUserData] = (0, react_1.useState)({});
    const [profilePic, setProfilePic] = (0, react_1.useState)('');
    const [modal, setModal] = (0, react_1.useState)(false);
    const [loading, setLoading] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => {
        if (mainUserData) {
            setUserData(mainUserData);
        }
    }, [mainUserData]);
    const s3 = new aws_sdk_1.default.S3({
        accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID,
        secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY,
        region: process.env.REACT_APP_REGION
    });
    const handleEdit = () => {
        setModal(!modal);
    };
    const handleFileChange = (e) => {
        let file = e.target.files[0];
        setProfilePic(file);
        setUserData({
            ...userData, bio: { ...userData.bio, key: file.name }
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (profilePic) {
                if (mainUserData.bio && mainUserData.bio.key) {
                    const params = {
                        Bucket: "friends-pictures",
                        Key: `${mainUserData.bio.key}`
                    };
                    s3.deleteObject(params, async function (error, data) {
                        if (error)
                            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: mainUserData._id });
                        else
                            return data;
                    });
                }
                const params2 = {
                    Bucket: 'friends-pictures',
                    Key: `${userData.bio.key}`,
                    Body: profilePic
                };
                await s3.upload(params2, async function (error, data) {
                    if (error)
                        await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: mainUserData._id });
                    return data;
                }).promise();
                await (0, users_1.editUser)(mainUserData._id, { ...userData.bio });
            }
            else {
                await (0, users_1.editUser)(mainUserData._id, { ...userData.bio });
            }
            setModal(!modal);
            setTrigger((prev) => !prev);
            setLoading(false);
        }
        catch (error) {
            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: mainUserData._id });
        }
    };
    return onClick = { handleEdit };
    className = 'bio-btn' > className;
    "fa fa-edit edit-profile-bio" > /i></button >
        isOpen;
    {
        modal;
    }
    disableAutoFocus = "true";
    className = "modal-container" >
        className;
    "bio-modal-container" >
        className;
    "close-modal-div" >
        className;
    "close-bio-btn";
    onClick = {}();
    setModal(!modal);
}
 > X < /p>
    < /div>
    < form;
onSubmit = { handleSubmit } >
    className;
"form-div-bio" >
    Bio < /p>
    < select;
id = "gender-select";
className = "edit-text";
value = { userData, : .bio && userData.bio.gender };
onChange = {}(e);
setUserData({ ...userData, bio: { ...userData.bio, gender: e.target.value } });
 >
    value;
"" > --Gender;
-- < /option>
    < option;
value = "male" > Male < /option>
    < option;
value = "female" > Female < /option>
    < option;
value = "non-binary" > Non - Binary < /option>
    < option;
value = "other" > Other < /option>
    < /select>
    < select;
id = "relationshipStatus-select";
className = "edit-text";
value = { userData, : .bio && userData.bio.relationshipStatus };
onChange = {}(e);
setUserData({ ...userData, bio: { ...userData.bio, relationshipStatus: e.target.value } });
 >
    value;
"" > --Relationship;
Status-- < /option>
    < option;
value = "single" > Single < /option>
    < option;
value = "In a relationship" > In;
a;
relationship < /option>
    < option;
value = "married" > Married < /option>
    < option;
value = "divorced" > Divorced < /option>
    < option;
value = "separated" > Separated < /option>
    < option;
value = "widowed" > Widowed < /option>
    < /select>
    < input;
type = "text";
className = "State edit-text";
placeholder = "State";
onChange = {}(e);
setUserData({ ...userData, bio: { ...userData.bio, state: e.target.value } });
/>
    < input;
type = "text";
className = "City edit-text";
placeholder = "City";
onChange = {}(e);
setUserData({ ...userData, bio: { ...userData.bio, city: e.target.value } });
/>
    < label;
htmlFor = "files";
className = "profile-title edit-text" > Profile;
Picture < /label>
    < input;
id = "files";
type = "file";
accept = "image/*";
className = "edit-text";
name = { userData, : .bio && userData.bio.key };
onChange = { handleFileChange } >
    /input>
    < button;
className = 'bio-btn-submit' > {} /  >
;
"Submit";
/button>
    < /div>
    < /form>
    < /div>
    < /Modal>
    < /div>;
//# sourceMappingURL=EditBio.js.map