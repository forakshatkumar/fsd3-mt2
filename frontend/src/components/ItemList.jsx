import StatusBadge from './StatusBadge'
import {categories} from '../services/item.service'
export default function ItemList({data}){
 return data.length?<section className="cards">{data.map(x=><a className="panel item" href={'#/items/'+x._id} key={x._id}>
 <div className="line"><b className={x.reportType}>{x.reportType} · {x.category}</b><StatusBadge status={x.status}/></div>
 <span className="symbol">{['🎧','🪪','📚','🎒','⌚','📦'][categories.indexOf(x.category)]}</span>
 <h3>{x.itemName}</h3><div className="line"><span>{x.location} · {x.reportDate.slice(0,10)}</span>↗</div></a>)}</section>:<div className="panel">No matching reports. <a href="#/report">Report an item →</a></div>
}
