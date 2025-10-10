const expense = require('../Model/expense')

async function createTransaction(req,res){
    const { amount, description, dateTime } = req.body;
    const result = await expense.create({
        amount,
        description,
        dateTime
    })
    res.status(200).json({message: result});
}

async function handleGetTransaction(req,res){
    const result = await expense.find();
    res.json(result);
}

module.exports = {
    createTransaction,
    handleGetTransaction
}