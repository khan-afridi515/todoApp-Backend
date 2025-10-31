const mongoose = require('mongoose');


const mongoSchema = new mongoose.Schema({
     message : String,
     mode : String
}, {timestamps:true})


module.exports = mongoose.model('User', mongoSchema);