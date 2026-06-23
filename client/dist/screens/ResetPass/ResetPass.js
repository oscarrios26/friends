"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ResetPass;
require("./ResetPass.css");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const users_1 = require("../../services/users");
const apiConfig_1 = require("../../services/apiConfig");
function ResetPass() {
    const { token, userId } = (0, react_router_dom_1.useParams)();
    const navigate = (0, react_router_dom_1.useNavigate)();
    const [password, setPassword] = (0, react_1.useState)('');
    const [confirmPassword, setConfirmPassword] = (0, react_1.useState)('');
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [expired, setExpired] = (0, react_1.useState)(true);
    const [errorMsg, setErrorMsg] = (0, react_1.useState)('');
    (0, react_1.useEffect)(() => {
        const verification = async () => {
            try {
                const auth = await (0, users_1.verifyLink)(userId, token);
                if (auth === false) {
                    setLoading(false);
                    setExpired(true);
                }
                else if (auth === true) {
                    setLoading(false);
                    setExpired(false);
                }
            }
            catch (error) {
                await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: userId });
                setLoading(false);
                setExpired(true);
            }
        };
        verification();
    }, [userId, token]);
    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            if (password === confirmPassword) {
                const resp = await (0, users_1.updatePassword)(userId, { password: password });
                if (resp) {
                    navigate("/");
                }
                else {
                    setExpired(true);
                }
            }
            else if (password !== confirmPassword) {
                setErrorMsg("Password don't match");
            }
        }
        catch (error) {
            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: userId });
        }
    };
    return className = "parent-div" >
        {
            loading, "": expired
                ?
                    className : , "expired-msg reset-pass":  >
                Link
        } / div >
    ;
    action;
    "POST";
    onSubmit = { handleSubmit } >
        className;
    "reset-pass" >
        className;
    "error-div" > { errorMsg } < /div>
        < p;
    className = "p-reset-pass" > Reset;
    Password < /p>
        < input;
    type = "text";
    className = "reset-pass-text";
    placeholder = "New Password";
    minlength = "10";
    value = { password };
    onChange = {}(e);
    setPassword(e.target.value);
}
/>
    < input;
type = "text";
className = "reset-pass-text";
placeholder = "Confirm Password";
minlength = "10";
value = { confirmPassword };
onChange = {}(e);
setConfirmPassword(e.target.value);
/>
    < button;
className = "btn-reset" > Submit < /button>
    < /div>
    < /form>;
/div>;
;
//# sourceMappingURL=ResetPass.js.map