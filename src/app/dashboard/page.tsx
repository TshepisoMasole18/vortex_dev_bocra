"use client";

import { useState } from "react";
import { PageIntro } from "@/components/page-intro";
import { dashboardStatsBySector, operatorRiskScores } from "@/lib/data";
import { Activity, AlertTriangle, CheckCircle2, TrendingUp, TrendingDown, Users, FileText, SignalHigh } from "lucide-react";

export default function DashboardPage() {
  const [activeSector, setActiveSector] = useState("All");
  const sectors = ["All", "Telecommunications", "Broadcasting", "Postal", "Internet"];

  const { globalMetrics, operatorInsights } = dashboardStatsBySector[activeSector];

  const filteredRiskScores = activeSector === "All"
    ? operatorRiskScores
    : operatorRiskScores.filter(op => op.sector === activeSector);

  return (
    <div className="bg-neutral-50 min-h-screen pb-24">
      <PageIntro
        eyebrow="Intelligence Hub"
        title="Regulatory Dashboard"
        description="Real-time monitoring of sector performance, compliance metrics, and consumer resolution rates across all licensed operations in Botswana."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Dashboard" },
        ]}
      />

      <div className="container mx-auto max-w-7xl px-4 md:px-6 pt-12 space-y-12">
        
        {/* Universal Filter */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-slate-800">Filter Dashboard:</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
            {sectors.map((sector) => (
              <button
                key={sector}
                onClick={() => setActiveSector(sector)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  activeSector === sector
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {sector}
              </button>
            ))}
          </div>
        </div>

        {/* Global Key Metrics Grid */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Activity className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-slate-900">{activeSector === "All" ? "Overall" : activeSector} Sector Metrics</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {globalMetrics.map((metric: { label: string; value: string; trend: string; isPositive: boolean }, i: number) => (
              <div key={i} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition">
                <p className="text-sm font-semibold text-slate-500">{metric.label}</p>
                <div className="mt-4 flex items-end justify-between">
                  <h3 className="text-3xl font-bold text-slate-900">{metric.value}</h3>
                  <div className={`flex items-center gap-1 text-sm font-bold ${metric.isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
                    {metric.isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                    {metric.trend}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Consumer & Operator Insights */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Most Complaints Card */}
          <section className="rounded-[2.5rem] bg-red-50 border border-red-100 p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold text-red-950">Operator Watchlist (Most Complaints)</h2>
              </div>
              
              <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-white">
                <p className="text-sm font-bold uppercase tracking-widest text-red-500 mb-1">{operatorInsights.mostComplaints.sector}</p>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">{operatorInsights.mostComplaints.name}</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Volume ({operatorInsights.mostComplaints.period})</p>
                    <p className="text-xl font-bold text-slate-800">{operatorInsights.mostComplaints.volume.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Primary Issue</p>
                    <p className="text-lg font-bold text-slate-800">{operatorInsights.mostComplaints.primaryIssue}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Fastest Resolution Card */}
          <section className="rounded-[2.5rem] bg-blue-950 border border-blue-900 p-8 text-white relative overflow-hidden flex flex-col justify-center">
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-20 translate-y-1/2 translate-x-1/4" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-xl bg-blue-800/50 text-blue-300 flex items-center justify-center border border-white/10">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold text-blue-100">Excellence Highlight</h2>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                <p className="text-sm font-bold uppercase tracking-widest text-cyan-400 mb-1">Fastest Issue Resolution</p>
                <h3 className="text-3xl font-bold text-white mb-4">{operatorInsights.fastestResolution.name}</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-blue-200/70 font-medium">Sector</p>
                    <p className="text-lg font-bold text-white">{operatorInsights.fastestResolution.sector}</p>
                  </div>
                  <div>
                    <p className="text-xs text-blue-200/70 font-medium">Avg. Resolution Time</p>
                    <p className="text-lg font-bold text-cyan-300">{operatorInsights.fastestResolution.time}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Risk Scores Table */}
        <section className="pt-8">
          <div className="flex items-center gap-3 mb-8">
            <ShieldCheckIcon className="h-6 w-6 text-slate-700" />
            <h2 className="text-2xl font-bold text-slate-900">Operator Risk & Compliance Index</h2>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-bold tracking-wider">Operator Name</th>
                    <th scope="col" className="px-6 py-4 font-bold tracking-wider">Sector</th>
                    <th scope="col" className="px-6 py-4 font-bold tracking-wider">Compliance Score</th>
                    <th scope="col" className="px-6 py-4 font-bold tracking-wider">Risk Level</th>
                    <th scope="col" className="px-6 py-4 font-bold tracking-wider">Risk Index (0-100)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRiskScores.map((op, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition">
                      <td className="px-6 py-4 font-bold text-slate-900">{op.name}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600 ring-1 ring-inset ring-slate-500/10">
                          {op.sector}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium">{op.compliance}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${
                          op.level === "Low Risk" ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20" :
                          op.level === "Medium Risk" ? "bg-amber-50 text-amber-700 ring-amber-600/20" :
                          "bg-red-50 text-red-700 ring-red-600/20"
                        }`}>
                          {op.level}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-24 bg-slate-100 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                op.score >= 80 ? 'bg-emerald-500' :
                                op.score >= 60 ? 'bg-amber-500' : 'bg-red-500'
                              }`} 
                              style={{ width: `${op.score}%` }}
                            />
                          </div>
                          <span className="font-bold text-slate-900">{op.score}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredRiskScores.length === 0 && (
                <div className="py-12 text-center text-slate-500">
                  <p className="font-medium">No operator data available for this sector.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function ShieldCheckIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
