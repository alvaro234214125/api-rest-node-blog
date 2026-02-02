const mongoose  = require("mongoose");

const connection = async() => {
    try{
        await mongoose.connect("mongodb://localhost:27017/mi_blog")
        console.log("Connection Succesfully")
    }catch(error){
        console.log(error);
        throw new Error("No se ha podido conectar a la Base de Datos")
    }
}

module.exports = {
    connection
}