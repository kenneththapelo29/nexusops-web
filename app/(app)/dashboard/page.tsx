"use client"
import { useEffect, useState } from "react"

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"

type KPIs = {
  total_leads: number; total_leads_delta: number
  hot_leads: number; hot_leads_delta: number
  conversion_rate: number; conversion_rate_delta: number
  avg_score: number; avg_score_delta: number
  pipeline_value: number; pipeline_value_delta: number
  workflows_active: number
}
type Lead = {
  id: string; name: string; email: string
  pipeline_stage: string; ai_score: number
  assigned_to: string; created_at: string
}
type Workflow = {
  id: string; name: string; status: string
  last_run: string; executions_today: number
  success_rate: number; trigger: string
}
type PipelineStage = { stage: string; count: number; value: number }
type ChartPoint = { date: string; leads: number; converted: number }

function scoreColor(score: number) {
  if (score >= 80) return "#4ade80"
  if (score >= 50) return "#fbbf24"
  return "#f87171"
}

function fmt(n: number) { return n.toLocaleString() }
function fmtDelta(n: number) { return (n > 0 ? "+" : "") + n.toFixed(1) + "%" }
function fmtTime(iso: string) {
  const d = new Date(iso)
  const diff = Math.floor((Date.now() - d.getTime()) / 60000)
  if (diff < 1) return "just now"
  if (diff < 60) return diff + "m ago"
  if (diff < 1440) return Math.floor(diff / 60) + "h ago"
  return Math.floor(diff / 1440) + "d ago"
}

function KpiCard({ label, value, delta, prefix = "" }: { label: string; value: string | number; delta: number; prefix?: string }) {
  const up = delta >= 0
  return (
    <div style={{ background: "#111110", border: "1px solid #2a2a28", borderRadius: 10, padding: "20px 24px" }}>
      <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6b6960", marginBottom: 10 }}>{label}</p>
      <p style={{ fontSize: 28, fontWeight: 600, color: "#f0ede8", letterSpacing: "-0.02em", fontFamily: "DM Serif Display, serif" }}>{prefix}{typeof value === "number" ? fmt(value) : value}</p>
      <p style={{ fontSize: 12, color: up ? "#4ade80" : "#f87171", marginTop: 6 }}>{fmtDelta(delta)} vs last week</p>
    </div>
  )
}

function MiniBar({ value, max }: { value: number; max: number }) {
  return (
    <div style={{ background: "#2a2a28", borderRadius: 4, height: 4, width: "100%", marginTop: 8 }}>
      <div style={{ background: "#d4a847", borderRadius: 4, height: 4, width: `${(value / max) * 100}%`, transition: "width 0.6s ease" }} />
    </div>
  )
}

export default function DashboardPage() {
  const [kpis, setKpis] = useState<KPIs | null>(null)
  const [leads, setLeads] = useState<Lead[]>([])
  const [workflows, setWorkflows] = useState<Workflow[]>([])
  const [pipeline, setPipeline] = useState<PipelineStage[]>([])
  const [chart, setChart] = useState<ChartPoint[]>([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<"leads" | "workflows">("leads")

  useEffect(() => {
    Promise.all([
      fetch(`${API}/reports/kpis`).then(r => r.json()),
      fetch(`${API}/leads?limit=8`).then(r => r.json()),
      fetch(`${API}/workflows`).then(r => r.json()),
      fetch(`${API}/reports/pipeline`).then(r => r.json()),
    ]).then(([k, l, w, p]) => {
      setKpis(k)
      setLeads(l.leads)
      setWorkflows(w.workflows)
      setPipeline(p.stages)
      setChart(p.chart_data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const maxCount = Math.max(...pipeline.map(s => s.count), 1)
  const chartMax = Math.max(...chart.map(c => c.leads), 1)

  if (loading) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ width: 32, height: 32, border: "2px solid #2a2a28", borderTop: "2px solid #d4a847", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 12px" }} />
        <p style={{ color: "#6b6960", fontSize: 13 }}>Loading dashboard...</p>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@300;400;500;600&family=DM+Mono&display=swap');
        * { box-sizing: border-box; }
        body { font-family: "DM Sans", sans-serif; }
        .tab-btn { background: none; border: none; cursor: pointer; padding: "8px 16px"; border-radius: 6px; font-size: 13px; font-weight: 500; transition: all 0.15s; }
        .tab-btn.active { background: #2a2a28; color: #f0ede8; }
        .tab-btn.inactive { color: #6b6960; }
        .tab-btn:hover { color: #f0ede8; }
        .action-btn { background: #1e1e1c; border: 1px solid #2a2a28; color: #9b9890; padding: 6px 12px; border-radius: 6px; font-size: 12px; cursor: pointer; transition: all 0.15s; }
        .action-btn:hover { border-color: #d4a847; color: #d4a847; }
        @keyframes spin { to { transform: rotate(360deg) } }
      `}</style>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontFamily: "DM Serif Display, serif", fontSize: 26, color: "#f0ede8", letterSpacing: "-0.02em", margin: 0 }}>Dashboard</h1>
          <p style={{ fontSize: 13, color: "#6b6960", marginTop: 4 }}>Revenue operations overview — updated live</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="action-btn">Export</button>
          <button className="action-btn" style={{ background: "#d4a847", borderColor: "#d4a847", color: "#111110" }}>+ Add Lead</button>
        </div>
      </div>

      {/* KPI Grid */}
      {kpis && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginBottom: 24 }}>
          <KpiCard label="Total Leads" value={kpis.total_leads} delta={kpis.total_leads_delta} />
          <KpiCard label="Hot Leads" value={kpis.hot_leads} delta={kpis.hot_leads_delta} />
          <KpiCard label="Conversion Rate" value={kpis.conversion_rate + "%"} delta={kpis.conversion_rate_delta} />
          <KpiCard label="Avg AI Score" value={kpis.avg_score} delta={kpis.avg_score_delta} />
          <KpiCard label="Pipeline Value" value={kpis.pipeline_value} delta={kpis.pipeline_value_delta} prefix="$" />
        </div>
      )}

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>

        {/* Pipeline Stages */}
        <div style={{ background: "#111110", border: "1px solid #2a2a28", borderRadius: 10, padding: 24 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: "#f0ede8", marginBottom: 20 }}>Pipeline Stages</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {pipeline.map(s => (
              <div key={s.stage}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, color: "#9b9890" }}>{s.stage}</span>
                  <div style={{ display: "flex", gap: 16 }}>
                    <span style={{ fontSize: 13, color: "#f0ede8", fontWeight: 500 }}>{s.count} leads</span>
                    <span style={{ fontSize: 13, color: "#6b6960" }}>${fmt(s.value)}</span>
                  </div>
                </div>
                <MiniBar value={s.count} max={maxCount} />
              </div>
            ))}
          </div>
        </div>

        {/* Lead Trend Chart */}
        <div style={{ background: "#111110", border: "1px solid #2a2a28", borderRadius: 10, padding: 24 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: "#f0ede8", marginBottom: 20 }}>Lead Trend — Last 7 Days</p>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 120 }}>
            {chart.map(c => (
              <div key={c.date} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: 100, gap: 2 }}>
                  <div style={{ width: "70%", background: "#d4a847", borderRadius: "3px 3px 0 0", height: `${(c.leads / chartMax) * 80}px`, transition: "height 0.5s ease" }} />
                  <div style={{ width: "70%", background: "#4ade80", borderRadius: "3px 3px 0 0", height: `${(c.converted / chartMax) * 80}px`, transition: "height 0.5s ease" }} />
                </div>
                <span style={{ fontSize: 10, color: "#6b6960", whiteSpace: "nowrap" }}>{c.date.split(" ")[1]}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 10, height: 10, background: "#d4a847", borderRadius: 2 }} /><span style={{ fontSize: 11, color: "#6b6960" }}>Leads</span></div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 10, height: 10, background: "#4ade80", borderRadius: 2 }} /><span style={{ fontSize: 11, color: "#6b6960" }}>Converted</span></div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: "#111110", border: "1px solid #2a2a28", borderRadius: 10, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 20px", borderBottom: "1px solid #2a2a28" }}>
          <div style={{ display: "flex", gap: 4 }}>
            <button className={`tab-btn ${tab === "leads" ? "active" : "inactive"}`} onClick={() => setTab("leads")}>Leads</button>
            <button className={`tab-btn ${tab === "workflows" ? "active" : "inactive"}`} onClick={() => setTab("workflows")}>Workflows</button>
          </div>
          <span style={{ fontSize: 12, color: "#6b6960" }}>{tab === "leads" ? leads.length + " records" : workflows.length + " workflows"}</span>
        </div>

        {/* Leads Table */}
        {tab === "leads" && (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #2a2a28" }}>
                {["Name", "Stage", "AI Score", "Assigned To", "Added"].map(h => (
                  <th key={h} style={{ padding: "10px 20px", textAlign: "left", fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#6b6960" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {leads.map((lead, i) => (
                <tr key={lead.id} style={{ borderBottom: i < leads.length - 1 ? "1px solid #1e1e1c" : "none", transition: "background 0.15s" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "#161614")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                  <td style={{ padding: "12px 20px" }}>
                    <p style={{ fontSize: 13, fontWeight: 500, color: "#f0ede8", margin: 0 }}>{lead.name}</p>
                    <p style={{ fontSize: 11, color: "#6b6960", margin: 0 }}>{lead.email}</p>
                  </td>
                  <td style={{ padding: "12px 20px" }}>
                    <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 4, background: "#1e1e1c", border: "1px solid #2a2a28", color: "#9b9890" }}>{lead.pipeline_stage}</span>
                  </td>
                  <td style={{ padding: "12px 20px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#1e1e1c", border: `2px solid ${scoreColor(lead.ai_score)}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ fontSize: 10, fontWeight: 700, color: scoreColor(lead.ai_score) }}>{lead.ai_score}</span>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "12px 20px", fontSize: 13, color: "#9b9890" }}>{lead.assigned_to}</td>
                  <td style={{ padding: "12px 20px", fontSize: 12, color: "#6b6960" }}>{fmtTime(lead.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Workflows Table */}
        {tab === "workflows" && (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #2a2a28" }}>
                {["Workflow", "Status", "Trigger", "Runs Today", "Success Rate", "Last Run"].map(h => (
                  <th key={h} style={{ padding: "10px 20px", textAlign: "left", fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#6b6960" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {workflows.map((wf, i) => (
                <tr key={wf.id} style={{ borderBottom: i < workflows.length - 1 ? "1px solid #1e1e1c" : "none" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "#161614")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                  <td style={{ padding: "12px 20px", fontSize: 13, fontWeight: 500, color: "#f0ede8" }}>{wf.name}</td>
                  <td style={{ padding: "12px 20px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: wf.status === "active" ? "#4ade80" : "#6b6960", animation: wf.status === "active" ? "pulse-dot 2s ease-in-out infinite" : "none" }} />
                      <span style={{ fontSize: 12, color: wf.status === "active" ? "#4ade80" : "#6b6960", textTransform: "capitalize" }}>{wf.status}</span>
                    </div>
                  </td>
                  <td style={{ padding: "12px 20px", fontSize: 12, color: "#6b6960" }}>{wf.trigger}</td>
                  <td style={{ padding: "12px 20px", fontSize: 13, color: "#f0ede8", fontFamily: "DM Mono, monospace" }}>{wf.executions_today}</td>
                  <td style={{ padding: "12px 20px" }}>
                    <span style={{ fontSize: 12, color: wf.success_rate >= 95 ? "#4ade80" : "#fbbf24" }}>{wf.success_rate}%</span>
                  </td>
                  <td style={{ padding: "12px 20px", fontSize: 12, color: "#6b6960" }}>{fmtTime(wf.last_run)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
