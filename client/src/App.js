"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_router_dom_1 = require("react-router-dom");
const react_1 = require("react");
const users_1 = require("./services/users");
const apiConfig_1 = require("./services/apiConfig");
const LogIn_1 = __importDefault(require("./screens/LogIn/LogIn"));
const SignUp_1 = __importDefault(require("./screens/SignUp/SignUp"));
const Home_1 = __importDefault(require("./screens/Home/Home"));
const Profile_1 = __importDefault(require("./screens/Profile/Profile"));
const SearchUsers_1 = __importDefault(require("./screens/SearchUsers/SearchUsers"));
const SignOut_1 = __importDefault(require("./components/SignOut/SignOut"));
const Friends_1 = __importDefault(require("./screens/Friends/Friends"));
const Photos_1 = __importDefault(require("./screens/Photos/Photos"));
const ResetPass_1 = __importDefault(require("./screens/ResetPass/ResetPass"));
function App() {
    const [user, setUser] = (0, react_1.useState)({});
    const [rerender, setRerender] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => {
        const fetchUser = async () => {
            try {
                const payload = await (0, users_1.verifyUser)();
                payload ? setUser(payload) : setUser(null);
            }
            catch (error) {
                await (0, apiConfig_1.errorLog)({ error_message: `An error occurred on verifyUser: ${error.message}` });
            }
        };
        fetchUser();
    }, [rerender]);
    return className = "app" >
        path;
    "/";
    element = {} < LogIn_1.default;
    setUser = { setUser } /  > ;
}
/>
    < react_router_dom_1.Route;
path = "/sign-up";
element = {} < SignUp_1.default;
setUser = { setUser };
setRerender = { setRerender } /  > ;
/>
    < react_router_dom_1.Route;
path = "/home";
element = {} < Home_1.default;
user = { user };
setUser = { setUser };
rerender = { rerender } /  > ;
/>
    < react_router_dom_1.Route;
path = "/profile/:userId";
element = {} < Profile_1.default;
user = { user };
setRerender = { setRerender } /  > ;
/>
    < react_router_dom_1.Route;
path = "/search/:first/:last/:userId";
element = {} < SearchUsers_1.default;
user = { user };
setRerender = { setRerender } /  > ;
/>
    < react_router_dom_1.Route;
path = "/profile/:userId/friends";
element = {} < Friends_1.default;
user = { user } /  > ;
/>
    < react_router_dom_1.Route;
path = "/profile/:userId/photos";
element = {} < Photos_1.default;
user = { user } /  > ;
/>
    < react_router_dom_1.Route;
path = "/sign-out";
element = {} < SignOut_1.default;
setUser = { setUser } /  > ;
/>
    < react_router_dom_1.Route;
path = "/reset-password/:userId/:token";
element = {} < ResetPass_1.default /  > ;
/>
    < /Routes>
    < /div>;
;
exports.default = App;
//# sourceMappingURL=App.js.map