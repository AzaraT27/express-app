const express = require('express')
const expenseModel = require("../models/ExpenseModel")
const Authorization = require("../middlewares/Authorization")

const expense = express.Router()

expense.post("/", Authorization, async (req,res)=>{
    try{
        const {description, amount, cat_id, created_at} = req.body
        const userid = req.decoded.id;
        const expenseData = { 
            description, 
            amount, 
            cat_id, 
            created_at, 
            userid 
        };
        let createdExpense = await expenseModel.insertOne(expenseData)
        res.status(201).send({payload: createdExpense})
    }catch(error){res.status(500).json({ message: error });}
})

expense.get("/", Authorization, async (req,res)=>{
    try {
        const userid = req.decoded.id; 
        let data = await expenseModel.find({ userid: userid });
        res.status(201).send({payload: data});
    } catch (error) {res.status(500).json({ message: error });}
})

expense.delete("/:eid",Authorization, async (req,res)=>{
    const eid = req.params.eid
    try{
        let deletedCategory = await expenseModel.deleteOne({_id:eid })
        res.status(201).send({payload: deletedCategory})
    }catch (error) {res.status(500).json({ message: error });}
})

expense.get("/filter",(req,res)=>{
    const {id,from,to} = req.query
    res.send({message:`expense ${id} from ${from} to ${to}`})
})

expense.put("/",(req,res)=>{
    res.json({message: "PUT Expenses API"})
})

module.exports = expense