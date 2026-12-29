const connect=require('./config/db')
const app=require('./server')
let connection
module.exports=async(req,res)=>{
 try {
   connection ||= connect()
   await connection
 } catch {
   connection=null
   res.statusCode=503
   return res.end(JSON.stringify({message:'Database unavailable. Check MONGO_URI and Atlas access.'}))
 }
 return app(req,res)
}
