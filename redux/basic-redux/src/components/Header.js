import classes from './Header.module.css';
import { authentication } from '../store/index'
import { useSelector,useDispatch} from 'react-redux';

const Header = () => {

  const authSelector = useSelector((state)=>state.auth.Authentication);
  const logoutDispatch = useDispatch();
  
  const logout =() =>{
      logoutDispatch(authentication.logout());
  }
  
  return (
    <header className={classes.header}>
      
      <h1>Redux Auth</h1>
      {authSelector && (
      <nav>
        <ul>
          <li>
            <a href='/'>My Products</a>
          </li>
          <li>
            <a href='/'>My Sales</a>
          </li>
          <li>

            <button onClick={logout}>Logout</button>
          </li>
        </ul>
      </nav>
      )}
    </header>
  );
};

export default Header;
