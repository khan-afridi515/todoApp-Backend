const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const mongoURI = process.env.dbUrul;
// const mongoUrl = "mongodb+srv://uaziz9164_db_user:aziztodoapp123@cluster0.ekbp2dj.mongodb.net/TodoApp"

const connectDB = async() =>{
    try{
        await mongoose.connect(mongoURI);
        console.log("db Connected");
    }
    catch(err){
        console.log(err)
    }
}

module.exports = connectDB;