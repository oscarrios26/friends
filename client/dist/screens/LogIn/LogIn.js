"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = LogIn;
require("./LogIn.css");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const users_1 = require("../../services/users");
const apiConfig_1 = require("../../services/apiConfig");
const react_loader_spinner_1 = require("react-loader-spinner");
const fa_1 = require("react-icons/fa");
const react_modal_1 = __importDefault(require("react-modal"));
react_modal_1.default.setAppElement("#root");
function LogIn({ setUser }) {
    const navigate = (0, react_router_dom_1.useNavigate)();
    const verificationRef = (0, react_1.useRef)(null);
    const divRef = (0, react_1.useRef)(null);
    const [modal, setModal] = (0, react_1.useState)(false);
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [email, setEmail] = (0, react_1.useState)('');
    const [showPassword, setShowPassword] = (0, react_1.useState)(false);
    const [credentials, setCredentials] = (0, react_1.useState)({
        email: '',
        password: '',
        isError: false,
        errorMsg: '',
    });
    (0, react_1.useEffect)(() => {
        const logOut = () => {
            localStorage.removeItem("token");
        };
        logOut();
    }, []);
    const handleChange = (event) => {
        setCredentials({
            ...credentials,
            [event.target.name]: event.target.value,
        });
    };
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };
    const onSignIn = async (event) => {
        event.preventDefault();
        try {
            setLoading(true);
            const payload = await (0, users_1.signIn)(credentials);
            if (payload) {
                setUser(payload);
                navigate("/home");
                setLoading(false);
            }
            else {
                setLoading(true);
                setCredentials({
                    isError: true,
                    errorMsg: 'Invalid Credentials',
                    email: '',
                    password: '',
                });
                setLoading(false);
            }
        }
        catch (error) {
            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: `log-in-error ${credentials.email}` });
        }
    };
    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            setLoading(true);
            const resp = await (0, users_1.createLink)({ email: email });
            if (resp) {
                setLoading(false);
                verificationRef.current.textContent = "Link Sent";
                divRef.current.remove();
            }
        }
        catch (error) {
            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: `reset-pass-error ${email}` });
        }
    };
    return className = "log-in-container" >
        className;
    "flex-form-container" >
        className;
    "log-in-title" > Log in /span>;
    {
        credentials.isError === true ? className : ;
        "error-msg" > { credentials, : .errorMsg } < /span> : <span className="error-msg"></span > ;
    }
    className;
    "log-in-form";
    onSubmit = { onSignIn } >
        type;
    "email";
    placeholder = "Email";
    className = "sign-in-text";
    value = { credentials, : .email };
    name = "email";
    required;
    onChange = { handleChange }
        /  >
        className;
    "password-div" >
        type;
    {
        showPassword ? 'text' : 'password';
    }
    placeholder = "Password";
    className = "sign-in-text";
    value = { credentials, : .password };
    name = "password";
    required;
    onChange = { handleChange }
        /  >
        className;
    "password-log-in";
    onClick = { togglePasswordVisibility }
        >
            {} /  > ;
    />;
}
/span>
    < /div>
    < button;
className = "log-in-btn" > {} /  >
;
"Log In";
/button>
    < /form>
    < div;
className = "sign-up-div" >
    Don;
't have an account? <Link to={`/sign-up`} className="sign-up-link"> Sign up</Link>
    < /div>
    < p;
className = "forgot-password";
onClick = {}();
setModal(!modal);
 > forgot;
password ? /p>
    < /div>
    < react_modal_1.default : ;
isOpen = { modal };
className = "password-modal";
disableAutoFocus = { true:  } >
    className;
"exit-reset-modal";
onClick = {}();
setModal(!modal);
 > X < /p>
    < p;
className = "reset-pass-p";
ref = { verificationRef } > Reset;
Password < /p>
    < form;
action = "POST";
onSubmit = {}(event);
handleSubmit(event);
 >
    className;
"reset-pass-div";
ref = { divRef } >
    type;
"text";
placeholder = "email";
className = "email-text";
required;
value = { email };
onChange = {}(e);
setEmail(e.target.value);
/>
    < button;
className = "reset-pass-btn" > {} /  >
;
"Submit";
/button>
    < /div>
    < /form>
    < /Modal>
    < /div>;
;
//# sourceMappingURL=LogIn.js.map