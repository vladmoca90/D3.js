import { money } from "../lib/sales-data";

type Props = {
  total: number;
  orders: number;
  growth: string;
};

export default function SalesMetrics({ total, orders, growth }: Props) {
  return (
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
  );
}
