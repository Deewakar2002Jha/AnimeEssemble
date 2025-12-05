import React, { useEffect, useState } from 'react'
import './Listproduct.css'
import cross_icon from '../../assets/cross_icon.png'

export const Listproduct = () => {
  //we are create the function so that we can fetch data from the api
  const[allproducts,setAllProducts] = useState([]);
  //now we crateing the function so thnat we can fetch that data from api and save in this components
  const fetchInfo = async ()=>{
    //now usinh fetch api
    await fetch('http://localhost:4000/allproducts')
    .then((res)=>res.json())
    .then((data)=>{setAllProducts(data)
    });
  }

  // we using the react useEffect function
  useEffect(()=>{
    //calling the fetchinfo funtion her
    fetchInfo();
  },[])


  //creating function so we can remove product in database
  const remove_product = async (id)=>{
    await fetch('http://localhost:4000/removeproduct',{
      method:'POST',
      headers:{
        Accept:'application/json',
        "Content-Type":"application/json"
      },
      body:JSON.stringify({id:id})
    })
    await fetchInfo();
  }

  return (
    <div className='listproduct'>
        <h1>All Product List</h1>
        <div className="listproduct-format-main">
          <p>Products</p>
          <p>Title</p>
          <p>Old Price</p>
          <p>New Price</p>
          <p>Category</p>
          <p>Remove</p>
        </div>
        <div className="listproduct-allproducts">
          <hr/>
          {allproducts.map((product,index)=>{
            //now we create a template so all the product show here
            return <>
                      <div key={index} className="listproduct-format-main listproduct-format">
                          <img src={product.image} alt='' className="listproduct-product-icon"/>
                          <p>{product.name}</p>
                          <p>₹{product.old_price}</p>
                          <p>₹{product.new_price}</p>
                          <p>{product.category}</p>
                          <img onClick={()=>{remove_product(product.id)}} className="listproduct-remove-icon" src={cross_icon} alt=" " />
                      </div>
                      <hr/>
                    </>
          })}
        </div>
    </div>
  )
}
export default Listproduct