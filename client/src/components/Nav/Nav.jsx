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
  const [suggestionCss, setSuggestionCss] = useState({})
  const [title, setTitle] = useState({})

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
    let filteredUsers = users.filter(user => user.first_name.toLowerCase().startsWith(userInput))
    setSearchUser(filteredUsers)
  }

   const handleClick = () => {
    setSuggestionCss({
      backgroundColor: 'white',
      boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px',
      height: '350px',
      width: '209px',
      position: 'absolute',
      marginTop: '340px',
      marginLeft: '35px',
      borderRadius: '5px 5px 10px 10px',
      display: 'flex',
      flexDirection: 'column',
      
    })
     setTitle({
      marginLeft: '-90px'
    })
   }

	return (
		<nav className="nav-container">
				<div className="home-container">
					<NavLink to="/home" className="logo" style={title}>
						friends
					</NavLink>
					<div className="suggestions" onClick={handleClick} style={suggestionCss}>
          <input type="text" className="searchbar" onChange={handleChange} />
          {searchUser.map((user) => (
            <Link to={`/search/${user.first_name}/${user._id}`}><p>{`${user.first_name} ${user.last_name}`}</p></Link>
        ))}
      </div>
				</div>
				{user ? authenticatedOptions : null}
		</nav>
	);
}
