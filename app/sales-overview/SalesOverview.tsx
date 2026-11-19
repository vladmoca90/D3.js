"use client";
import { useState } from "react";
import { names, sets, sum } from "./lib/sales-data";
import Sidebar from "./components/Sidebar";
import SalesFilters from "./components/SalesFilters";
import SalesMetrics from "./components/SalesMetrics";
import SalesBarChart from "./components/SalesBarChart";
import SalesInsights from "./components/SalesInsights";
import CategoryBreakdown from "./components/CategoryBreakdown";

export default function SalesOverview() {
  const [period, setPeriod] = useState(0),
    [mode, setMode] = useState("Revenue"),
    [active, setActive] = useState<number | null>(null),
    [notice, setNotice] = useState("");

  const data = sets[period],
    total = sum(data.sales),
    orders = sum(data.orders),
    growth = ((total / data.previous - 1) * 100).toFixed(1);

  function changePeriod(nextPeriod: number) {
    setPeriod(nextPeriod);
    setActive(null);
    setNotice("");
  }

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
      <Sidebar onExport={download} />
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
          <SalesFilters
            period={period}
            date={data.date}
            onPeriodChange={changePeriod}
          />
          <SalesMetrics total={total} orders={orders} growth={growth} />
          <div className="charts">
            <SalesBarChart
              data={data}
              mode={mode}
              setMode={setMode}
              active={active}
              setActive={setActive}
            />
            <SalesInsights data={data} total={total} />
          </div>
          <CategoryBreakdown data={data} total={total} orders={orders} />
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
