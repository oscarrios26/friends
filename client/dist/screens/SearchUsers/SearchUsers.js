"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = SearchUsers;
require("./SearchUsers.css");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const react_router_dom_2 = require("react-router-dom");
const users_1 = require("../../services/users");
const apiConfig_1 = require("../../services/apiConfig");
const react_loader_spinner_1 = require("react-loader-spinner");
const Layout_1 = __importDefault(require("../../components/Layout/Layout"));
function SearchUsers({ user, setRerender }) {
    const [users, setUsers] = (0, react_1.useState)([]);
    const [loading, setLoading] = (0, react_1.useState)(false);
    const routerParams = (0, react_router_dom_2.useParams)();
    const s3Url = process.env.REACT_APP_WS_PREFIX;
    (0, react_1.useEffect)(() => {
        if (user.id) {
            const fetchUsers = async () => {
                try {
                    const searchResults = await (0, users_1.getSearchUsers)(routerParams.first, routerParams.last);
                    for (let j = 0; j < searchResults.length; j++) {
                        if (searchResults[j].followed && searchResults[j].followed.some(followed => followed.userId === user.id)) {
                            searchResults[j].followingStatus = true;
                        }
                    }
                    setUsers(searchResults);
                }
                catch (error) {
                    await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
                }
            };
            fetchUsers();
        }
    }, [routerParams.name, routerParams.userId, user, routerParams.first, routerParams.last]);
    const handleClick = async (usr, e) => {
        try {
            setLoading(true);
            const friend = {
                first_name: usr.first_name,
                last_name: usr.last_name,
                profile_pic: usr.bio && usr.bio.key,
                userId: usr._id
            };
            const resp = await Promise.all([(0, users_1.updateFollowing)(user.id, friend), (0, users_1.updateFollowed)(usr._id, {
                    first_name: user.first_name,
                    last_name: user.last_name,
                    profile_pic: user.bio && user.bio.key,
                    userId: user.id
                })]);
            if (resp) {
                setLoading(false);
                setRerender((prev) => !prev);
            }
        }
        catch (error) {
            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
        }
    };
    return user = { user } >
        className;
    "parent-search" >
        className;
    "search-container" >
        { users, : .map(user => className = "search-users-div", key = { user, : ._id } >
                {}
                <  >
                className, "user-avatar" >
                {
                    user, : .bio && user.bio.key ?
                        src : 
                }, {} `${s3Url}/${user.bio.key}`) };
    alt = "avatar";
    className = "user-picture" /  >
    ;
    src;
    {
        `https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png`;
    }
    alt = "avatar";
    className = "user-picture" /  >
    ;
}
to;
{
    `/profile/${user._id}`;
}
 >
    className;
"search-username" > {} `${user.first_name} ${user.last_name}`;
/p>
    < /Link>
    < /div>
    < div;
className = "btn-div" >
    {
        user, : .followingStatus ?
            className : , "folowing-btn": disabled > Following < /button>
    }
    < button;
className = "add-friend-btn";
onClick = {}(e);
handleClick(user, e);
 > {} /  >
;
"Add friend";
/button>;
/div>
    < />;
/div>;
/div>
    < /div>
    < /Layout>;
//# sourceMappingURL=SearchUsers.js.map