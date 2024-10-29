import { NavLink } from "react-router-dom";
import "./Nav.css";
import { getUsers } from "../../services/users"
import { useState, useEffect } from "react"
import { Link } from "react-router-dom";

const authenticatedOptions = (
	<NavLink to="/sign-out" className="sign-out">
		Sign Out
	</NavLink>
);

export default function Nav({user}) {
  const [users, setUsers] = useState([])
  const [searchUser, setSearchUser] = useState([])
  const [text, setText] = useState('')
  const [visibility, setVisibility] = useState(false)
  const [notFound, setNotFound] = useState('')
  const [parentSearchDiv, setParentSearchDiv] = useState({})

  const s3Url = process.env.REACT_APP_WS_PREFIX
  
    useEffect(() => {
    const fetchUsers = async () => {
      try {
        const users = await getUsers()
        setUsers(users)
      } catch (error) {
        throw error
      }
    }
    fetchUsers()
  }, [])
  
  const handleChange = (e) => {
    let userInput = e.target.value.toLowerCase()
    setText(userInput)
        if (userInput === '') {
          setVisibility(false)
          setSearchUser([])
          setNotFound('')
          setParentSearchDiv({})
        } else {
          let filteredUsers = users.filter(user => (
            `${user.first_name} ${user.last_name}`.toLowerCase().startsWith(userInput)
          ))
          filteredUsers.forEach((user) => {
            if (user._id === user.id) {
              console.log('yes')
            }
          })
          if (filteredUsers.length) {
            setSearchUser(filteredUsers)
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

  let searchDiv = document.querySelector('.parent-search-div')

  document.addEventListener('click', (e) => {
    if (e.target.nodeName !== searchDiv) {
      setVisibility(false)
      setSearchUser([])
      setText('')
      setNotFound('')
      setParentSearchDiv({})
    }
  })

	return (
		<nav className="nav-container">
				<div className="home-container">
					<NavLink to="/home" className="logo">
						myFriends
        </NavLink>
        <div className="parent-search-div" style={parentSearchDiv}>
          <textarea
            value={text}
            onChange={handleChange}
            className="searchbar"
          />
          {/* <input type="text" className="searchbar" value={text} onChange={handleChange} /> */}
          <div className={visibility ? "search-bar-div": ''}>
            {
              searchUser && searchUser.map((user) => (
                <Link to={`/search/${user.first_name}${user.last_name}/${user._id}`}>
                <div className="search-thumbnail">
                <p>{`${user.first_name} ${user.last_name}`}</p>
                  <img src={user.bio && user.bio.key ? `${s3Url}/${user.bio.key}`:"https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"} alt={user.first_name} className="user-search-pic" />
                </div>
                </Link>
              ))
            }
            {notFound} 
          </div>
          </div>
				</div>
				{user && user ? authenticatedOptions : null}
		</nav>
	);
}
