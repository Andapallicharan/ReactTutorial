import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "./Navbar.css";
const Services = () => {
  let Navigate = useNavigate();
  let handleNavigate = () => {
    Navigate(-1)};
  return (<div>
      <h1>Services</h1>
      <NavLink to="/services/web">Web</NavLink>
      <NavLink to="/services/appdev">AppDev</NavLink>
      <Outlet />
      <button onClick={handleNavigate}>Go back</button>
    </div>)};
export default Services;
