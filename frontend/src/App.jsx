import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import ReportItem from './pages/ReportItem'
import BrowseItems from './pages/BrowseItems'
import ItemDetails from './pages/ItemDetails'
import { items } from './services/item.service'
import { dashboard } from './services/dashboard.service'

function Screen({ page, id, filter }) {
  const [data, set] = useState(null)
  const [error, fail] = useState('')
  const [busy, lock] = useState(false)
  useEffect(() => {
    let active = true
    async function load() {
      try {
        const result = page === 'report' ? {} : id ? await items(id) : page === 'items' ? await items() : await Promise.all([items(), dashboard()])
        if (active) set(result)
      } catch (e) { if (active) fail(e.message) }
    }
    load()
    return () => { active = false }
  }, [page, id])
  async function save(method, body) {
    lock(true)
    fail('')
    try {
      const result = await items(id, method, body)
      if (method === 'PUT') set(result)
      else location.hash = method === 'DELETE' ? '/items' : '/items/' + result._id
    } catch (e) { fail(e.message) }
    finally { lock(false) }
  }
  return <main>{error && <p role="alert">{error} <a href="#/items">Browse reports</a></p>}
    {!data ? (!error && 'Loading reports…') : page === 'report' ? <ReportItem busy={busy} submit={body => save('POST', body)} /> : id ? <ItemDetails item={data} save={save} busy={busy} /> : page === 'items' ? <BrowseItems data={data} filter={filter} /> : <Dashboard data={data[0]} stats={data[1]} />}</main>
}
export default function App() {
  const [route, go] = useState(location.hash)
  useEffect(() => {
    const change = () => { go(location.hash); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  const [path, query] = route.split('?')
  const [, page, id] = path.split('/')
  return <><Navbar page={page} /><Screen key={route} page={page} id={id} filter={new URLSearchParams(query).get('filter')} />
    <Footer /></>
}

function Footer() {
  const roll = import.meta.env.VITE_ROLL_NUMBER || '2500320100140'
  return (
    <footer className="loop-footer">
      <style>{`
        .loop-footer{background:#103f37;color:#f6f7f2;padding:24px 4%;border:0}
        .loop-credit{max-width:1100px;margin:auto;display:flex;align-items:center;gap:14px;text-align:left;flex-wrap:wrap}
        .loop-monogram{background:#c6f78c;color:#103f37;border-radius:16px;display:grid;place-items:center;width:48px;height:48px;font-size:18px;font-weight:800;letter-spacing:-1px}
        .loop-author{display:grid;gap:2px;margin-right:auto}
        .loop-author b{font-size:18px;letter-spacing:-.5px}
        .loop-author span{color:#c2d9d1;font-size:13px}
        .loop-roll{display:flex;align-items:center;gap:10px;border:1px solid #ffffff38;border-radius:30px;padding:9px 16px;color:#dcf3eb}
        .loop-roll b{color:#c6f78c;font-size:15px;letter-spacing:.6px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
        @media(max-width:560px){
          .loop-credit{flex-direction:column;text-align:center;gap:10px}
          .loop-author{margin:0}
        }
      `}</style>
      <div className="loop-credit">
        <span className="loop-monogram" aria-hidden="true">AK</span>
        <div className="loop-author">
          <b>Akshat Kumar</b>
          <span>Computer Science &amp; Engineering · ABES Engineering College</span>
        </div>
        <div className="loop-roll">Roll No. <b>{roll}</b></div>
      </div>
    </footer>
  )
}
