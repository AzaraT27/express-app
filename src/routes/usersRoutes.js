const express = require('express')
const jwt = require("jsonwebtoken")
const userModel = require("../models/UserSchema")

const user = express.Router()

user.get("/",async (req,res)=>{
    let data = await userModel.find()
    res.json({payload : data})
})

user.get("/profile",(req,res)=>{
    res.json({message : "Profile API called"})
})

user.post("/signup",async (req,res)=>{
    try{
        let createdUser = await userModel.insertOne(req.body)
        console.log(createdUser)
        res.status(201).send({payload: createdUser})
    }
    catch(error){
        res.status(400).send({message:"Error", error: error.message})
    }
})

user.post("/login", async (req,res)=>{
    const { email, password } = req.body;
    let data = await userModel.find({email,password},{name:1})
    if (data.length == 1){
        const token = jwt.sign({id: data[0]._id.toString()}, "azara@123", {expiresIn: '1h'})
        res.status(200).send({token:token})
    }else{
        res.status(401).send({message: "Invalid credentials"})
    }
})

module.exports = user