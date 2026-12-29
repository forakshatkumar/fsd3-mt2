export default function Navbar({ page }) {
    return <header><nav><a href="#/" className="logo"><i>∞</i> CampusFind</a>
        <a className={!page ? 'active' : ''} href="#/">Dashboard</a>
        <a className={page === 'items' ? 'active' : ''} href="#/items">Browse</a>
        <a className="btn" href="#/report">＋ Report item</a></nav></header>
}
