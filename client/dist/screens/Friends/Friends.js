"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Friends;
require("./Friends.css");
const react_router_dom_1 = require("react-router-dom");
const react_1 = require("react");
const users_1 = require("../../services/users");
const apiConfig_1 = require("../../services/apiConfig");
const Layout_1 = __importDefault(require("../../components/Layout/Layout"));
function Friends({ user }) {
    const [friends, setFriends] = (0, react_1.useState)([]);
    const [trigger, setTrigger] = (0, react_1.useState)(false);
    const routerParams = (0, react_router_dom_1.useParams)();
    const s3Url = process.env.REACT_APP_WS_PREFIX;
    (0, react_1.useEffect)(() => {
        const fetchUsers = async () => {
            try {
                const friends = await (0, users_1.getUserFriends)(routerParams.userId);
                setFriends(friends.following);
                setTrigger(true);
            }
            catch (error) {
                await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
            }
        };
        fetchUsers();
    }, [routerParams.userId, user]);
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
            trigger, friends, : .length ?
                className : , 'p-friends':  > No
        } / h1 >
    ;
    friends.map((friend) => (friend && friend.profile_pic ?
        to : ) = {} `/profile/${friend.userId}`);
}
style = {};
{
    textDecoration: 'none';
}
key = { friend, : ._id } >
    className;
'friend-div' >
    src;
{
    `${s3Url}/${friend.profile_pic}`;
}
alt = 'avatar';
className = 'user-friends' /  >
    className;
'picture-name' > className;
'friend-name' > {} `${friend.first_name} ${friend.last_name}`;
/p></div >
    /div>
    < /Link>;
to;
{
    `/profile/${friend.userId}`;
}
style = {};
{
    textDecoration: 'none';
}
key = { friend, : ._id } >
    className;
'friend-div' >
    src;
"https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png";
alt = "avatar";
className = 'user-friends'
    /  >
    className;
'picture-name' > className;
'friend-name' > {} `${friend.first_name} ${friend.last_name}`;
/p> </div >
    /div>
    < /Link>;
'';
/div>
    < /div>
    < /Layout>;
//# sourceMappingURL=Friends.js.map