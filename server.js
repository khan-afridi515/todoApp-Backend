const express = require('express');
const connectDB = require('./db');
const routes = require('./router/router');
const app = express();
const cors = require('cors');



app.use(express.json())
app.use(cors());
app.use("/app/todo", routes)

app.listen(3003, ()=>{
    connectDB();
    console.log("Your server has been created! http://localhost:3003/app/todo ")
})

// url = mongodb+srv://uaziz9164_db_user:aziztodoapp123@cluster0.ekbp2dj.mongodb.net