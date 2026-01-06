import { useGlobalContext } from './context';
import sublinks from './data';

const NavLinks = () => {
    const {setPageId} =useGlobalContext()
  return <div className="nav-links">
    {sublinks.map((item) => {
        // console.log(item);
        const {pageId, page} = item;
        return <button key={pageId} className='nav-link' 
        onMouseMove={() => setPageId(pageId)}>
{page}
        </button>
    })}
  </div>
  
}
export default NavLinks