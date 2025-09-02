import {createSlice} from '@reduxjs/toolkit'
import { foodItems } from '../data/foodItems'
import { loginUserData } from '../data/data';

const initialState = {
    isOpen: false,
    allFoodItems: foodItems,
    displayFoodItems: foodItems,
    activeCategory: null,
    activeNav: "Home",
    isMember: false,
    cartItem: [],
    inputOpen: false,
    isSignIn : false,
    isSignUp: false,
    userData: loginUserData,
    searchDisplayItems: [],
    isSearchOpen : false,
    
}

export const featuresSlice = createSlice({
    name:"features",
    initialState,
    reducers: {
        searchFilter : (state, action)=> {
            let searchFoodName = action.payload;
            if(searchFoodName !== ''){
            const filterItem = state.allFoodItems.filter((foodDetails)=> {
                let foodName = foodDetails.name;
                return foodName.toLowerCase().includes(searchFoodName) ;

            })
            state.searchDisplayItems = filterItem;
            console.log(state.searchDisplayItems)
        }
        else{
            state.searchDisplayItems = []
        }
        },
        setUserData : (state, action) => {
            console.log(state, action.payload)
            const {name,email,password} = action.payload
            state.userData = [...state.userData, {name: name, email: email, password: password} ]
            console.log(state.userData)
        },
        filterItems : (state, action) => {
            const categoryName = action.payload;

            if(state.activeCategory === categoryName) {
              state.activeCategory = null;
              state.displayFoodItems = state.allFoodItems
            }
            else{
               const filterItem = state.allFoodItems.filter(({category}) => {
                return category.toLowerCase() === categoryName.toLowerCase();
            })
            state.activeCategory = categoryName;
            state.displayFoodItems = filterItem;
            }
        },
        activeNavbar : (state, action) => {
            state.activeNav  = action.payload
        },
        setSearchOpen: (state, action)=> {
            state.isSearchOpen = action.payload;
        },
        setIsMember : (state,action) => {
            state.isMember = action.payload
        },

        setSignIn : (state, action) => {
            console.log(action.payload)
            // state.isSignIn = !state.isSignIn;
            state.isSignIn = action.payload;

            console.log(state.isSignIn)
        },
        setSignUp : (state, action) => {
            console.log(action.payload)
            // state.isSignIn = !state.isSignIn;
            state.isSignUp = action.payload;

            console.log(state.isSignIn)
        },
        setInputOpen: (state,action) => {
            state.inputOpen = action.payload

        },
        handleIncrease: (state, action) => {
            const  item =  action.payload;
            // console.log(id)
            const existingItem = state.cartItem.find((cart) => cart.id === item.id)
            console.log(item)
            if(existingItem){
                existingItem.quantity += 1;
            }
            else{
                state.cartItem.push({...item, quantity: 1});
            }
            console.log(state.cartItem)
            console.log([...state.cartItem]) 
        },
            
        handleDecrease : (state, action ) => {
            const id = action.payload;
            const existingItem = state.cartItem.find((cart) => cart.id === id);

            if(existingItem){
                if(existingItem.quantity > 1){
                    existingItem.quantity -= 1;
                }
                else{
                    state.cartItem = state.cartItem.filter((cart) => cart.id !== id)
                }
            }
            
            console.log([...state.cartItem])
        }, 
        CartRemoveItem : (state,action)=> {
            const id = action.payload;

            state.cartItem = state.cartItem.filter((cart) => cart.id !== id)
        },
        handleActiveNav : (state,action) => {
            let clickNav = action.payload;
            state.activeNav = clickNav
        }, 
        
    }
    
})
// console.log(state.cartItem)

export const selectCartTotal = (state) => {
            return  Number(state.feature.cartItem?.reduce((acc, item) => {
                acc += parseFloat(item.price.slice(1)) * item.quantity;
                return acc;
            }, 0).toFixed(2));
            
        } 


export const {filterItems,setSearchOpen,searchFilter,setUserData, setSignUp, setInputOpen, activeNavbar, handleDecrease, handleIncrease, CartRemoveItem ,handleActiveNav ,setSignIn, setIsMember} = featuresSlice.actions

export default featuresSlice.reducer;