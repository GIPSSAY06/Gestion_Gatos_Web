const express = require("express");
const useDB = require("./db.config");
const handleError = require("../middlewares/error.middleware");
const cors = require("cors");

const AuthRoutes =require("../routes/auth.route");
const CategoryRoutes =require("../routes/category.route");
const TransactionRoutes =require("../routes/transaction.route");


module.exports.createServer= (PORT)=>{
    const app = express();

    //agregando middlewares
    app.use(express.json());
    app.use(cors({
        origin:"http://localhost:5173"
    }))
    app.use(handleError);

    //rutas
    app.use("/user",AuthRoutes);
    app.use("/category",CategoryRoutes);
    app.use("/transaction",TransactionRoutes);




    //inicializar la base de datos
    useDB(function (err,res){
        if (err) return console.error(err);
        console.log(res);
        app.listen(PORT,()=>{
            console.log("servidor corriendo en http://localhost:"+PORT);
        })
    });

    return app;
}