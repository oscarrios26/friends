import Nav from "../Nav/Nav";

interface LayoutProps {
    children: React.ReactNode;
    resetPass?: boolean;
}
export default function Layout({ children, resetPass = false }: LayoutProps) {
    return (
        <div>
            <Nav resetPass={resetPass} />
            <div className="layout-div">{children}</div>
        </div>
    );
}