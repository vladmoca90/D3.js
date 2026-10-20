import { colors, money, names, sum, type SalesPeriod } from "../lib/sales-data";

type Props = {
  data: SalesPeriod;
  mode: string;
  setMode: (mode: string) => void;
  active: number | null;
  setActive: (index: number | null) => void;
};

export default function SalesBarChart({ data, mode, setMode, active, setActive }: Props) {
  const total = sum(data.sales);
  const orders = sum(data.orders);
  const values = mode === "Revenue" ? data.sales : data.orders;
  const chartTotal = sum(values);
  const step = mode === "Revenue" ? 10000 : 100;
  const axisMax = Math.ceil(Math.max(...values) / step) * step;
  return (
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
  );
}
