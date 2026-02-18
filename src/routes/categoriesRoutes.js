const express = require('express')
const Authorization = require("../middlewares/Authorization")
const categoryModel = require("../models/CategoriesModel")

const category = express.Router()

category.get("/", Authorization, async (req,res)=>{
    try {
        const userid = req.decoded.id; 
        let data = await categoryModel.find({ userid: userid });
        res.json({payload: data});
    } catch (error) {res.status(500).json({ message: error });}
})

category.post("/" ,Authorization, async (req,res)=>{
    try{
        const title = req.body.title;
        const userid = req.decoded.id;
        const categoryData = {title, userid}
        let createCategory = await categoryModel.insertMany(categoryData)
        res.status(201).send({payload: createCategory})
    }
    catch(error){
        res.status(404).send({message:"Error", error: error.message})
    }
})

category.delete("/:cid", Authorization, async (req,res)=>{
    const cid = req.params.cid;
    console.log(cid)
    try{
        let deletedCategory = await categoryModel.deleteOne({_id:cid })
        res.status(201).send({payload: deletedCategory})
    }
    catch(err){
        res.status(404).send({message:"Error", error: err.message})
    }
})


module.exports = category