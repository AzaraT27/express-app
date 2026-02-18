const jwt = require("jsonwebtoken")

const Authorization = (req,res,next)=>{
    const token = req.headers.authorization.split(" ")[1]

    try {
        const decoded = jwt.verify(token, "azara@123");
        req.decoded = decoded
        next(); 
    } catch (error) {
        res.status(403).json({ message: "Token is not valid" });
    }
}

module.exports = Authorization