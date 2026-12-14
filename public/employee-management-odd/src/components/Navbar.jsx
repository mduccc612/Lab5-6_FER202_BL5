import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <Link className="brand" to="/">Employee System</Link>
      <nav><Link to="/">Home Directory</Link></nav>
    </header>
  );
}