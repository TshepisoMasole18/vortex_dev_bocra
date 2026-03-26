import { PageIntro } from "@/components/page-intro";
import { complaintProcedure } from "@/lib/data";
import { CheckCircle2, Info, MessageSquare, Phone, Mail, MapPin, Building2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ComplaintsPage() {
  return (
    <div className="bg-neutral-50">
      <PageIntro
        eyebrow="Consumer Protection"
        title="How to file a complaint"
        description="BOCRA ensures that consumers receive quality services and are protected from unfair business practices. Follow our standard procedure to resolve issues with your service provider."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Consumer", href: "/consumer" },
          { label: "Complaint Procedure" },
        ]}
      />

      <section className="px-6 py-20">
        <div className="container mx-auto max-w-5xl space-y-24">
          
          {/* ── COMPLAINT CYCLE ──────────────────────────────────── */}
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">The Complaint Cycle</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
                A step-by-step guide to resolving your issues with communications service providers in Botswana.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {complaintProcedure.cycle.map((step) => (
                <div key={step.step} className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="absolute -top-4 left-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#0D6FA2] font-bold text-white">
                    {step.step}
                  </div>
                  <div className="mt-4 space-y-4">
                    <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{step.description}</p>
                    <div className="rounded-xl bg-slate-50 p-3 text-xs font-semibold text-slate-500">
                      <span className="text-[#236D43]">Requirement:</span> {step.requirements}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="rounded-[2rem] bg-[#8A1B29]/5 p-8 border border-[#8A1B29]/10">
              <div className="flex gap-4">
                <Info className="h-6 w-6 shrink-0 text-[#8A1B29]" />
                <p className="text-sm leading-7 text-[#8A1B29]">
                  <strong>Mandatory Step:</strong> By law, you must first give your service provider the opportunity to resolve your complaint. BOCRA will only intervene if the provider fails to resolve the issue within a reasonable timeframe (usually 14 days) or provides an unsatisfactory response.
                </p>
              </div>
            </div>
          </div>

          {/* ── HOW TO FILE ───────────────────────────────────────── */}
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-slate-900">How to file with BOCRA</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                If the internal provider process has been exhausted, you can reach out to our Compliance and Monitoring department through these official channels.
              </p>
              
              <div className="grid gap-4">
                {complaintProcedure.howToFile.map((method) => (
                  <div key={method.method} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#0D6FA2]/30 hover:shadow-sm">
                    <div className="mt-1">
                      {method.method === "Email" && <Mail className="h-5 w-5 text-[#0D6FA2]" />}
                      {method.method === "Phone" && <Phone className="h-5 w-5 text-[#236D43]" />}
                      {method.method === "In-Person" && <MapPin className="h-5 w-5 text-[#8A1B29]" />}
                      {method.method === "Online Portal" && <Building2 className="h-5 w-5 text-[#FDC41B]" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{method.method}</h4>
                      <p className="text-sm text-slate-600 mt-0.5">{method.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900">Information Needed</h3>
              <p className="mt-4 text-slate-600 leading-7">
                To ensure a swift investigation, please include the following in your notification to BOCRA:
              </p>
              <ul className="mt-8 space-y-4">
                {complaintProcedure.infoNeeded.map((info) => (
                  <li key={info} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#236D43] mt-0.5" />
                    <span className="text-slate-700 font-medium">{info}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-12">
                <Link
                  href="/consumer-portal"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-8 py-4 text-lg font-bold text-white transition hover:bg-slate-800"
                >
                  Go to Consumer Portal <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
