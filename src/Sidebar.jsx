import { FaTimes } from "react-icons/fa";
import { useGlobalContext } from "./context";
import sublinks from './data';


const Sidebar = () => {
  const {isSidebarOpen, closeSidebar} =useGlobalContext();
  return <aside className={isSidebarOpen ? 'sidebar show-sidebar' :'sidebar'}>
<div className="sidebar-container">
  <button className="close-btn" onClick={closeSidebar}><FaTimes /></button>
      <div className="sidebar-links">{sublinks.map((item) => {
          // console.log(item);
          const {links, page, pageId} =  item;
          return <article key={pageId}>
            <h3>{page.charAt(0).toUpperCase() + page.slice(1)}</h3>
            <div className="sidebar-sublinks">
              {links.map((link) => {
                const {icon, id, label, url} = link;
                return <a key={id} href={url}> {icon} 
                {label}</a>
              })}
            </div>
          </article>;
        })}
      </div>
  </div>
  </aside>

}
export default Sidebar