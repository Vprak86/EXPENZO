const express = require('express');
const app = express();

const cors = require('cors');
const router = require('./router/expense')
const UserRouter = require('./router/user');

const dotenv = require('dotenv');
dotenv.config();


const mongoose = require('mongoose');

const DB_URL = process.env.MONGO_URI;

mongoose.connect(DB_URL).then(()=>{
    console.log("Connected")
}).catch(()=>{
    console.log("something went Wrong !!!!")
})

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:false}));

app.get('/',(req,res)=>{
    res.json({status: " testing Home running express"});
    
})

app.use('/api',router);
app.use('/user',UserRouter);


app.listen(3000,()=>{
    console.log("app runnning");
})