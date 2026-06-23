"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = SignUp;
require("./SignUp.css");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const users_1 = require("../../services/users");
const apiConfig_1 = require("../../services/apiConfig");
const react_loader_spinner_1 = require("react-loader-spinner");
const fa_1 = require("react-icons/fa");
function SignUp({ setUser, setRerender }) {
    const navigate = (0, react_router_dom_1.useNavigate)();
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [showPassword, setShowPassword] = (0, react_1.useState)(false);
    const [credentials, setCredentials] = (0, react_1.useState)({
        first_name: "",
        last_name: "",
        birthday: "",
        email: "",
        password: "",
        confirmPassword: "",
        isError: false,
        errorMsg: "",
    });
    const handleChange = (e) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value,
        });
    };
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };
    const onSignUp = async (event) => {
        event.preventDefault();
        const date = new Date();
        const year = date.getFullYear();
        const minimumYear = year - 13;
        const birthdayYear = credentials.birthday.slice(0, 4);
        try {
            if (credentials.password === credentials.confirmPassword) {
                if (+birthdayYear <= minimumYear) {
                    if (credentials.email.includes('@') && credentials.email.includes('.', credentials.email.length - 4)) {
                        setLoading(true);
                        const payload = await (0, users_1.signUp)(credentials);
                        if (payload) {
                            // let defaultUser = await getUser("6927b2bd36fde6b8d0dd2927")    ///use this for development
                            let defaultUser = await (0, users_1.getUser)("68ade49477cbf8b63f85f324");
                            const user = {
                                first_name: defaultUser.first_name,
                                last_name: defaultUser.last_name,
                                profile_pic: defaultUser.bio && defaultUser.bio.key,
                                userId: defaultUser._id
                            };
                            const resp = await Promise.all([(0, users_1.updateFollowing)(payload.id, user), (0, users_1.updateFollowed)(defaultUser._id, {
                                    first_name: credentials.first_name,
                                    last_name: credentials.last_name,
                                    userId: payload.id
                                })]);
                            if (resp) {
                                setUser(payload);
                                setLoading(false);
                                setRerender(prev => !prev);
                                navigate("/home");
                            }
                        }
                        else {
                            setLoading(true);
                            setCredentials({
                                isError: true,
                                errorMsg: "This email address has been taken. Do you already have an account?",
                                first_name: "",
                                last_name: "",
                                birthday: "",
                                email: "",
                                password: "",
                                confirmPassword: "",
                            });
                            setLoading(false);
                        }
                    }
                    else {
                        setLoading(true);
                        setCredentials({
                            isError: true,
                            errorMsg: "Please enter a valid email address.",
                            first_name: "",
                            last_name: "",
                            birthday: "",
                            email: "",
                            password: "",
                            confirmPassword: "",
                        });
                        setLoading(false);
                    }
                }
                else {
                    setLoading(true);
                    setCredentials({
                        isError: true,
                        errorMsg: "You need to be at least 13 years old to create an account. ",
                        first_name: "",
                        last_name: "",
                        birthday: "",
                        email: "",
                        password: "",
                        confirmPassword: "",
                    });
                    setLoading(false);
                }
            }
            else {
                setLoading(true);
                setCredentials({
                    isError: true,
                    errorMsg: "Password don't match. ",
                    first_name: "",
                    last_name: "",
                    birthday: "",
                    email: "",
                    password: "",
                    confirmPassword: "",
                });
                setLoading(false);
            }
        }
        catch (error) {
            await (0, apiConfig_1.errorLog)({ error_message: `An error occurred: ${error.message}`, user_id: `sign-up-error ${credentials.email}` });
        }
    };
    return className = "sign-up-container" >
        className;
    "form-container" >
        className;
    "sign-up-title" > Sign;
    up < /span>
        < div;
    className = "credentials-error" >
        { credentials, : .isError === true ? { credentials, : .errorMsg } < /p> : "" :  }
        < /div>
        < form;
    className = "form-sign-up";
    onSubmit = { onSignUp } >
        type;
    "text";
    placeholder = "First Name";
    className = "sign-up-text";
    value = { credentials, : .first_name };
    name = "first_name";
    required;
    onChange = { handleChange }
        /  >
        type;
    "text";
    placeholder = "Last Name";
    className = "sign-up-text";
    value = { credentials, : .last_name };
    name = "last_name";
    required;
    onChange = { handleChange }
        /  >
        type;
    "email";
    placeholder = "Email";
    className = "sign-up-text";
    value = { credentials, : .email };
    name = "email";
    required;
    size = "30";
    onChange = { handleChange }
        /  >
        className;
    "password-div" >
        type;
    {
        showPassword ? 'text' : 'password';
    }
    placeholder = "Password";
    className = "sign-up-text";
    value = { credentials, : .password };
    name = "password";
    required;
    pattern = "(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}";
    title = "Must contain at least one number and one uppercase and lowercase letter, and at least 8 or more characters";
    onChange = { handleChange }
        /  >
        className;
    "password-span";
    onClick = { togglePasswordVisibility }
        >
            {} /  > ;
    />;
}
/span>
    < /div>
    < input;
type = { showPassword, 'text': 'password' };
placeholder = "Confirm Password";
className = "sign-up-text";
value = { credentials, : .confirmPassword };
name = "confirmPassword";
required;
pattern = "(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}";
title = "Must contain at least one number and one uppercase and lowercase letter, and at least 8 or more characters";
onChange = { handleChange }
    /  >
    type;
"date";
placeholder = "Birthday";
className = "input-date";
value = { credentials, : .birthday };
name = "birthday";
required;
onChange = { handleChange }
    /  >
    className;
"sign-up-btn" > {} /  >
;
"Submit";
/button>
    < /form>
    < div;
className = "sign-in-div" >
    Aready;
have;
an;
account ? to : ;
{
    "/";
}
className = "log-in-link" > Log in /Link>
    < /div>
    < /div>
    < /div>;
;
//# sourceMappingURL=SignUp.js.map