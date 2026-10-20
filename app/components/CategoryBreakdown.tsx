import { colors, money, names, type SalesPeriod } from "../lib/sales-data";

type Props = {
  data: SalesPeriod;
  total: number;
  orders: number;
};

export default function CategoryBreakdown({ data, total, orders }: Props) {
  return (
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
  );
}
