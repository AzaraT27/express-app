const mongoose = require("mongoose")

const CategoriesModel = new mongoose.Schema({
    title :{
        type: String,
        required:true
    },
    userid:{
        type: mongoose.Schema.ObjectId,
        required: true
    }
})

const categoriesModel = mongoose.model("categories", CategoriesModel, "category")

module.exports = categoriesModel
