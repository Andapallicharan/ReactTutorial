import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";
const NavBar = () => {
  return (<nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/contact">Contact</NavLink>
      <NavLink to="/services">Services</NavLink>
      <NavLink to="/products/1">Products 1</NavLink>
      <NavLink to="/products/2">Products 2</NavLink>
      <NavLink to="/products/3">Products 3</NavLink>
    </nav>)};
// <Link to="/">Home</Link>
export default NavBar;
