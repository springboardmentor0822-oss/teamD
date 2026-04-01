import React, { useEffect, useState, useRef } from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "../styles/reports.css";

ChartJS.register(ArcElement, Tooltip, Legend);

const backend = "http://localhost:5000";

function ReportsDashboard() {
  const [petitionStats, setPetitionStats] = useState(null);
  const [pollStats, setPollStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Refs for charts (IMPORTANT)
  const petitionRef = useRef(null);
  const pollRef = useRef(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [petRes, pollRes] = await Promise.all([
        fetch(`${backend}/api/petitions`),
        fetch(`${backend}/api/polls`)
      ]);

      const petData = await petRes.json();
      const pollData = await pollRes.json();

      const approved = petData.filter(p => p.status === "approved").length;
      const rejected = petData.filter(p => p.status === "rejected").length;
      const under_review = petData.filter(p => p.status === "under_review").length;

      setPetitionStats({
        total: petData.length,
        approved,
        rejected,
        under_review
      });

      const active = pollData.filter(
        p => new Date(p.closesOn) > new Date()
      ).length;

      const closed = pollData.filter(
        p => new Date(p.closesOn) < new Date()
      ).length;

      setPollStats({
        total: pollData.length,
        active,
        closed
      });

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /* ================= EXPORT CSV ================= */
  const exportCSV = () => {
    const rows = [
      ["Category", "Value"],
      ["Total Petitions", petitionStats.total],
      ["Approved", petitionStats.approved],
      ["Rejected", petitionStats.rejected],
      ["Under Review", petitionStats.under_review],
      ["Total Polls", pollStats.total],
      ["Active Polls", pollStats.active],
      ["Closed Polls", pollStats.closed]
    ];

    let csvContent =
      "data:text/csv;charset=utf-8," +
      rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.href = encodedUri;
    link.download = "reports_data.csv";
    document.body.appendChild(link);
    link.click();
  };

  /* ================= EXPORT PDF ================= */
  const exportPDF = () => {
    const doc = new jsPDF("p", "mm", "a4");

    doc.setFontSize(18);
    doc.text("Reports & Analytics", 14, 15);

    autoTable(doc, {
      startY: 25,
      head: [["Category", "Value"]],
      body: [
        ["Total Petitions", petitionStats.total],
        ["Approved", petitionStats.approved],
        ["Rejected", petitionStats.rejected],
        ["Under Review", petitionStats.under_review],
        ["Total Polls", pollStats.total],
        ["Active Polls", pollStats.active],
        ["Closed Polls", pollStats.closed]
      ]
    });

    // ✅ Convert charts to image
    const petitionImage =
      petitionRef.current.canvas.toDataURL("image/png");
    const pollImage =
      pollRef.current.canvas.toDataURL("image/png");

    doc.addPage();

    doc.setFontSize(16);
    doc.text("Petition Status Chart", 14, 20);
    doc.addImage(petitionImage, "PNG", 15, 30, 180, 80);

    doc.text("Poll Status Chart", 14, 125);
    doc.addImage(pollImage, "PNG", 15, 135, 180, 80);

    doc.save("reports_data.pdf");
  };

  if (loading) return <p>Loading...</p>;

  const petitionChart = {
    labels: ["Approved", "Rejected", "Under Review"],
    datasets: [
      {
        data: [
          petitionStats.approved,
          petitionStats.rejected,
          petitionStats.under_review
        ],
        backgroundColor: ["#2563eb", "#3b82f6", "#93c5fd"]
      }
    ]
  };

  const pollChart = {
    labels: ["Active", "Closed"],
    datasets: [
      {
        data: [pollStats.active, pollStats.closed],
        backgroundColor: ["#2563eb", "#93c5fd"]
      }
    ]
  };

  return (
    <div className="reports-page">

      <div className="header-section">
        <div>
          <h2>Reports & Analytics</h2>
          <p>Overview of petitions and polls engagement.</p>
        </div>

        <div className="export-buttons">
          <button className="btn csv-btn" onClick={exportCSV}>
            Export CSV
          </button>

          <button className="btn pdf-btn" onClick={exportPDF}>
            Export PDF
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h4>Total Petitions</h4>
          <p>{petitionStats.total}</p>
        </div>

        <div className="stat-card">
          <h4>Total Polls</h4>
          <p>{pollStats.total}</p>
        </div>

        <div className="stat-card">
          <h4>Active Polls</h4>
          <p>{pollStats.active}</p>
        </div>

        <div className="stat-card">
          <h4>Under Review</h4>
          <p>{petitionStats.under_review}</p>
        </div>
      </div>

      {/* ✅ WIDER CHART SECTION */}
      <div className="charts-container">

        <div className="chart-card wide-card">
          <h3>Petition Status</h3>
          <div style={{ height: "400px" }}>
            <Pie
              ref={petitionRef}
              data={petitionChart}
              options={{ responsive: true, maintainAspectRatio: false }}
            />
          </div>
        </div>

        <div className="chart-card wide-card">
          <h3>Poll Status</h3>
          <div style={{ height: "400px" }}>
            <Pie
              ref={pollRef}
              data={pollChart}
              options={{ responsive: true, maintainAspectRatio: false }}
            />
          </div>
        </div>

      </div>
    </div>
  );
}

export default ReportsDashboard;