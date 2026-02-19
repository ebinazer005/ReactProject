import classes from './Counter.module.css';
import { useSelector,useDispatch} from 'react-redux';
import { actionCounter } from '../store/index';

const Counter = () => {
  const toggleCounterHandler = () => {
    dispatch(actionCounter.toggle())
  };

   const dispatch = useDispatch();
   const counter = useSelector((state) => state.counter.value);
   const toggle = useSelector ((state) => state.counter.toggle);

  // const increment = ()=>{
  //   dispatch({type : 'increment'});
  // } 

  // const decrement = () =>{
  //   dispatch({type : 'decrement'})
  // }
  // const increment_5 =()=>{
  //   dispatch({type : 'increment _5' , amount:5})
  // }


  const increment=()=>{
      dispatch(actionCounter.increment());
  }

  const decrement =()=>{
      dispatch(actionCounter.decrement());
  }

  const increment_5 =()=>{
      dispatch(actionCounter.incrementBy5(5)); 
  }
  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      {toggle && <div className={classes.value}>{counter}</div>}

      <button onClick={increment}>increment</button>
      <button onClick={decrement}>decrement</button>
      <button onClick={increment_5}>add_by_5</button>

      <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};

export default Counter;
