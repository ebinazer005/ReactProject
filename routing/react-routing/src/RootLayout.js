import { Link ,Outlet } from "react-router-dom";
const RootLayout = () => {
    return ( <>
    
    <li><Link to = '/home'> Home</Link></li>
    <li><Link to={"/Product"}>product Page</Link></li>
    


    <hr />
    <Outlet />
    </> );
}
 
export default RootLayout;