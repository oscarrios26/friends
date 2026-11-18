import "./Nav.css";
import { useState } from "react"
import { NavLink, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useVerifyUserQuery, useLazyGetSearchBarUsersQuery } from "../../app/userApi";
import { s3Url } from "../../config";
import type { User } from "../../app/userApi"
import Modal from "react-modal";
import SignOut from "../SignOut/SignOut";
Modal.setAppElement("#root");

export default function Nav({ resetPass }: { resetPass?: boolean }) {
    const [triggerSearch, { isLoading }] = useLazyGetSearchBarUsersQuery();
    const navigate = useNavigate()

    const { data: user } = useVerifyUserQuery();
    const [searchUser, setSearchUser] = useState<User[]>([])
    const [text, setText] = useState<string>('')
    const [visibility, setVisibility] = useState<boolean>(false)
    const [notFound, setNotFound] = useState<string>('')
    const [parentSearchDiv, setParentSearchDiv] = useState<React.CSSProperties>({})
    const [openModal, setOpenModal] = useState<boolean>(false);



    const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            const userInput = e.target.value
            setText(userInput)
            if (userInput === '') {
                setVisibility(false)
                setSearchUser([])
                setNotFound('')
                setParentSearchDiv({})
            } else {
                const users = []
                const parts = userInput.trim().split(/\s+/)
                const firstName = parts[0] || ''
                const lastName = parts.length > 1 ? parts.slice(1).join(' ') : '';
                const resp = await triggerSearch({ first: firstName }).unwrap();
                if (resp) {
                    users.push(...resp)
                    if (users.length) {
                        setSearchUser(users)
                        setVisibility(true)
                        setParentSearchDiv({
                            border: '5px solid white',
                            borderRadius: '10px 10px 0px 0px'
                        })
                        setNotFound('')
                    }
                    else {
                        setSearchUser([])
                        setNotFound('No results found.')
                        setVisibility(true)
                        setParentSearchDiv({
                            border: '5px solid white',
                            borderRadius: '10px 10px 0px 0px'
                        })
                    }
                }
            }
        } catch (error: unknown) {
        }
    }

    const searchDiv = document.querySelector('.parent-search-div')

    document.addEventListener('click', (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (searchDiv && !searchDiv.contains(target)) {
            setVisibility(false)
            setSearchUser([])
            setText('')
            setNotFound('')
            setParentSearchDiv({})
        }
    })

    function myFunction(e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
        e.preventDefault()
        const x = document.getElementById("myLinks");
        if (x) {
            if (x.style.display === "block") {
                x.style.display = "none";
            } else {
                x.style.display = "block";
            }
        }
    }

    const handleClick = () => {
        setOpenModal(!openModal)
        navigate("/home")
    }

    return (
        <>
            <nav className={resetPass ? "reset-pass-container" : "nav-container"}>
                <div className="home-container">
                    <NavLink to="/home" className={"logo"}>
                        myFriends
                    </NavLink>
                    {user && <div className="parent-search-div" style={parentSearchDiv}>
                        <input type="text" className="search-bar" value={text} onChange={handleChange} />
                        <div className={visibility ? "search-bar-div" : ''}>
                            {searchUser && searchUser.map((user) => (
                                <Link to={`/search/${user.first_name}/${user.last_name}/${user._id}`} key={user._id}>
                                    <div className="search-thumbnail">
                                        <p>{`${user.first_name} ${user.last_name}`}</p>
                                        <img src={user.bio && user.bio.key ? `${s3Url}/${user.bio.key}` : "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"} alt={user.first_name} className="user-search-pic" />
                                    </div>
                                </Link>
                            ))}
                            {notFound}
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
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="white" className="bi bi-search" viewBox="0 0 16 16" onClick={() => setOpenModal(!openModal)}>
                                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                            </svg>
                        </div>
                        <a href="/" className="icon" onClick={(e) => myFunction(e)}>
                            <i className="fa fa-bars"></i>
                        </a>
                    </div>
                    <div id="myLinks">
                        {user && <SignOut />}
                    </div>
                </div>
                <Modal isOpen={openModal} className="modal-search">
                    <div className="back-errow">
                        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-arrow-left-circle" viewBox="0 0 16 16" onClick={handleClick}>
                            <path d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-4.5-.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z" />
                        </svg>
                    </div>
                    <input type="text" className="search-bar" value={text} onChange={handleChange} placeholder="Search For People" autoFocus />
                    <div className={visibility ? "search-bar-div" : ''}>
                        {searchUser && searchUser.map((user) => (
                            <Link to={`/search/${user.first_name}/${user.last_name}/${user._id}`} key={user._id}>
                                <div className="search-thumbnail">
                                    <p>{`${user.first_name} ${user.last_name}`}</p>
                                    <img src={user.bio && user.bio.key ? `${s3Url}/${user.bio.key}` : "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"} alt={user.first_name} className="user-search-pic" />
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
