import Nav from "../Nav/Nav";
import "./Layout.css"
export default function Layout({user, children}) {
	return (
		<div>
      <Nav user={user} />
			<div className="layout-div">{children}</div>
		</div>
	);
}