import Nav from "../Nav/Nav";
import "./Layout.css";
export default function Layout({user, children}) {
	return (
		<div>
			<Nav user={user} classnam />
			<div>{children}</div>
		</div>
	);
}
