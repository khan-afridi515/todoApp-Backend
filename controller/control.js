const User = require("../model/model");



exports.sendTask = async(req, res) =>{
    try{
        const {message} = req.body;

        const newUser = await User.create({message});
        const allData = await User.find();
        
        if(!newUser) return res.status(400).json({wrn:"User did not found"})
        
        return res.status(200).json({msg:"Congratulation! Your form has successfully submitted", user:newUser, myAlldata:allData})
    }
    catch(err){
        console.log(err);
    }
    
}


exports.getAlluser = async(req, res)=>{
    try{
       const allUser= await User.find();
       if(!allUser){
        return res.status(400).json({wrn:'data not found'})
       }
       res.status(200).json({msg:"Data found",users:allUser})
    }
    catch(err){
        console.log(err);
    }
}

exports.deleteUser = async(req, res)=>{
    try{
       const userId = req.params.user_Id;
    
       const dltUser = await User.findByIdAndDelete(userId);
       const remainData = await User.find();
    
       if(!dltUser) return res.status(400).json({wrn:"Id did not found"});
       return res.status(200).json({msg:"Your id has been deleted", dlt:dltUser, otherData:remainData})
    }
    catch(err){
       console.log(err);
    }
    
 }

 exports.updateData = async(req, res)=>{
    try{
         const userId = req.params.user_Id;
 
         if(!userId) return res.status(400).status({wrn:"Id doesn't match"});
 
         const updateInfo = {
           message:req.body.message,
         }
 
         const updateUser = await User.findByIdAndUpdate(userId,updateInfo,{new:true});
         const allmyData = await User.find();
 
         if(!updateUser)  res.status(404).json({wrn:"your data doesn't exist"});
         res.status(200).json({msg:"Your data has been updated", newData:updateUser, myNum:allmyData})
    }
    catch(err){
       console.log(err);
       res.status(500).json({ error: err.message });
    }
 }

 exports.updateMode = async(req, res)=>{
    try{
        const {mode} = req.body;
        const userId = req.params.user_Id;

        const userMode = await User.findById(userId);

        userMode.mode = mode;
        await userMode.save();

        const allMode = await User.find();

        res.status(200).json({msg:"mode been", user:userMode, HoleList : allMode})

    }
    catch(err){
       console.log(err);
    }
 }

 