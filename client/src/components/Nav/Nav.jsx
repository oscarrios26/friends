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

export default function Nav(user) {
  const [users, setUsers] = useState([])
  const [searchUser, setSearchUser] = useState([])
  const [text, setText] = useState('')
  const [visibility, setVisibility] = useState(false)
  const [notFound, setNotFound] = useState('')
  const [parentSearchDiv, setParentSearchDiv] = useState({})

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
          let filteredUsers = users.filter(user => user.first_name.toLowerCase().startsWith(userInput))
          if (filteredUsers.length >=1) {
            setSearchUser(filteredUsers)
            setVisibility(true)
            setParentSearchDiv({
              border: '5px solid white'
            })
          }
          else {
             setSearchUser([])
            setNotFound('No results found.')
            setVisibility(true)
            setParentSearchDiv({
              border: '5px solid white'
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
						friends
        </NavLink>
        <div className="parent-search-div" style={parentSearchDiv}>
          <input type="text" className="searchbar" value={text} onChange={handleChange} />
          <div className={visibility ? "search-bar-div": ''}>
            {
              searchUser &&  searchUser.map((user) => (
            <Link to={`/search/${user.first_name}/${user._id}`}><p>{`${user.first_name} ${user.last_name}`}</p></Link>
              ))
                
               
            }
            {notFound} 
          </div>
          </div>
				</div>
				{user ? authenticatedOptions : null}
		</nav>
	);
}
