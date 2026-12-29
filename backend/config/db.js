const mongoose=require('mongoose')
module.exports=()=>mongoose.connect(process.env.MONGO_URI,{dbName:'CampusLostFoundDB',serverSelectionTimeoutMS:10000})
