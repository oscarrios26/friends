import type { User } from "../../App";
import Nav from "../Nav/Nav";

interface LayoutProps {
  user: User | null;
  children: React.ReactNode;
}
export default function Layout({ user, children }: LayoutProps) {
  return (
    <div>
      <Nav user={user} />
      <div className="layout-div">{children}</div>
    </div>
  );
}