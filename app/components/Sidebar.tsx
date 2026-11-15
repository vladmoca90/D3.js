import Link from "next/link";
type Props = {
  onExport: () => void;
};

export default function Sidebar({ onExport }: Props) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#overview">
        <b className="brandmark">a</b>aperture<span>.</span>
      </a>
      <div className="workspace">
        <b>S</b>
        <div>
          Studio store<small>Sales workspace</small>
        </div>
        <span>⌄</span>
      </div>
      <div className="nav-label">WORKSPACE</div>
      <nav>
        <a className="selected" href="#overview">
          <span>▦</span>Overview
        </a>
        <a href="#breakdown">
          <span>◔</span>Sales breakdown
        </a>
        <Link href="/population"><span>▥</span>U.S. population</Link>
        <Link href="/content-performance"><span>↗</span>Content performance</Link>
        <Link href="/south-africa-ethnic-composition"><span>◕</span>South Africa</Link>
        <button onClick={onExport}>
          <span>↓</span>Export report
        </button>
      </nav>
      <div className="sidebar-bottom">
        <div className="demo">
          <i />
          Demo workspace<p>A little data. A clearer picture.</p>
          <small>Explore with sample sales data.</small>
        </div>
        <div className="profile">
          <b>JD</b>
          <div>
            Jamie Davis<small>Store owner</small>
          </div>
          <i />
        </div>
      </div>
    </aside>
  );
}
