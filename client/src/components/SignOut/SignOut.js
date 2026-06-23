"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = SignOut;
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
function SignOut({ setUser }) {
    const navigate = (0, react_router_dom_1.useNavigate)();
    (0, react_1.useEffect)(() => {
        const signOutUser = () => {
            localStorage.removeItem("token");
            setUser(null);
            navigate("/");
        };
        signOutUser();
    }, [setUser, navigate]);
    return null;
}
//# sourceMappingURL=SignOut.js.map