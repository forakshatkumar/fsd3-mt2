import {useEffect,useState} from 'react'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import ReportItem from './pages/ReportItem'
import BrowseItems from './pages/BrowseItems'
import ItemDetails from './pages/ItemDetails'
import {items} from './services/item.service'
import {dashboard} from './services/dashboard.service'

function Screen({page,id,filter}){
 const [data,set]=useState(null)
 const [error,fail]=useState('')
 const [busy,lock]=useState(false)
 useEffect(()=>{
  let active=true
  async function load(){
   try{
    const result=page==='report'?{}:id?await items(id):page==='items'?await items():await Promise.all([items(),dashboard()])
    if(active)set(result)
   }catch(e){if(active)fail(e.message)}
  }
  load()
  return ()=>{active=false}
 },[page,id])
 async function save(method,body){
  lock(true)
  fail('')
  try{
   const result=await items(id,method,body)
   if(method==='PUT')set(result)
   else location.hash=method==='DELETE'?'/items':'/items/'+result._id
  }catch(e){fail(e.message)}
  finally{lock(false)}
 }
 return <main>{error&&<p role="alert">{error} <a href="#/items">Browse reports</a></p>}
 {!data?(!error&&'Loading reports…'):page==='report'?<ReportItem busy={busy} submit={body=>save('POST',body)}/>:id?<ItemDetails item={data} save={save} busy={busy}/>:page==='items'?<BrowseItems data={data} filter={filter}/>:<Dashboard data={data[0]} stats={data[1]}/>}</main>
}
export default function App(){
 const [route,go]=useState(location.hash)
 useEffect(()=>{
  const change=()=>{go(location.hash);window.scrollTo(0,0)}
  window.addEventListener('hashchange',change)
  return ()=>window.removeEventListener('hashchange',change)
 },[])
 const [path,query]=route.split('?')
 const [,page,id]=path.split('/')
 return <><Navbar page={page}/><Screen key={route} page={page} id={id} filter={new URLSearchParams(query).get('filter')}/>
 <footer>Akshat Kumar · Roll No. {import.meta.env.VITE_ROLL_NUMBER||'YOUR_ROLL_NUMBER'} · ABES Engineering College</footer></>
}
