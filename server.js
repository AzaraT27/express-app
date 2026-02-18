let express = require("express")
let mongoose = require("mongoose")
let app = express()
let port = 8080
const userRoutes = require("./src/routes/usersRoutes")
const categoryRoutes = require("./src/routes/categoriesRoutes")
const expenseRoutes = require("./src/routes/expensesRoutes")

mongoose.connect("mongodb://localhost:27017/expenseRecorder")
.then(()=>{
    console.log("Database Connected")
})
.catch((err)=>{
    console.log(err)
})

app.use(express.json())

app.use("/users",userRoutes)
app.use("/categories",categoryRoutes)
app.use("/expenses",expenseRoutes)


app.listen(port, () => {
    console.log("Server is running....")
})

app.get("/",(req,res)=>{
    res.send("Hello from Express App")
})