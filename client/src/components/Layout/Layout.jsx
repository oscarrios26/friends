import Nav from "../Nav/Nav";

export default function Layout({user, children}) {
	return (
		<div>
      <Nav user={user} />
			<div>{children}</div>
		</div>
	);
}