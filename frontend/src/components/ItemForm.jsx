import {categories} from '../services/item.service'
export default function ItemForm({submit,busy}){
 return <form className="panel" onSubmit={e=>{e.preventDefault();submit(Object.fromEntries(new FormData(e.currentTarget)))}}>
 <fieldset><legend>What happened?</legend>{['Lost','Found'].map(v=><label key={v}><input type="radio" name="reportType" value={v} defaultChecked={v==='Lost'}/> I {v.toLowerCase()} something</label>)}</fieldset>
 <label>Item name<input name="itemName" required maxLength="100" placeholder="Black headphones"/></label>
 <label>Category<select name="category">{categories.map(v=><option key={v}>{v}</option>)}</select></label>
 {['location','reportDate','studentName','rollNumber','contactEmail'].map((k,i)=><label key={k}>{['Campus location','Report date','Student name','Roll number','Contact email'][i]}<input name={k} required maxLength="100" type={i===1?'date':i===4?'email':'text'}/></label>)}
 <label className="wide">Description<textarea name="description" required maxLength="1000" placeholder="Colour, brand and identifying details"/></label>
 <div className="wide">Reports and contact details are public. Use fictional details for demos.</div>
 <button disabled={busy}>Submit report →</button></form>
}
