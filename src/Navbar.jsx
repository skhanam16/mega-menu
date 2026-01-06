
import { FaBars } from "react-icons/fa"
import { useGlobalContext } from "./context"
import NavLinks from "./NavLinks";
import sublinks from './data';

const Navbar = () => {
    const {openSidebar, setPageId} = useGlobalContext();
    const handleSubmenu = (e) => {
      if(!e.target.classList.contains('nav-links')){
        setPageId(null);
      }
    }
  return (
    <nav onMouseOver={handleSubmenu}>
    <div className="nav-center">
        <h3 className="logo">eCommerce</h3>
        <button className="toggle-btn" onClick={openSidebar} ><FaBars /></button>
       <NavLinks />
    </div>
  </nav>
  ) 
}
export default Navbar
