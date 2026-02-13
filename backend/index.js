// we write all are backend code here

// first we need to setthe port number on which are website will run
// by default the port number for runing react appliction is port:3000.
// setting the port number for appliction
// Use environment variable for PORT (Render provides this)
// For local development, default to 4000
const port = process.env.PORT || 4000;

// we are also adding all are dependence for our appliction

const express = require("express");

// now we creating our app instance for application

const app = express();

const mongoose = require("mongoose");

// now we initialisation json webtoken for authentication
//jwt= jsonwebtoken("comment to install is = npm install jsonwebtoken")
const jwt = require("jsonwebtoken");

// now we initialisation multer for storing image in database
const multer = require("multer");

// we are creating path for express server
const path = require("path");
// now we initialisation cors for takeing permission to access the backend
const cors = require("cors");
const { log } = require("console");
// The line app.use(express.json()); is a middleware function in a Node.js Express application. It is responsible for parsing incoming request bodies in JSON format.
app.use(express.json());

// CORS configuration - allow requests from frontend on Render
// Use ALLOWED_ORIGINS environment variable (comma-separated) or default to localhost
const allowedOrigins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(',') 
  : ['http://localhost:3000', 'http://localhost:4000'];

app.use(cors({
  origin: function(origin, callback){
    // Allow requests with no origin (like mobile apps or curl requests)
    if(!origin) return callback(null, true);
    if(allowedOrigins.indexOf(origin) === -1){
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  }
}));

// now we are initialisation our database we need to create a mongoDB atless database

//Database Connection with mongoose
//mongodb+srv://deewakarjha0541:<password>@cluster0.tavhvyc.mongodb.net/
//password=1450200215 for backup
// Use environment variable for MongoDB URI (Render provides this)
mongoose.connect(process.env.MONGO_URI || "mongodb+srv://deewakarjha0541:1450200215@cluster0.qrjyuyt.mongodb.net/e-commerce");


//API creation or endpoint

//now creating the api

app.get("/",(req,res)=>{
    res.send("Express App is Running")
})

// now creating a api to add product in our database using multer
// Image Storeage Engine

// Use environment variable for upload path (for Render compatibility)
// Render uses /app/backend/upload/images
const uploadPath = process.env.UPLOAD_PATH || path.join(__dirname, 'upload/images');

const storage = multer.diskStorage({
    destination: uploadPath,
    filename:(req,file,cb)=>{
        return cb(null,`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
    }
})

//now creating upload function in multer
const upload = multer({storage:storage})

//Creating Upload Endpoint For Images
// Use dynamic image URL based on environment
const imageBaseUrl = process.env.IMAGE_BASE_URL || `http://localhost:${port}`;
app.use('/images',express.static(uploadPath))
app.post("/upload",upload.single('product'),(req,res)=>{
    res.json({
        success:1,
        image_url:`${imageBaseUrl}/images/${req.file.filename}`
    });
});

//now we create endpoint to add data in mongoDb in atlas

//Schema for Creating Product
//Name of table and colums in database
const Product = mongoose.model("Product",{
    //if id is not available then it will not added in database
    id:{
        type: Number,
        required:true,
    },
    //if name is not available then it will not added in database
    name:{
        type:String,
        required:true,
    },
    image:{
        type:String,
        required:true,
    },
    category:{
        type:String,
        required:true,
    },
    new_price:{
        type:Number,
        required:true,
    },
    old_price:{
        type:Number,
        required:true,
    },
    date:{
        type:Date,
        default:Date.now,
    },
    avilable:{
        type:Boolean,
        default:true,
    }

})

//now we are creating a method to and add product in cart

app.post('/addproduct',async(req,res)=>{
    let products = await Product.find({});
    let id;
    if(products.length>0){
        let last_product_array = products.slice(-1);
        let last_product = last_product_array[0];
        id = last_product.id+1;
    }
    else{
        id=1;
    }
    const product = new Product({
        // id:req.body.id,
        id:id,
        name:req.body.name,
        image:req.body.image,
        category:req.body.category,
        new_price:req.body.new_price,
        old_price:req.body.old_price,
    });
    console.log(product);
    // if we want to save data in datebase we use await function
    await product.save();
    console.log("saved");
    //for creating respose for front end
    res.json({
        success:true,
        name:req.body.name,
    })


})
//Creating API for Deleting Product

app.post('/removeproduct',async(req,res)=>{
    await Product.findOneAndDelete({id:req.body.id});
    console.log("removed");
    res.json({
        success:true,
        name:req.body.name
    })
})
//Creating API for getting all products
app.get('/allproducts',async (req,res)=>{
    let products = await Product.find({});
    console.log("ALL Product Fetched");
    res.send(products); 
})
// now we creating multiple api for user login and add to cart function in database
//now we creating api for user creation for database

//shema creating for user model

const Users = mongoose.model('Users',{
    //now we are providing the object
    name:{
        type : String,
    },
    email:{
        type: String,
        //after we set unique id then a user canot create two account form one email id
        unique: true,
    },
    password:{
        type: String,
    },
    cartData:{
        type:Object,
    },
    date:{
        type:Date,
        default:Date.now,
    }

})

// //creating the End point for resgistertion for the USER
    app.post('/signup',async(req,res)=>{
//     //now we checking that email or id is already exit or not in the database
    let check = await Users.findOne({email:req.body.email});
    if(check){
        return res.status(400).json({success:false,errors:"Email Id Already Exits"});
    }
    let cart = {};
    
    for (let i=0; i < 300; i++){
        cart[i]=0;
    }
//     //now the can create it
    const user = new Users({
        name:req.body.username,
        email:req.body.email,
        password:req.body.password,
        cartData:cart,
    })

//     // now we are saving the user inside the database
    await user.save();

//     // we are USing the JWT authentication for varification of the user
    const data = {
        user:{
            id:user.id
        }
    }

//     // now we are creating the token for authentication
//     // now we using salt method for encrytion of data by one layer

    const token = jwt.sign(data,'secret_ecom');
    res.json({success:true,token});
})

//creating the ENDpoint for the user Login
app.post('/login',async(req,res)=>{
    let user = await Users.findOne({email:req.body.email});
    if(user){
        const passCompare = req.body.password === user.password;
        if(passCompare){
            const data = {
                user:{
                    id:user.id
                }
            }
            const token = jwt.sign(data,'secret_ecom');
            res.json({success:true,token});
        }
        else{
            res.json({suceess:false,error:"Wrong Password"});
        }
    }
    else{
        res.json({success:false,error:"Wrong Email Id"});
    }
});
 // now creating api for get data in shop section form popular section and new collection
 //creating endpoint for newcollection data
/*
 app.get('/newcollections',async(req,res)=>{
    let products = await Product.find({});
    let newcollection = products.slice(1).slice(-8);
    console.log("NewCollection Fetch");
    res.send(newcollection);
 })
 */

//creating a api for popular in men section

//check later why this api is not working.
/*
app.get('/popularinwomen'),async (req,res)=>{
    let products = await Product.find({category:"women"});

    let popular_in_women = products.slice(0,4);
    console.log("Popular in women fetched");
    res.send(popular_in_women);
}
*/


//creating middleware to fetch user detail
const fetchUser = async(req,res,next)=>{
    const token = req.header('auth-token');
    if(!token){
        res.status(401).send({erros:"Please authenticate using valid token"})
    }
    else{
        try{
            // decoding the token by removing the salt method
            const data = jwt.verify(token,'secret_ecom');
            req.user = data.user;
            next();
        }catch(error){
            res.status(401).send({errors:"please authenticate using a valid token"})
        }
    }
}

//creating endpoint for adding product in cartdata
app.post('/addtocart',fetchUser,async(req,res)=>{
    // console.log(req.body,req.user);
    console.log("Added",req.body.itemId);
    let userData = await Users.findOne({_id:req.user.id});
    userData.cartData[req.body.itemId] += 1;
    await Users.findOneAndUpdate({_id:req.user.id},{cartData:userData.cartData});
    res.send("Added");
})

//creating end point to remove product from cartdata
app.post('/removefromcart',fetchUser,async(req,res)=>{
    console.log("removed",req.body.itemId);
    let userData = await Users.findOne({_id:req.user.id});
    if(userData.cartData[req.body.itemId]>0)
    userData.cartData[req.body.itemId] -= 1;
    await Users.findOneAndUpdate({_id:req.user.id},{cartData:userData.cartData});
    res.send("Removed");
})

//creating endpoint to get cartdata
/*
check why this effecting addcart function*/

app.post('/getcart',fetchUser,async(req,res)=>{
    console.log("GetCart");
    let userData = await Users.findOne({_id:req.user.id});
    res.json(userData.cartData);
})



app.listen(port,(error)=>{
    if(!error){
        console.log("Server Running on Port "+port)
    }
    else{
        console.log("Error : "+error)
    }
})


