"use client";
import { useState } from "react";
const names = [
  "Electronics",
  "Clothing",
  "Home & living",
  "Beauty & care",
  "Sports & outdoors",
];
const colors = ["#7868e6", "#aaa0ef", "#cdc6f6", "#ecb18c", "#a8cbbb"];
const sets = [
  {
    label: "This month",
    date: "October 1–31, 2026",
    sales: [48240, 32160, 24120, 16080, 13400],
    orders: [402, 536, 268, 402, 134],
    previous: 121100,
  },
  {
    label: "Last month",
    date: "September 1–30, 2026",
    sales: [42300, 29200, 22800, 14900, 11900],
    orders: [360, 490, 250, 375, 120],
    previous: 112400,
  },
  {
    label: "This quarter",
    date: "October–December 2026",
    sales: [145800, 101400, 72500, 51400, 38900],
    orders: [1215, 1690, 806, 1285, 389],
    previous: 367700,
  },
];
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
export default function Home() {
  const [period, setPeriod] = useState(0),
    [mode, setMode] = useState("Revenue"),
    [active, setActive] = useState<number | null>(null),
    [notice, setNotice] = useState("");
  const data = sets[period],
    total = sum(data.sales),
    orders = sum(data.orders),
    values = mode === "Revenue" ? data.sales : data.orders,
    chartTotal = sum(values),
    growth = ((total / data.previous - 1) * 100).toFixed(1);
  const axisMax = Math.ceil(Math.max(...values) / (mode === "Revenue" ? 10000 : 100)) * (mode === "Revenue" ? 10000 : 100);
  function download() {
    const csv =
      "Category,Revenue (USD),Orders,Revenue share\n" +
      names
        .map(
          (n, i) =>
            `${n},${data.sales[i]},${data.orders[i]},${((data.sales[i] / total) * 100).toFixed(1)}%`,
        )
        .join("\n");
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8;" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = `sales-${data.label.toLowerCase().replaceAll(" ", "-")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice("Report downloaded");
  }
  return (
    <div className="shell">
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
          <button onClick={download}>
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
      <div className="main-area">
        <header>
          <span>
            Workspace <em>/</em>
            <strong>Overview</strong>
          </span>
          <span className="sample">
            <i />
            Sample data
          </span>
        </header>
        <main id="overview">
          <div className="heading">
            <div>
              <div className="eyebrow">YOUR BUSINESS, AT A GLANCE</div>
              <h1>Sales overview</h1>
              <p>A clear view of what’s selling and where you’re growing.</p>
            </div>
            <button className="export" onClick={download}>
              <span>↓</span> Export report
            </button>
          </div>
          <div className="filters">
            <div className="period">
              <span>▦</span>
              <select
                aria-label="Sales period"
                value={period}
                onChange={(e) => {
                  setPeriod(Number(e.target.value));
                  setActive(null);
                  setNotice("");
                }}
              >
                {sets.map((s, i) => (
                  <option key={s.label} value={i}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
            <span>{data.date}</span>
            <small>All amounts in USD</small>
          </div>
          <section className="metrics" aria-label="Sales summary">
            <article>
              <div className="metric-label">
                Total revenue<span>$</span>
              </div>
              <div className="metric-value">
                {money(total)}
                <svg viewBox="0 0 100 35">
                  <path d="M0 30 12 23 23 26 36 15 48 20 60 11 72 15 83 5 100 1" />
                </svg>
              </div>
              <p>
                <b className="growth">↗ {growth}%</b> vs. previous period
              </p>
            </article>
            <article>
              <div className="metric-label">
                Total orders<span>◇</span>
              </div>
              <div className="metric-value">{orders.toLocaleString()}</div>
              <p>
                <strong>Across 5 categories</strong> in this period
              </p>
            </article>
            <article>
              <div className="metric-label">
                Average order value<span>↗</span>
              </div>
              <div className="metric-value">{money(total / orders)}</div>
              <p>
                <strong>Revenue ÷ orders</strong> in this period
              </p>
            </article>
          </section>
          <div className="charts">
            <section className="card">
              <div className="card-heading">
                <div>
                  <h2>Sales by category</h2>
                  <p>Every category’s share of your success.</p>
                </div>
                <div className="segmented">
                  {["Revenue", "Orders"].map((m) => (
                    <button
                      key={m}
                      className={mode === m ? "active" : ""}
                      aria-pressed={mode === m}
                      onClick={() => {
                        setMode(m);
                        setActive(null);
                      }}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div className="bar-chart" role="group" aria-label={`Sales by category: ${mode}. Sample data.`}>
                <div className="bar-summary">
                  <span>Total {mode.toLowerCase()}</span>
                  <strong>{mode === "Revenue" ? money(total) : orders.toLocaleString()}</strong>
                  <small>Sample data · {data.label}</small>
                </div>
                <div className="bar-axis" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((tick) => (
                    <span key={tick}>{mode === "Revenue" ? money(axisMax * tick / 4) : (axisMax * tick / 4).toLocaleString()}</span>
                  ))}
                </div>
                {names.map((name, i) => (
                  <button
                    key={name}
                    className="bar-row"
                    aria-label={`${name}: ${mode === "Revenue" ? money(values[i]) : values[i] + " orders"}, ${((values[i] / chartTotal) * 100).toFixed(1)}% of total`}
                    aria-pressed={active === i}
                    onClick={() => setActive(active === i ? null : i)}
                  >
                    <span className="bar-label"><span>{name}</span><strong>{mode === "Revenue" ? money(values[i]) : values[i].toLocaleString()}</strong></span>
                    <svg viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">
                      {[0, 25, 50, 75, 100].map((x) => <line key={x} x1={x} x2={x} y1="0" y2="24" stroke="#e8e2ee" strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
                      <rect x="0" y="3" width={values[i] / axisMax * 100} height="18" fill={colors[i]} />
                    </svg>
                  </button>
                ))}
                <p className="bar-detail" aria-live="polite">
                  {active === null ? "Select a bar to explore its share of the total." : `${names[active]} accounts for ${((values[active] / chartTotal) * 100).toFixed(1)}% of ${mode.toLowerCase()}.`}
                </p>
              </div>
            </section>
            <aside className="insights card">
              <span className="star">✦</span>
              <div className="eyebrow">THE BIG PICTURE</div>
              <h2>
                Small details.
                <br />
                Better decisions.
              </h2>
              <p>Your sales story, beyond the numbers.</p>
              <div className="insight">
                <span>↗</span>
                <h3>Electronics leads the way</h3>
                <p>
                  At {Math.round((data.sales[0] / total) * 100)}% of revenue,
                  Electronics is your top-performing category.
                </p>
              </div>
              <div className="insight">
                <span>◎</span>
                <h3>A healthy mix</h3>
                <p>
                  Your other categories contribute{" "}
                  {Math.round((1 - data.sales[0] / total) * 100)}% of sales,
                  keeping revenue diversified.
                </p>
              </div>
              <footer>Based on the selected period</footer>
            </aside>
          </div>
          <section className="card table-card" id="breakdown">
            <div className="card-heading">
              <div>
                <h2>Category breakdown</h2>
                <p>The numbers behind the chart.</p>
              </div>
              <span className="count">5 categories</span>
            </div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Revenue</th>
                    <th>Orders</th>
                    <th>Revenue share</th>
                    <th>Avg. order value</th>
                  </tr>
                </thead>
                <tbody>
                  {names.map((n, i) => (
                    <tr key={n}>
                      <td>
                        <span
                          className="dot"
                          style={{ background: colors[i] }}
                        />
                        {n}
                        {i === 0 && <span className="badge">Top seller</span>}
                      </td>
                      <td>{money(data.sales[i])}</td>
                      <td>{data.orders[i].toLocaleString()}</td>
                      <td>
                        <div className="share">
                          <span className="track">
                            <span
                              style={{
                                width: `${(data.sales[i] / total) * 100}%`,
                                background: colors[i],
                              }}
                            />
                          </span>
                          {((data.sales[i] / total) * 100).toFixed(1)}%
                        </div>
                      </td>
                      <td>{money(data.sales[i] / data.orders[i])}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td>Total</td>
                    <td>{money(total)}</td>
                    <td>{orders.toLocaleString()}</td>
                    <td>100%</td>
                    <td>{money(total / orders)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>
          <footer className="page-footer">
            <span>
              <i />
              Made for a clearer perspective.
            </span>
            <span>Illustrative sample data · 2026</span>
          </footer>
          <div role="status" className="notice">
            {notice}
          </div>
        </main>
      </div>
    </div>
  );
}
