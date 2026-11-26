import "./Nav.css";
import { useState, useEffect, useRef } from "react"
import { NavLink, useNavigate, Link } from "react-router-dom";
import { useVerifyUserQuery, useLazyGetSearchBarUsersQuery, type User } from "../../app/userApi";
import { s3Url } from "../../config";
import { BsSearch, BsArrowLeftCircle } from "react-icons/bs";
import Modal from "react-modal";
import SignOut from "../SignOut/SignOut";
import * as Sentry from "@sentry/react";

Modal.setAppElement("#root");

export default function Nav({ resetPass }: { resetPass?: boolean }) {
    const navigate = useNavigate()
    const searchDivRef = useRef<HTMLDivElement>(null);

    const { data: user } = useVerifyUserQuery();
    const [triggerSearch] = useLazyGetSearchBarUsersQuery();



    const [searchUser, setSearchUser] = useState<User[]>([])
    const [text, setText] = useState<string>('')
    const [visibility, setVisibility] = useState<boolean>(false)
    const [notFound, setNotFound] = useState<string>('')
    const [parentSearchDiv, setParentSearchDiv] = useState<React.CSSProperties>({})
    const [openModal, setOpenModal] = useState<boolean>(false);
    const [menuOpen, setMenuOpen] = useState<boolean>(false);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as Node;
            if (searchDivRef.current && !searchDivRef.current.contains(target)) {
                setVisibility(false);
                setSearchUser([]);
                setText("");
                setNotFound("");
                setParentSearchDiv({});
            }
        };

        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);




    const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            const userInput = e.target.value;
            setText(userInput);

            if (userInput.trim() === "") {
                setVisibility(false);
                setSearchUser([]);
                setNotFound("");
                setParentSearchDiv({});
            } else {
                const parts = userInput.trim().split(/\s+/);
                const firstName = parts[0] || "";
                const lastName = parts.length > 1 ? parts.slice(1).join(" ").toLowerCase() : "";

                const resp = await triggerSearch({ first: firstName }).unwrap();
                if (resp) {
                    const users = lastName ? resp.filter((user) => user.last_name?.toLowerCase().includes(lastName)) : resp;
                    setVisibility(true);
                    setParentSearchDiv({
                        border: "5px solid white",
                        borderRadius: "10px 10px 0px 0px",
                    });
                    if (users.length) {
                        setSearchUser(users);
                        setNotFound("");
                    } else {
                        setSearchUser([]);
                        setNotFound("No results found.");
                    }
                }
            }
        } catch (error: unknown) {
            Sentry.captureException(error);
        }
    };



    const toggleMenu = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        setMenuOpen((prev) => !prev);
    };

    const handleClick = () => {
        setOpenModal((prev) => !prev)
        navigate("/home")
    }

    return (
        <>
            <nav className={resetPass ? "reset-pass-container" : "nav-container"}>
                <div className="home-container">
                    <NavLink to="/home" className={"logo"}>
                        myFriends
                    </NavLink>
                    {user &&
                        <div ref={searchDivRef} className="parent-search-div" style={parentSearchDiv}>
                            <div className="search-wrapper">
                                <input
                                    type="text"
                                    className="search-bar"
                                    aria-label="search bar"
                                    value={text}
                                    onChange={handleChange}
                                />
                                {visibility && (
                                    <div className="search-bar-div">
                                        {searchUser?.map((user) => (
                                            <Link
                                                to={`/search/${user.first_name}/${user.last_name}/${user._id}`}
                                                key={user._id}
                                            >
                                                <div className="search-thumbnail">
                                                    <p>{`${user.first_name} ${user.last_name}`}</p>
                                                    <img
                                                        src={
                                                            user.bio?.key
                                                                ? `${s3Url}/${user.bio.key}`
                                                                : `${import.meta.env.VITE_PROFILE_IMAGE}`
                                                        }
                                                        alt={user.first_name}
                                                        className="user-search-pic"
                                                    />
                                                </div>
                                            </Link>
                                        ))}
                                        {notFound}
                                    </div>
                                )}
                            </div>

                        </div>}
                </div>
                {user && <div className="sign-out-div"> <SignOut /> </div>}
            </nav>

            <div className="phone-nav">
                <div className="topnav">
                    <div>
                        <div className="nav-title-div">
                            <a href="/home"><p className="nav-name">myFriends</p></a>
                            <button
                                type="button"
                                className="search-icon-btn"
                                aria-label="Open search"
                                onClick={() => setOpenModal((prev) => !prev)}
                            >
                                <BsSearch size={20} color="white" />
                            </button>

                        </div>
                        <a href="/" className="icon" onClick={toggleMenu}>
                            <i className="fa fa-bars"></i>
                        </a>
                    </div>
                    <div id="myLinks" style={{ display: menuOpen ? "block" : "none" }}>
                        {user && <SignOut />}
                    </div>
                </div>
                <Modal isOpen={openModal} className="modal-search">
                    <div className="back-errow">
                        <button type="button" className="back-btn" onClick={handleClick} aria-label="Go back">
                            <BsArrowLeftCircle size={30} />
                        </button>
                    </div>
                    <input type="text" className="search-bar" value={text} aria-label="search bar" onChange={handleChange} placeholder="Search For People" autoFocus />
                    <div className={visibility ? "search-bar-div" : ''}>
                        {searchUser && searchUser.map((user) => (
                            <Link to={`/search/${user.first_name}/${user.last_name}/${user._id}`} key={user._id}>
                                <div className="search-thumbnail">
                                    <p>{`${user.first_name} ${user.last_name}`}</p>
                                    <img src={user.bio && user.bio.key ? `${s3Url}/${user.bio.key}` : `${import.meta.env.VITE_PROFILE_IMAGE}`} alt={user.first_name} className="user-search-pic" />
                                </div>
                            </Link>
                        ))}
                        <div className="not-found-div">{notFound}</div>
                    </div>
                </Modal>
            </div>
        </>
    );
}
