const mongoose = require("mongoose");
require("dotenv").config();


module.exports = (callback)=>{
    mongoose.connect(process.env.MONGO_URL).then(()=>{
        callback(null,"base de datos corriendo");
    }).catch((err)=>{
        callback(err,null);
    })
}