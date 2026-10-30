import Nav from "../Nav/Nav";

interface LayoutProps {
    children: React.ReactNode;
}
export default function Layout({ children }: LayoutProps) {
    return (
        <div>
            <Nav />
            <div className="layout-div">{children}</div>
        </div>
    );
}