const express = require('express');
const app = express();

const cors = require('cors');

const dotenv = require('dotenv');
dotenv.config();


const mongoose = require('mongoose');
const expense = require('./Model/expense')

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
    res.json({status: "running express"});
    
})

app.post('/api/transaction',async(req,res)=>{
    const { amount, description, dateTime } = req.body;
    const result = await expense.create({
        amount,
        description,
        dateTime
    })
    res.status(200).json({message: result});
})

app.get('/api/transactions',async(req,res)=>{
    const result = await expense.find();
    res.json(result);
})

app.listen(3000,()=>{
    console.log("app runnning");
})