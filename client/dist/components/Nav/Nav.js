"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Nav;
require("./Nav.css");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const react_router_dom_2 = require("react-router-dom");
const users_1 = require("../../services/users");
const apiConfig_1 = require("../../services/apiConfig");
const react_modal_1 = __importDefault(require("react-modal"));
react_modal_1.default.setAppElement("#root");
const authenticatedOptions = to = "/sign-out", className = "sign-out" >
    Sign, Out;
/NavLink>;
;
function Nav({ user }) {
    const [searchUser, setSearchUser] = (0, react_1.useState)([]);
    const [text, setText] = (0, react_1.useState)('');
    const [visibility, setVisibility] = (0, react_1.useState)(false);
    const [notFound, setNotFound] = (0, react_1.useState)('');
    const [parentSearchDiv, setParentSearchDiv] = (0, react_1.useState)({});
    const [openModal, setOpenModal] = (0, react_1.useState)(false);
    const s3Url = process.env.REACT_APP_WS_PREFIX;
    const navigate = (0, react_router_dom_1.useNavigate)();
    const handleChange = async (e) => {
        try {
            const userInput = e.target.value.toLowerCase();
            setText(userInput);
            if (userInput === '') {
                setVisibility(false);
                setSearchUser([]);
                setNotFound('');
                setParentSearchDiv({});
            }
            else {
                const users = [];
                const filteredUsers = await (0, users_1.getSearchBarUsers)(userInput);
                users.push(...filteredUsers);
                if (users.length) {
                    setSearchUser(users);
                    setVisibility(true);
                    setParentSearchDiv({
                        border: '5px solid white',
                        borderRadius: '10px 10px 0px 0px'
                    });
                    setNotFound('');
                }
                else {
                    setSearchUser([]);
                    setNotFound('No results found.');
                    setVisibility(true);
                    setParentSearchDiv({
                        border: '5px solid white',
                        borderRadius: '10px 10px 0px 0px'
                    });
                }
            }
        }
        catch (error) {
            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: user._id });
        }
    };
    const searchDiv = document.querySelector('.parent-search-div');
    document.addEventListener('click', (e) => {
        if (e.target.nodeName !== searchDiv) {
            setVisibility(false);
            setSearchUser([]);
            setText('');
            setNotFound('');
            setParentSearchDiv({});
        }
    });
    function myFunction(e) {
        e.preventDefault();
        const x = document.getElementById("myLinks");
        if (x.style.display === "block") {
            x.style.display = "none";
        }
        else {
            x.style.display = "block";
        }
    }
    const handleClick = () => {
        setOpenModal(!openModal);
        navigate("/home");
    };
    return className = "nav-container" >
        className;
    "home-container" >
        to;
    "/home";
    className = "logo" >
        myFriends
        < /NavLink>
        < div;
    className = "parent-search-div";
    style = { parentSearchDiv } >
        type;
    "text";
    className = "search-bar";
    value = { text };
    onChange = { handleChange } /  >
        className;
    {
        visibility ? "search-bar-div" : '';
    }
     >
        { searchUser } && searchUser.map((user) => to = {} `/search/${user.first_name}/${user.last_name}/${user._id}`);
}
key = { user, : ._id } >
    className;
"search-thumbnail" >
    {} `${user.first_name} ${user.last_name}`;
/p>
    < img;
src = { user, : .bio && user.bio.key ? `${s3Url}/${user.bio.key}` : "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" };
alt = { user, : .first_name };
className = "user-search-pic" /  >
    /div>
    < /Link>;
{
    notFound;
}
/div>
    < /div>
    < /div>;
{
    user && user ? authenticatedOptions : null;
}
/nav>
    < div;
className = "phone-nav" >
    className;
"topnav" >
    className;
"nav-title-div" >
    href;
"/home" > className;
"nav-name" > myFriends < /p></a >
    xmlns;
"http://www.w3.org/2000/svg";
width = "20";
height = "20";
fill = "white";
className = "bi bi-search";
viewBox = "0 0 16 16";
onClick = {}();
setOpenModal(!openModal);
 >
    d;
"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" /  >
    /svg>
    < /div>
    < a;
href = "/";
className = "icon";
onClick = {}(e);
myFunction(e);
 >
    className;
"fa fa-bars" > /i>
    < /a>
    < /div>
    < div;
id = "myLinks" >
    { user } && user ? authenticatedOptions : null;
/div>
    < /div>
    < react_modal_1.default;
isOpen = { openModal };
className = "modal-search" >
    className;
"back-errow" >
    xmlns;
"http://www.w3.org/2000/svg";
width = "30";
height = "30";
fill = "currentColor";
className = "bi bi-arrow-left-circle";
viewBox = "0 0 16 16";
onClick = { handleClick } >
    d;
"M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-4.5-.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z" /  >
    /svg>
    < /div>
    < input;
type = "text";
className = "search-bar";
value = { text };
onChange = { handleChange };
placeholder = "Search For People";
autoFocus /  >
    className;
{
    visibility ? "search-bar-div" : '';
}
 >
    { searchUser } && searchUser.map((user) => to = {} `/search/${user.first_name}${user.last_name}/${user._id}`, key = { user, : ._id } >
    className, "search-thumbnail" >
    {} `${user.first_name} ${user.last_name}`, /p>
    < img, src = { user, : .bio && user.bio.key ? `${s3Url}/${user.bio.key}` : "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" }, alt = { user, : .first_name }, className = "user-search-pic" /  >
    /div>
    < /Link>);
className;
"not-found-div" > { notFound } < /div>
    < /div>
    < /Modal>
    < /div>
    < />;
;
//# sourceMappingURL=Nav.js.map