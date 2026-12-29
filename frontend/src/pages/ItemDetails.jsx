import StatusBadge from '../components/StatusBadge'
export default function ItemDetails({item,save,busy}){
 return <article className="panel"><a href="#/items">← Browse reports</a><h1>{item.itemName}</h1><StatusBadge status={item.status}/><p>{item.description}</p>
 <dl>{['reportType','category','location','reportDate','studentName','rollNumber','contactEmail'].map(k=><div key={k}><dt>{k.replace(/[A-Z]/g,' $&')}</dt><dd>{k==='reportDate'?item[k].slice(0,10):item[k]}</dd></div>)}</dl>
 <div className="filters">{['Claimed','Returned'].map(status=><button key={status} disabled={busy||item.status===status} onClick={()=>save('PUT',{status})}>Mark {status.toLowerCase()}</button>)}
 <button className="danger" disabled={busy} onClick={()=>window.confirm('Permanently delete this report?')&&save('DELETE')}>Delete report</button></div></article>
}
