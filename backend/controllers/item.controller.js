const Item=require('../models/Item')
function clean(body){
 const entries=Object.entries(body||{}).filter(([key])=>['itemName','description','category','reportType','location','reportDate','studentName','rollNumber','contactEmail','status'].includes(key))
 if(!entries.length||entries.some(([,v])=>typeof v!=='string')) throw Object.assign(new Error('Invalid report fields'),{status:400})
 return Object.fromEntries(entries)
}
exports.create=async(req,res)=>res.status(201).json(await Item.create({...clean(req.body),status:'Open'}))
exports.list=async(req,res)=>res.json(await Item.find().sort({createdAt:-1}))
exports.byId=async(req,res)=>{
 const item=await Item.findById(req.params.id)
 if(!item)return res.status(404).json({message:'Report not found'})
 if(req.method==='PUT')await item.set(clean(req.body)).save()
 if(req.method==='DELETE')await item.deleteOne()
 res.json(item)
}
