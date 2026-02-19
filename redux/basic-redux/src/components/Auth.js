import classes from './Auth.module.css';
import { authentication } from '../store/index';
import { useSelector ,useDispatch } from 'react-redux';

const Auth = () => {

    
    const loginSelector = useSelector((state) => state.auth.Authentication);
    const loginDispach = useDispatch();
 
    const login =(event)=>{
        event.preventDefault();
        loginDispach(authentication.login());
        console.log('login');
        
    }
    return (
    <main className={classes.auth}>
      <section>
        {!loginSelector &&( 
        <form onSubmit={login} >
          <div className={classes.control}>
            <label htmlFor='email'>Email</label>
            <input type='email' id='email' />
          </div>
          <div className={classes.control}>
            <label htmlFor='password'>Password</label>
            <input type='password' id='password' />
          </div>
        
        
          <button>Login</button>
        </form>
        )}
      </section>
    </main>
  );
};

export default Auth;
