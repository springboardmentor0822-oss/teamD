import React, { useMemo, useLayoutEffect, useRef, useState } from "react";
import "../styles/petition.css";
import { loadPetitions } from "../data/dummyPetitions";
import { loadPolls } from "../data/polls";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444", "#3b82f6", "#6366f1"];

function pill(value) {
  return (
    <span style={{ fontWeight: 600 }}>{value}</span>
  );
}

function ChartBox({ data, colors, height = 260 }) {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.floor(Number(rect && rect.width));
      setWidth(Number.isFinite(w) && w > 0 ? w : 0);
    };
    update();
    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(update);
      ro.observe(el);
    } else {
      window.addEventListener("resize", update);
    }
    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", update);
    };
  }, []);
  const safe = Array.isArray(data) ? data.filter((d) => Number.isFinite(d.value) && d.value > 0) : [];
  if (!safe.length) {
    return (
      <div ref={ref} style={{ width: "100%", height }}>
        <div style={{ display: "flex", height: "100%", alignItems: "center", justifyContent: "center", color: "#6b7280" }}>
          No data available
        </div>
      </div>
    );
  }
  if (!Number.isFinite(width) || width <= 0) {
    return <div ref={ref} style={{ width: "100%", height }} />;
  }
  return (
    <div ref={ref} style={{ width: "100%", height }}>
      <PieChart width={width} height={height}>
        <Pie data={safe} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
          {safe.map((_, i) => (
            <Cell key={i} fill={colors[i % colors.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}

function Reports() {
  const petitions = useMemo(() => loadPetitions(), []);
  const polls = useMemo(() => loadPolls(), []);

  const petitionStatusCounts = useMemo(() => {
    const counts = {};
    petitions.forEach((p) => {
      const key = p.status || "Unknown";
      counts[key] = (counts[key] || 0) + 1;
    });
    return counts;
  }, [petitions]);

  const pollStatusCounts = useMemo(() => {
    const counts = {};
    polls.forEach((p) => {
      const key = p.status || "Unknown";
      counts[key] = (counts[key] || 0) + 1;
    });
    return counts;
  }, [polls]);

  const totalPetitions = petitions.length;
  const totalPolls = polls.length;
  const activeEngagement = petitions.filter((p) => p.status !== "Closed").length +
    polls.filter((p) => p.status !== "Closed").length;
  const petitionPieTotal = Object.values(petitionStatusCounts).reduce((a, b) => a + b, 0);
  const pollPieTotal = Object.values(pollStatusCounts).reduce((a, b) => a + b, 0);

  const toPieData = (obj) =>
    Object.entries(obj).map(([name, value]) => ({ name, value: Number(value) || 0 }));

  const exportCSV = () => {
    const rows = [
      ["Metric", "Value"],
      ["Total Petitions", totalPetitions],
      ["Total Polls", totalPolls],
      ["Active Engagement", activeEngagement],
      [],
      ["Petition Status", "Count"],
      ...Object.entries(petitionStatusCounts),
      [],
      ["Poll Status", "Count"],
      ...Object.entries(pollStatusCounts),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "civix_report_summary.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-container">
      <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1>Reports & Analytics</h1>
          <p>Track civic engagement and measure the impact of petitions and polls.</p>
        </div>
        <button className="btn btn-primary" onClick={exportCSV}>
          Export Data
        </button>
      </div>

      <div className="card-container" style={{ marginBottom: 16 }}>
        <div className="card">
          <h3>Total Petitions</h3>
          <p>{pill(totalPetitions)}</p>
        </div>
        <div className="card">
          <h3>Total Polls</h3>
          <p>{pill(totalPolls)}</p>
        </div>
        <div className="card">
          <h3>Active Engagement</h3>
          <p>{pill(activeEngagement)}</p>
        </div>
      </div>

      <div className="lower-section">
        <div className="content-card">
          <div className="card-header">
            <h3>Petition Status Breakdown</h3>
          </div>
          <ChartBox data={toPieData(petitionStatusCounts)} colors={COLORS} height={260} />
        </div>

        <div className="content-card">
          <div className="card-header">
            <h3>Poll Status Breakdown</h3>
          </div>
          <ChartBox data={toPieData(pollStatusCounts)} colors={COLORS} height={260} />
        </div>
      </div>
    </div>
  );
}

export default Reports;
