import classes from './CartItem.module.css';
import { quantitis } from '../store/index';
import { useDispatch ,useSelector } from 'react-redux';



const CartItem = (props) => {
  const { title, quantity, total, price } = props.item;



  const dispatch = useDispatch();
    const cardSelector = useSelector((state)=>state.addItems.items);
    console.log(cardSelector);
    



  const increament = () =>{
    dispatch(quantitis.increase());
    dispatch(quantitis.priceIncrease());
  }

  const decreament = () =>{
    dispatch(quantitis.decrease());
    dispatch(quantitis.priceDecrease())
    
  }



  return (
    <>
    {cardSelector.map((data)=>(
    <li className={classes.item} key={data.id}>
      <header>
        <h3>{data.title}</h3>
         
           
         
        <div className={classes.price}>
          ${total.toFixed(2)}{' '}
          <span className={classes.itemprice}>(${data.price.toFixed(2)}/item)</span>
        </div>
      </header>
      <div className={classes.details}>
        <div className={classes.quantity}>
          <span>X{quantity}</span>
           <span>{data.quantity}</span>
        </div>
        <div className={classes.actions}>
          <button onClick = {decreament}>-</button>
          <button onClick = {increament}>+</button>
        </div>
      </div>
    </li>
     ))}
     </>
  );
};

export default CartItem;
