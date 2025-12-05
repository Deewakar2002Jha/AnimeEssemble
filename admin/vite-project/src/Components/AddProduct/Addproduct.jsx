import React, { useState } from 'react'
import './Addproduct.css'
// check why this is not working
import upload_area from '../../assets/upload_area.svg'

export const Addproduct = () => {
    // now we are create the logic for show image in upload section
    const[image,setImage] = useState(false);
    //create a state varible show that the data in add to userside
    const[productDetails,setProductDetails] = useState({
        name:"",
        image:"",
        category:"women",
        new_price:"",
        old_price: "",
    })

    const imageHandler = (e) =>{
        setImage(e.target.files[0]);
    }
    const changeHandler = (e) =>{
        setProductDetails({...productDetails,[e.target.name]:e.target.value})
    }
    //creating the function for the add button so data can be added in database
    const Add_Product = async ()=>{
        console.log(productDetails);
        //now link this function with backend so data will connect with api in backend
        let responsedata;
        let product = productDetails;

        let formData = new FormData();
        formData.append('product',image);

        //now to send this data to api we use fetch api
        await fetch('http://localhost:4000/upload',{
            method:'POST',
            headers:{
                Accept:'application/json',
            },
            body:formData,
        }).then((resp)=>resp.json()).then((data)=>{responsedata=data})

        if(responsedata.success){
            product.image = responsedata.image_url;
            console.log(product);
            //now the product is uploaded now we use featch api ao product is send to the addproduct api
            await fetch('http://localhost:4000/addproduct',{
                method:'POST',
                headers:{
                    Accept:'application/json',
                    //now converting json data in string format
                    'Content-Type':'application/json',
                },
                body:JSON.stringify(product),
            }).then((resp)=>resp.json()).then((data)=>{
                data.success?alert("product Added"):alert("Faild")
            })
        }
    }

  return (
    <div className="addproduct">
        <div className="addproduct-itemfield">
            <p>Product title</p>
            <input value={productDetails.name} onChange={changeHandler} type='text' name='name' placeholder='Type Here' />
        </div>
        <div className="addproduct-price">
            <div className="addproduct-pricefield">
                <p>Price</p>
                <input value={productDetails.old_price} onChange={changeHandler} type='text' name='old_price' placeholder='Type Here' />
            </div>
            <div className="addproduct-pricefield">
                <p> offer Price</p>
                <input value={productDetails.new_price} onChange={changeHandler} type='text' name='new_price' placeholder='Type Here' />
            </div>
        </div>
        <div  className="addproduct-itemfield">
            <p>Product Category</p>
            <select name='category' className="add-product-selector" >
                <option value="Jackets">Jackets</option>
                <option value="SweatShirt">SweatShirt</option>
                <option value="Anime Figures">Anime Figures</option>
            </select>
        </div>
        <div className="addproduct-itemfield">
            <label htmlFor="file-input">
                <img src={image?URL.createObjectURL(image):upload_area} className="addproduct-thumnail-img" alt=''/>
            </label>
            <input onChange={imageHandler} type='file' name='image' id='file-input' hidden />
        </div>
        <button onClick={()=>{Add_Product()}} className="addproduct-btn">ADD</button>
    </div>
  )
}
export default Addproduct
