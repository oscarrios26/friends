import { NavLink } from "react-router-dom";
import "./Nav.css";

const authenticatedOptions = (
	<NavLink to="/sign-out" className="sign-out">
		Sign Out
	</NavLink>
);

export default function Nav(props) {
	return (
		<nav>
			<div className="nav-container">
				<div className="nav-flex">
					<NavLink to="/home" className="logo">
						friends
					</NavLink>
					<input type="text" className="searchbar" />
				</div>
				{props.user ? authenticatedOptions : null}
			</div>
		</nav>
	);
}
