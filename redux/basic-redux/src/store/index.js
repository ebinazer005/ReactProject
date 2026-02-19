    import { configureStore, createSlice } from "@reduxjs/toolkit";
    // import { createStore } from "@reduxjs/toolkit";


    // const counterReducer=(state = initialState ,action)=>{

//         if(action.type === 'increment'){
//             return{
//                 counter:state.counter +1,
//                 toggle:state.toggle
//             };
//         }  
//          if(action.type === 'increment _5'){
//             return{
//                 counter:state.counter +action.amount,
//                 toggle:state.toggle
//             };
//         }  
//         if(action.type === 'decrement'){
//              return{
//                 counter:state.counter - 1,
//                 toggle:state.toggle
//             };
//         }
        
//         if(action.type === 'toggle'){
//             return{
                
//                 toggle:!state.toggle,
//                 counter:state.counter
//             }
//         }

//         return state;
    
// } 

    // const store =  createStore(counterSlice.reducer);



    const counterInitialState = { value : 0 ,toggle:true }
    const counterSlice = createSlice({
        name : 'counter',
        initialState:counterInitialState, 
        reducers :{
            increment(state){
                state.value++
                console.log('fs');
            },
            decrement(state){
                state.value--
            },
            incrementBy5(state,action){
               state.value =  state.value + action.payload
            },
            toggle(state){
               state.toggle  = !state.toggle;  
               console.log('toggle');
            }



        }
    });

    const authInitialState = { Authentication : false };


    const authenticationSlice = createSlice({
        name : 'auth',
        initialState : authInitialState,
        reducers:{
            login(state){
                state.Authentication = true
            },
            logout(state){
                state.Authentication =false
            } 
        }
    })






    const store = configureStore({
        reducer:{counter : counterSlice.reducer, auth : authenticationSlice.reducer},
    })






    export const authentication = authenticationSlice.actions;
    export const actionCounter = counterSlice.actions;
    export default store;

