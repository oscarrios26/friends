import type { User } from "../../App";
import Nav from "../Nav/Nav";

interface LayoutProps {
  user: User | null;
  children: React.ReactNode;
  setRerender: React.Dispatch<React.SetStateAction<boolean>>;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  resetNavCss?: boolean | undefined
}
export default function Layout({ user, setUser, children, setRerender, resetNavCss }: LayoutProps) {
  return (
    <div>
      <Nav user={user} setUser={setUser} setRerender={setRerender} resetNavCss={resetNavCss} />
      <div className="layout-div">{children}</div>
    </div>
  );
}