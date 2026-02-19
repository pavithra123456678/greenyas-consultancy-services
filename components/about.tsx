import { CheckCircle2 } from "lucide-react"

export function About() {
  return (
    <section id="about" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-start gap-16 lg:grid-cols-2">

          {/* Left — Copy */}
          <div>
            <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
              About Us
            </span>
            <h2 className="mt-5 font-heading text-3xl font-bold text-foreground md:text-4xl lg:text-5xl text-balance leading-tight">
              Your Strategic Partner for{" "}
              <span className="text-accent">Growth & Compliance</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed text-[17px]">
              Greenyas Consultancy Services (GCS) helps businesses and real estate developers
              scale with confidence. From digital marketing and land promotion to government
              approvals and legal documentation — we deliver complete solutions under one roof.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed text-[17px]">
              We combine performance-driven marketing with deep regulatory expertise to ensure
              your projects grow faster and stay fully compliant.
            </p>

            {/* Stats row */}
            <div className="mt-10 grid grid-cols-3 gap-6">
              <div>
                <div className="font-heading text-3xl font-bold text-foreground">500+</div>
                <div className="mt-1 text-sm text-muted-foreground">Projects Supported</div>
              </div>
              <div>
                <div className="font-heading text-3xl font-bold text-foreground">50+</div>
                <div className="mt-1 text-sm text-muted-foreground">Real Estate Campaigns</div>
              </div>
              <div>
                <div className="font-heading text-3xl font-bold text-accent">100%</div>
                <div className="mt-1 text-sm text-muted-foreground">Compliance Commitment</div>
              </div>
            </div>
          </div>

          {/* Right — Trust Card */}
          <div className="relative lg:mt-4">
            <div
              className="rounded-2xl p-8 lg:p-12 transition-all duration-500 hover:-translate-y-1.5"
              style={{
                background: "linear-gradient(145deg, #0f2a45, #0c2238)",
                border: "1px solid rgba(255,255,255,0.05)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
              }}
            >
              <span className="inline-block rounded-full bg-yellow-400/10 px-4 py-1.5 text-sm font-semibold text-yellow-400">
                Why Clients Trust Us
              </span>
              <h3 className="mt-6 font-heading text-2xl font-bold text-white">
                Why Clients Trust Greenyas
              </h3>
              <ul className="mt-8 space-y-5">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-yellow-400" />
                  <span className="text-[15px] text-gray-300 leading-relaxed">End-to-End Digital & Legal Expertise</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-yellow-400" />
                  <span className="text-[15px] text-gray-300 leading-relaxed">Real Estate & Approval Specialists in Tamil Nadu</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-yellow-400" />
                  <span className="text-[15px] text-gray-300 leading-relaxed">Transparent Process & Measurable Results</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-yellow-400" />
                  <span className="text-[15px] text-gray-300 leading-relaxed">Government Regulation Compliance on Every Project</span>
                </li>
              </ul>
              <p className="mt-8 text-sm text-gray-400">
                Trusted by growing businesses across Tamil Nadu.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
