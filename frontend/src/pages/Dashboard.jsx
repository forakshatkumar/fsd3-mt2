import ItemList from '../components/ItemList'
export default function Dashboard({data,stats}){
 return <><section className="hero"><strong>CAMPUS LOST & FOUND</strong>
 <h1>Missing something?</h1><p>Search campus reports or help an item find its way back.</p>
 <a className="btn" href="#/items">Browse reports →</a><aside aria-hidden="true"><div>?</div><div>✓</div></aside></section>
 <section className="stats">{Object.entries(stats).map(([key,n])=><a key={key} href={'#/items?filter='+key}>{key}<b>{n}</b></a>)}</section>
 <div className="line"><h2>Recent reports</h2><a href="#/items">View all →</a></div><ItemList data={data.slice(0,6)}/></>
}
