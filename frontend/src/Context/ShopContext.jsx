import React, { createContext, useEffect, useState } from 'react'
// remove this line of code to all product from allproduct api
import all_product from "../Components/Assets/all_product"
//we are creating a context to share data between components in our React application
export const ShopContext = createContext(null);

//creating logic for add to cart button on product display compement

const getDefaultCart = ()=>{
    let cart = {};
    
    //change this line if all the product data is coming from api
    for (let index = 0; index < all_product.length+1; index++){
        cart[index] = 0;
    }
    /* check this line later
    for (let index = 0; index < 300+1; index++){
        cart[index] = 0;
    }
    */
    return cart;
}

const ShopContextProvider = (props) => {
    // now to add allproduct from admin side we combine allproducts api to shop context components
    // const [all_product,setAll_product] = useState([]);
    //comment this line if admin side api is not working

    //now we are creating usestate variable

    const [cartItems,setCartItems] = useState(getDefaultCart());
    
    //to fetch all item from allproduct api we use useEffect() function

    const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000';

    useEffect(()=>{
        fetch(`${backendUrl}/allproducts`)
        .then((response)=>response.json())
        .catch((error)=>{
            console.error("Error fetching all products:",error);
        })
        //.then((data)=>setAll_product(data))
        //check it later why this effect add to cart function
        if(localStorage.getItem('auth-token')){
            fetch(`${backendUrl}/getcart`,{
                method:'POST',
                headers:{
                    Accept:'application/form-data',
                'auth-token':`${localStorage.getItem('auth-token')}`,
                'Content-type':'application/json',
                },
                body:""
            }).then((response)=>response.json())
            .then((data)=>setCartItems(data))
            .catch((error)=>{
                console.error("Error fetching cart:",error);
            });
        }
    

    },[])

    //we are creating add to cart fuction in the for cart section

    const addToCart = (itemId) =>{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
        // console.log(cartItems);
        const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000';
        if(localStorage.getItem('auth-token')){
            fetch(`${backendUrl}/addtocart`,{
                method:'POST',
                headers:{
                    Accept:'application/form-data',
                    'auth-token':`${localStorage.getItem('auth-token')}`,
                    'Content-type':'application/json',
                },
                body:JSON.stringify({"itemId":itemId})
            })
            .then((response)=>response.json())
            .then((data)=>console.log(data))
            .catch((error)=>{
                console.error("Error adding to cart:",error);
            });
        }
    }

    // we are creting the revove function for cart section

    const removeFromCart = (itemId) =>{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
        const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:4000';
        if(localStorage.getItem('auth-token')){
            fetch(`${backendUrl}/removefromcart`,{
                method:'POST',
                headers:{
                    Accept:'application/form-data',
                    'auth-token':`${localStorage.getItem('auth-token')}`,
                    'Content-type':'application/json',
                },
                body:JSON.stringify({"itemId":itemId})
            })
            .then((response)=>response.json())
            .then((data)=>console.log(data))
            .catch((error)=>{
                console.error("Error removing from cart:",error);
            });
        }
    }

    // now we are create total sum function for the cart section
    // check this code later why thus is not working
    /************************************************************************** */
    const getTotalCartAmount = () =>{
        let totalAmount = 0;
        for(const item in cartItems)
        {
            if(cartItems[item]>0){
                // use to find the number of product inside the cart
                let itemInfo = all_product.find((product)=>product.id===Number(item));
                totalAmount+= itemInfo.new_price*cartItems[item];
            }
            return totalAmount;
        }
    }
    /************************************************************************** */
    // create login cart count icon for cart section
    const getTotalCartItems = () =>{
        let totalItem = 0;
        for(const item in cartItems)
        {
            if(cartItems[item]>0)
            {
                totalItem+= cartItems[item];
            }
        }
        return totalItem;
    }


    const contextValue = {getTotalCartItems,all_product,cartItems,addToCart,removeFromCart,getTotalCartAmount};

    // console.log(cartItems);
    // checking the cart item list of item in cart and how item order of the product in the shopping cart

    
    
    //The ShopContextProvider component is a functional component that takes in a props object.
    // It is used to provide data to other components in the application using the ShopContext
    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;
