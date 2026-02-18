const mongoose = require("mongoose")
const userSchmea = new mongoose.Schema({
    name :{
        type: String,
        required:true
    },
    email:{
        type: String,
        required: true
    },
    password:{
        type: String,
        required: true
    },
    created_at:{
        type: Date,
        required: true,
        default: Date.now()
    }
})

const userModel = mongoose.model("users", userSchmea, "users")

module.exports = userModel
