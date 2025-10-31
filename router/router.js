const express = require('express');
const { sendTask, getAlluser, deleteUser, updateData, updateMode } = require('../controller/control');
const routes = express.Router();




routes.post("/sendTask", sendTask);
routes.get("/allTasks", getAlluser);
routes.delete("/dltTask/:user_Id", deleteUser);
routes.put("/updateTask/:user_Id", updateData);
routes.post("/setMode/:user_Id", updateMode);



module.exports = routes;