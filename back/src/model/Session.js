const mongoose=require('mongoose');
module.exports=mongoose.model('Session',new mongoose.Schema({userId:{type:mongoose.Schema.Types.ObjectId,required:true,index:true},expiresAt:{type:Date,required:true,index:{expires:0}}},{timestamps:true}));
