import { NavLink, Outlet } from "react-router-dom";

import '../index.css';



const RootLayout = () => {

    return ( <>
    <ul>
    <NavLink to={'/HomePage'} className={({isActive}) => (isActive ? "active-link" : '')}>HomePage</NavLink> 
    <NavLink to={'events/EventsPage'} className={({isActive}) => (isActive ? "active-link" : '')}>EventsPage</NavLink>
    <NavLink to={'events/1'} className={({isActive}) => (isActive ? "active-link" : '')}>EventDetailPage</NavLink>
    <NavLink to={'events/NewEventPage'} className={({isActive}) => (isActive ? "active-link" : '')}>NewEventPage</NavLink>
    <NavLink to={'events/2'} className={({isActive}) => (isActive ? "active-link" : '')}>EditEventPage</NavLink>
    
     </ul>
    <hr />
    <Outlet />
    </> );
}
 
export default RootLayout;