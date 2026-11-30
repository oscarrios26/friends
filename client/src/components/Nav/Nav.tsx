import styles from './Nav.module.css';
import { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate, Link } from "react-router-dom";
import { useVerifyUserQuery, useLazyGetSearchBarUsersQuery, type User } from "../../app/userApi";
import { s3Url } from "../../config";
import { BsSearch, BsArrowLeftCircle, BsX } from "react-icons/bs";
import Modal from "react-modal";
import SignOut from "../SignOut/SignOut";
import * as Sentry from "@sentry/react";

Modal.setAppElement("#root");

export default function Nav({ resetPass }: { resetPass?: boolean }) {
    const navigate = useNavigate();
    const searchDivRef = useRef<HTMLDivElement>(null);

    const { data: user } = useVerifyUserQuery();
    const [triggerSearch] = useLazyGetSearchBarUsersQuery();

    const [searchUser, setSearchUser] = useState<User[]>([]);
    const [text, setText] = useState<string>("");
    const [visibility, setVisibility] = useState<boolean>(false);
    const [notFound, setNotFound] = useState<string>("");
    const [openModal, setOpenModal] = useState<boolean>(false);
    const [menuOpen, setMenuOpen] = useState<boolean>(false);

    const clearSearch = () => {
        setVisibility(false);
        setSearchUser([]);
        setText("");
        setNotFound("");
    };

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (searchDivRef.current && !searchDivRef.current.contains(e.target as Node)) {
                clearSearch();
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
                clearSearch();
                return;
            }

            const parts = userInput.trim().split(/\s+/);
            const firstName = parts[0] || "";
            const lastName = parts.length > 1 ? parts.slice(1).join(" ").toLowerCase() : "";

            const resp = await triggerSearch({ first: firstName }).unwrap();
            if (resp) {
                const users = lastName
                    ? resp.filter((u) => u.last_name?.toLowerCase().includes(lastName))
                    : resp;

                setVisibility(true);
                if (users.length) {
                    setSearchUser(users);
                    setNotFound("");
                } else {
                    setSearchUser([]);
                    setNotFound("No results found.");
                }
            }
        } catch (error: unknown) {
            Sentry.captureException(error);
        }
    };

    const toggleMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setMenuOpen((prev) => !prev);
    };

    const handleCloseMobileSearch = () => {
        setOpenModal(false);
        clearSearch();
        navigate("/home");
    };

    return (
        <>
            <nav className={resetPass ? styles["reset-pass-container"] : styles["nav-container"]}>
                <div className={styles["nav-inner"]}>
                    <div className={styles["home-container"]}>
                        <NavLink to="/home" className={styles.logo}>
                            myFriends
                        </NavLink>

                        {user && (
                            <div ref={searchDivRef} className={styles["nav-search-container"]}>
                                <div className={styles["nav-search-box"]}>
                                    <BsSearch className={styles["nav-search-icon"]} size={14} />
                                    <input
                                        type="text"
                                        className={styles["nav-search-input"]}
                                        placeholder="Search people..."
                                        aria-label="Search people"
                                        value={text}
                                        onChange={handleChange}
                                    />
                                    {text && (
                                        <button
                                            type="button"
                                            className={styles["nav-search-clear"]}
                                            onClick={clearSearch}
                                            aria-label="Clear search"
                                        >
                                            <BsX size={18} />
                                        </button>
                                    )}
                                </div>

                                {visibility && (
                                    <div className={styles["nav-search-dropdown"]}>
                                        {searchUser.map((u) => (
                                            <Link
                                                to={`/search/${u.first_name}/${u.last_name}/${u._id}`}
                                                key={u._id}
                                                className={styles["nav-search-item"]}
                                                onClick={clearSearch}
                                            >
                                                <img
                                                    src={
                                                        u.bio?.key
                                                            ? `${s3Url}/${u.bio.key}`
                                                            : `${import.meta.env.VITE_PROFILE_IMAGE}`
                                                    }
                                                    alt={u.first_name}
                                                    className={styles["nav-search-avatar"]}
                                                />
                                                <span className={styles["nav-search-name"]}>{`${u.first_name} ${u.last_name}`}</span>
                                            </Link>
                                        ))}
                                        {notFound && <p className={styles["nav-search-empty"]}>{notFound}</p>}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {user && (
                        <div className={styles["nav-actions"]}>
                            <SignOut />
                        </div>
                    )}
                </div>
            </nav>
            <header className={styles["phone-nav"]}>
                <div className={styles.topnav}>
                    <div className={styles["nav-title-div"]}>
                        <Link to="/home" className={styles["nav-name-link"]}>
                            <p className={styles["nav-name"]}>myFriends</p>
                        </Link>

                        <div className={styles["phone-nav-icons"]}>
                            {user && (
                                <button
                                    type="button"
                                    className={styles["search-icon-btn"]}
                                    aria-label="Open search"
                                    onClick={() => setOpenModal(true)}
                                >
                                    <BsSearch size={19} color="white" />
                                </button>
                            )}
                            <button
                                type="button"
                                className={styles["hamburger-btn"]}
                                aria-label="Toggle menu"
                                onClick={toggleMenu}
                            >
                                <i className="fa fa-bars"></i>
                            </button>
                        </div>
                    </div>

                    {menuOpen && (
                        <div id="myLinks" className={styles["phone-dropdown-menu"]}>
                            {user && <SignOut />}
                        </div>
                    )}
                </div>

                <Modal isOpen={openModal} className={styles["modal-search"]} overlayClassName={styles["modal-search-overlay"]}>
                    <div className={styles["back-errow"]}>
                        <button
                            type="button"
                            className={styles["back-btn"]}
                            onClick={handleCloseMobileSearch}
                            aria-label="Go back"
                        >
                            <BsArrowLeftCircle size={28} color="#001859" />
                        </button>
                        <input
                            type="text"
                            className={styles["mobile-search-input"]}
                            value={text}
                            aria-label="Search people"
                            onChange={handleChange}
                            placeholder="Search for people..."
                            autoFocus
                        />
                    </div>

                    <div className={styles["mobile-search-results"]}>
                        {searchUser.map((u) => (
                            <Link
                                to={`/search/${u.first_name}/${u.last_name}/${u._id}`}
                                key={u._id}
                                className={styles["nav-search-item"]}
                                onClick={() => {
                                    setOpenModal(false);
                                    clearSearch();
                                }}
                            >
                                <img
                                    src={
                                        u.bio?.key
                                            ? `${s3Url}/${u.bio.key}`
                                            : `${import.meta.env.VITE_PROFILE_IMAGE}`
                                    }
                                    alt={u.first_name}
                                    className={styles["nav-search-avatar"]}
                                />
                                <span className={styles["nav-search-name"]}>{`${u.first_name} ${u.last_name}`}</span>
                            </Link>
                        ))}
                        {notFound && <p className={styles["not-found-div"]}>{notFound}</p>}
                    </div>
                </Modal>
            </header>
        </>
    );

}
