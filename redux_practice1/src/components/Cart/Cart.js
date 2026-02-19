import Card from '../UI/Card';
import classes from './Cart.module.css';
import CartItem from './CartItem';
import { useSelector  } from 'react-redux';


const Cart = (props) => {

  const cartSelector = useSelector((state) => state.cart.isCart);
  const CartQuantity = useSelector((state)=> state.quantitis.quantityValue);
  const cartPrice = useSelector((state) => state.quantitis.price);
 
 
  
  
  return (
    <Card className={classes.cart}>
      <h2>Your Shopping Cart</h2>
      <ul>

        {cartSelector && <CartItem item={{ title: 'Test Item', quantity : CartQuantity, total: cartPrice, price: 6 }}/>}
      </ul>
    </Card>
  );
};

export default Cart;
