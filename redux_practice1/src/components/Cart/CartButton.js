import classes from './CartButton.module.css';
import { cartslice } from '../store/index';
import { useDispatch } from 'react-redux';
const CartButton = (props) => {
 
  const dispatch = useDispatch();

  const cartButton =()=>{
    dispatch(cartslice.cart());
  }
  return (
    
    <button className={classes.button} onClick={cartButton}>
      <span>My Cart</span>
      <span className={classes.badge}>1</span>
    </button>
  );
};

export default CartButton;
