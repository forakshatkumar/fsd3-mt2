const mongoose=require('mongoose')
const field=(extra={})=>({type:String,required:true,trim:true,maxLength:100,...extra})
module.exports=mongoose.model('Item',new mongoose.Schema({
 itemName:field(),description:field({maxLength:1000}),
 category:field({enum:['Electronics','ID Card','Books','Bags','Accessories','Other']}),
 reportType:field({enum:['Lost','Found']}),location:field(),
 reportDate:{type:Date,required:true},studentName:field(),rollNumber:field(),
 contactEmail:field({match:/^[^\s@]+@[^\s@]+\.[^\s@]+$/}),
 status:field({enum:['Open','Claimed','Returned'],default:'Open'})
},{timestamps:true,collection:'items'}))
