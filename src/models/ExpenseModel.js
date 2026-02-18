const mongoose = require("mongoose")
const ExpenseModel = new mongoose.Schema({
    description:{
        type:String
    },
    amount:{
        type: Number,
        required: true
    },
    cat_id:{
        type: mongoose.Schema.ObjectId,
        reuired: true
    },
    userid:{
        type: mongoose.Schema.ObjectId,
        reuired: true
    },
    created_at:{
        type: Date,
        required: true
    }
})

const expenseModel = mongoose.model("expenses", ExpenseModel, "expense")
module.exports = expenseModel