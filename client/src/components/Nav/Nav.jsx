import { NavLink} from "react-router-dom"



const authenticatedOptions = (
  <>
      <NavLink to="/sign-out">Sign Out</NavLink>
  </>
)



export default function Nav(props) {
  return (
    <nav>
      <div>
        <NavLink to="/">friends</NavLink>
        <input type="text" />
        {props.user && <span>Welcome, {props.user.username}</span>}
        {props.user ? authenticatedOptions: null}
      </div>
    </nav>
    
  )
}
