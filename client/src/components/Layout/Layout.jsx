import Nav from "../Nav/Nav";

export default function Layout({user, children}) {
	return (
		<div>
      <Nav user={user} />
			<div>{children}</div>
		</div>
	);
}

//  When i get to query selectors remember i can use them here and change to display flex and flex-direction columb.