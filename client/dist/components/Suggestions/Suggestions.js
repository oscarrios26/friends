"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Suggestions;
require("./Suggestions.css");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const users_1 = require("../../services/users");
const apiConfig_1 = require("../../services/apiConfig");
function Suggestions({ user }) {
    const s3Url = process.env.REACT_APP_WS_PREFIX;
    const [userList, setUserList] = (0, react_1.useState)([]);
    const [loading, setLoading] = (0, react_1.useState)(true);
    (0, react_1.useEffect)(() => {
        if (user) {
            const fetchPosts = async () => {
                try {
                    const suggestions = await (0, users_1.getUserSuggestions)();
                    const userIndex = suggestions.findIndex((e) => e._id === user);
                    suggestions.splice(userIndex, 1);
                    setUserList(suggestions);
                    setLoading(false);
                }
                catch (error) {
                    await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: user.id });
                }
            };
            fetchPosts();
        }
    }, [user]);
    return className = "friends-div" >
        className;
    "suggestion-p" > Friend;
    Suggestionss < /div>
        < div;
    className = "suggestion-users-profile" >
        {} < /div> :;
    userList.map(user => to = {} `/profile/${user._id}`);
}
className = "users-links";
key = { user, : ._id } >
    className;
"users-div" >
    { user, : .bio && user.bio.key ? src :  };
{
    `${s3Url}/${user.bio.key}`;
}
alt = { user, : .first_name };
className = "users-pics" /  > ;
src;
"https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png";
alt = { user, : .first_name };
className = "users-pics" /  > ;
className;
"user-names" > {} `${user.first_name} ${user.last_name}`;
/div>
    < /div>
    < /Link>;
/div>
    < /div>;
//# sourceMappingURL=Suggestions.js.map