const Item=require('../models/Item')
module.exports=async(req,res)=>{
 const [Total,Lost,Found,Open,Returned]=await Promise.all([{}, {reportType:'Lost'},{reportType:'Found'},{status:'Open'},{status:'Returned'}].map(q=>Item.countDocuments(q)))
 res.json({Total,Lost,Found,Open,Returned})
}
