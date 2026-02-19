const redux = require("redux");

//create reducer Function 
    const counterReducer=(state ={counter :0},action)=>{

        // switch(action.type){
        //     case 'increment':
        //         return {counter : state.counter + 1};

            // case 'decrement':
            //     return {counter : state.counter - 1};

        //     default : 
        //         return state;
                
        // }
        return {counter : state.counter+1};
    
    }

// create store 
        const store = redux.createStore(counterReducer);

//create subscription 

    const CounterSubscription=()=>{
       const latestState =  store.getState();
       console.log(latestState);
       
    } 
    console.log(store.getState());

     store.subscribe(CounterSubscription);


//  action

store.dispatch({type : 'increment'});
store.dispatch({type : 'decrement'});
store.dispatch({type : 'increment'});