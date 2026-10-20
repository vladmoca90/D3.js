import type { SalesPeriod } from "../lib/sales-data";

type Props = {
  data: SalesPeriod;
  total: number;
};

export default function SalesInsights({ data, total }: Props) {
  return (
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
  );
}
