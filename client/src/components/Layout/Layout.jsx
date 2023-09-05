import Nav from "../Nav/Nav"

export default function Layout(props) {
  return (
    <div>
      <Nav user={props.user} />
      <div>{props.children}</div>
    </div>
  )
}
