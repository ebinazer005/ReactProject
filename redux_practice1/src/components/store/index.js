import { createSlice , configureStore} from "@reduxjs/toolkit";

const cartInitialState = {isCart : false}
const cartSlice = createSlice({
    name :'cart',
    initialState : cartInitialState,
    reducers : {
        cart(state){
            state.isCart = true;
        }

    }
});


const quntityInitialState = {quantityValue :0 ,price : 6 };
const cartQuntity = createSlice({
    name : 'quantitis',
    initialState : quntityInitialState,
    reducers :{
        increase(state){
            state.quantityValue++;
        },
        decrease(state){
            state.quantityValue--;
        },

        priceIncrease(state){
            state.price += state.price;
            
        },
        priceDecrease(state){
            if (state.quantityValue > 0) {
            state.price -= state.price;
            
        }
        }
    }
})


const addCartInitialState = {items : []}
const AddcartItem = createSlice({
    name : 'addCart',
    initialState : addCartInitialState,
    reducers :{
        addtoCart(state,action){
            state.items.push(action.payload)
        }
    } 
})

const store =configureStore({
    reducer :{
        cart : cartSlice.reducer,
        quantitis : cartQuntity.reducer,
        addItems : AddcartItem.reducer  
       }
    });

export const cartslice =  cartSlice.actions;
export const quantitis = cartQuntity.actions;
export const additems  =AddcartItem.actions; 

export default store;