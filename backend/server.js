const path=require('path')
require('dotenv').config({path:path.join(__dirname,'.env')})
const express=require('express')
const app=express()
app.use(express.json({limit:'20kb'}))
app.use('/api/items',require('./routes/item.routes'))
app.use('/api/dashboard',require('./routes/dashboard.routes'))
app.use(express.static(path.join(__dirname,'../frontend/dist')))
app.use((err,req,res,next)=>{
 const code=['ValidationError','CastError'].includes(err.name)?400:err.status||500
 res.status(code).json({message:code===400?'Check all fields, date, email and report ID.':'Request failed. Try again.'})
})
if(require.main===module){
 if(!process.env.MONGO_URI)throw Error('Set MONGO_URI in backend/.env')
 require('./config/db')().then(()=>app.listen(process.env.PORT||5000,'0.0.0.0',()=>console.log('MongoDB connected. Listening on',process.env.PORT||5000))).catch(e=>{
 console.error(e.name,'Check Atlas credentials, URI and network access.')
 process.exit(1)
 })
}
module.exports=app
