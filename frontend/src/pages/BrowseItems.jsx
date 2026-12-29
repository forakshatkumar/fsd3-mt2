import {useState} from 'react'
import {categories} from '../services/item.service'
import ItemList from '../components/ItemList'
export default function BrowseItems({data,filter}){
 const [q,set]=useState({search:'',category:'',reportType:['Lost','Found'].includes(filter)?filter:'',status:['Open','Returned'].includes(filter)?filter:''})
 const input=k=>({value:q[k],onChange:e=>set({...q,[k]:e.target.value})})
 const results=data.filter(x=>x.itemName.toLowerCase().includes(q.search.trim().toLowerCase())&&['category','reportType','status'].every(k=>!q[k]||x[k]===q[k]))
 return <><h1>Browse reports</h1><div className="filters"><input aria-label="Search" placeholder="Search by item name…" {...input('search')}/>
 {Object.entries({reportType:['Lost','Found'],category:categories,status:['Open','Claimed','Returned']}).map(([k,list],i)=><select aria-label={k} key={k} {...input(k)}><option value="">{['All types','All categories','All statuses'][i]}</option>{list.map(v=><option key={v}>{v}</option>)}</select>)}</div>
 <p>{results.length} results</p><ItemList data={results}/></>
}
