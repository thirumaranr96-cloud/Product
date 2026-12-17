// const express=require('express');
// const cors=require('cors');
// const mongoose = require('mongoose');

// const dns=require("dns")
// dns.setServers(['8.8.8.8','1.1.1.1'])

// require('dotenv').config();


// const app= express();
// app.use(cors());

// const PORT=process.env.PORT;
// app.listen(PORT);

// // const data = [
// // {
// //     "orderID":"#1001",
// //     "orderLoc":"salem",
// //     "orderStatus":"confirmed",
// //     "orderPay":"COD",
// //     "price":"350",
// //     "name":"niru",
// //     "contact":"8769889798",
// //     "orderDate":"10/12/2026",
// //     "orderTime":"11:11pm",
// //     "shippedDate":"10/12/2026",
// //     "shippedTime":"11:11pm",
// //     "deliveredDate":"10/12/2026",
// //     "deliveredTime":"11:11pm",
// //     "shipmentLoc":"salem",
// //     "transitLoc":"salem",
// //     "transitDate":"10/12/2026",
// //     "transitTime":"11:11pm",
// //     "productName":"soap",
// //     "productImg":"data:image/jpeg;base64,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"
// // },

// // {
// //     "orderID":"#1002",
// //     "orderLoc":"chennai",
// //     "orderStatus":"in transit",
// //     "orderPay":"POD",
// //     "price":"340",
// //     "name":"ramu",
// //     "contact":"8769379798",
// //     "orderDate":"10/12/2026",
// //     "orderTime":"11:11pm",
// //     "shippedDate":"10/12/2026",
// //     "shippedTime":"11:11pm",
// //     "deliveredDate":"10/12/2026",
// //     "deliveredTime":"11:11pm",
// //     "shipmentLoc":"chennai",
// //     "transitLoc":"chennai",
// //     "transitDate":"10/12/2026",
// //     "transitTime":"11:11pm",
// //     "productName":"soap",
// //     "productImg":"data:image/jpeg;base64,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"
// // },

// // {
// //     "orderID":"#1003",
// //     "orderLoc":"salem",
// //     "orderStatus":"out of delivery",
// //     "orderPay":"POD",
// //     "price":"550",
// //     "name":"nivetha",
// //     "contact":"8769889737",
// //     "orderDate":"10/12/2026",
// //     "orderTime":"11:11pm",
// //     "shippedDate":"10/12/2026",
// //     "shippedTime":"11:11pm",
// //     "deliveredDate":"10/12/2026",
// //     "deliveredTime":"11:11pm",
// //     "shipmentLoc":"salem",
// //     "transitLoc":"salem",
// //     "transitDate":"10/12/2026",
// //     "transitTime":"11:11pm",
// //     "productName":"soap",
// //     "productImg":"data:image/jpeg;base64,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"
// // },

// // {
// //     "orderID":"#1004",
// //     "orderLoc":"dindigul",
// //     "orderStatus":"delivered",
// //     "orderPay":"POD",
// //     "price":"450",
// //     "name":"raja",
// //     "contact":"8761189798",
// //     "orderDate":"10/12/2026",
// //     "orderTime":"11:11pm",
// //     "shippedDate":"10/12/2026",
// //     "shippedTime":"11:11pm",
// //     "deliveredDate":"10/12/2026",
// //     "deliveredTime":"11:11pm",
// //     "shipmentLoc":"dindigul",
// //     "transitLoc":"dindigul",
// //     "transitDate":"10/12/2026",
// //     "transitTime":"11:11pm",
// //     "productName":"soap",
//     // "productImg":"data:image/jpeg;base64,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"
// // }
// // ]

// // app.get('/',(req,res)=>{
// //    res.json(data);
// // })

// // app.use(express.json());
// // app.post('/contact',(req,res)=>{
// //     console.log(req.body);
// // })

// mongoose.connect(process.env.MONGO_URI)
// .then(()=> console.log("mongo is connected"))
// .catch((err)=> console.log("error",err))

// // app.use(express.text());
// // app.post('/add',(req,res)=>{
// //     console.log(req.body);
// // })


// // const userSchema = new mongoose.Schema(
// //     {
// //     stud_id:{type:Number, reqired:true, unique:true},
// //     name:{type:String, default:'name'},
// //     fathername: String,
// //     dob: String,
// //     gender:String ,
// //     email: String,
// //     phone:Number ,
// //     address: String,
// //     course: String,
// //     percent: Number
// // }
// // );


// // const Register = mongoose.model("Register", userSchema)

// // app.use(express.json());

// // app.post('/reg', async (req,res)=>{
// // const user = await Register.create(req.body);
// // console.log(req.body);
// // })

// // app.get('/reg', async (req,res)=>{
// //     const users = await Register.find();
// //     res.send(users);
// // })

// // const Schema = new mongoose.Schema ({
// //     id:{type: Number, unique:true },
// //     img: String,
// //     name: String,
// //     price: Number
// // })
// // const Product = mongoose.model("Product", Schema)
// // app.post('/product', async (req,res)=>{
// //     const product = await Product.create(req.body);
// //     console.log(req.body);
// // })

// // app.get('/product/:id', async (req,res)=>{
// //     const products = await Product.findOne({id: req.params.id});
// //     res.send(products);
// // })

// app.use(express.json());

// const proSchema = new mongoose.Schema(
//     {
//         id: Number,
//         name: String,
//         price: Number,
//         payment: String
//     }
// )

// const addProduct = mongoose.model("addProduct",proSchema)
// app.post ('/addProduct',(req,res)=>{

//    const post = product .create(req.body)
//    })
//    app.get ('/addProduct',async(req,res) => {
//     const prod = await addProduct.find()
//     res.send(prod)
// })

// app.put('/addProduct/:id',async(req,res)=>{
//   const prod = await Product .findOnAndUpdate(
//     {
//       id:req.params.id},
//       req.body,
//       {new:true}
    
//   )
//   res.jsion(prod)
// })
// app.delete('/addProduct/:id', async (req,res) => {
//   const prod = await product . findOneAnDelete(
//     {id:req.params.id}
//   )
//   res.json (prod);
// })

// const Schema ={
//     name: String,
//     email: String,
//     phone: Number,
//     password: String,
//     cpassword: String
// }    

// const Signup = mongoose.model("Signup", Schema)
// app.use(express.json());
// app.post('/sign',(req,res)=>{
//     Signup.create(req.body);
//     console.log(req.body);

// })
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
  "mongodb://THIRUMARANR:maran3736@ac-qoc4iqm-shard-00-00.kxx0f13.mongodb.net:27017,ac-qoc4iqm-shard-00-01.kxx0f13.mongodb.net:27017,ac-qoc4iqm-shard-00-02.kxx0f13.mongodb.net:27017/productdb?ssl=true&authSource=admin&retryWrites=true&w=majority"
)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("Connection Error:", err));

//mongodb+srv://:@cluster0.kxx0f13.mongodb.ne


const Product = mongoose.model("Product", new mongoose.Schema({
    name: String,
    price: Number,
    quantity: Number
}));


const Order = mongoose.model("Order", new mongoose.Schema({
    productName: String,
    status: {
        type: String,
        default: "Pending"
    }
}));

app.post("/add", async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.send("Product Added");
});


app.get("/products", async (req, res) => {
    const products = await Product.find();
    res.json(products);
});


app.put("/update/:id", async (req, res) => {
    await Product.findByIdAndUpdate(
        req.params.id, req.body
    );
    res.send("Product Updated");
});


app.delete("/delete/:id", async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.send("Product Deleted");
});


app.post("/order", async (req, res) => {
    const order = new Order(req.body);
    await order.save();
    res.json(order);
});


app.get("/orders", async (req, res) => {
    const orders = await Order.find();
    res.json(orders);
});


app.put("/order/:id", async (req, res) => {
    await Order.findByIdAndUpdate(
        req.params.id,
        { status: req.body.status }
    );
    res.send("Order Status Updated");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
