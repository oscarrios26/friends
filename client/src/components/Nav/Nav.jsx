import { NavLink} from "react-router-dom"
import "./Nav.css"


const authenticatedOptions = (
  <>
      <NavLink to="/sign-out" className="sign-out">Sign Out</NavLink>
  </>
)



export default function Nav(props) {
  return (
    <nav>
      
        <NavLink to="/" className="logo">friends</NavLink>
        <input type="text" className="searchbar"/>
        {props.user ? authenticatedOptions: null}
  
    </nav>
    
  )
}
