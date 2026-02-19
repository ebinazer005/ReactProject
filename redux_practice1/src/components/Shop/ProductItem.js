import Card from '../UI/Card';
import classes from './ProductItem.module.css';
import { additems } from '../store/index';
import { useDispatch  } from 'react-redux';


const ProductItem = (props) => {
  const { id,title, price, description } = props;

  // const cardSelector = useSelector((state)=>state.addItems.items);
  const dispatch = useDispatch();

  const addCart=()=>{
      dispatch(additems.addtoCart({id,title, price, description}))
 }
 
  //  console.log(id);

  return (
    <li className={classes.item}>
      <Card>
        <header>
          <h3>{title}</h3>
         
          <div className={classes.price}>${price.toFixed(2)}</div>
        </header>
        <p>{description}</p>
        <div className={classes.actions}>
        <button onClick={addCart}>Add to Cart</button>
        </div>
      </Card>
    </li>
  );
};

export default ProductItem;
