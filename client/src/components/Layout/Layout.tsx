import type { User } from "../../App";
import Nav from "../Nav/Nav";

interface LayoutProps {
  user: User | null;
  children: React.ReactNode;
  setRerender: React.Dispatch<React.SetStateAction<boolean>>;
}
export default function Layout({ user, children, setRerender }: LayoutProps) {
  return (
    <div>
      <Nav user={user} setRerender={setRerender} />
      <div className="layout-div">{children}</div>
    </div>
  );
}