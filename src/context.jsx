import { createContext, useContext, useState } from "react";

const AppContext = createContext();

const AppProvider = ({children}) => {
    const [isSidebarOpen, setIsSidebarOpen] =useState(false);
    const [pageId, setPageId] = useState(null);

    const openSidebar = () => {
        setIsSidebarOpen(true);
    }

    const closeSidebar = () => {
        setIsSidebarOpen(false);
    }

    const data = {
        isSidebarOpen,
        openSidebar,
        closeSidebar,
        pageId,
        setPageId
    }
    return(
        <AppContext.Provider value={data}>
            {children}
        </AppContext.Provider>
       
    )
}

export default AppProvider;

export const useGlobalContext = () => {
    return useContext(AppContext);
}
