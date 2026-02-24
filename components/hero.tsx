import { CheckCircle2, UserCheck, FileCheck2, Timer } from "lucide-react"
import { SmartCallButton } from "./smart-call-button"

export function Hero() {
  return (
    <>
      <section id="home" className="relative bg-gradient-to-r from-[#0f1f35] to-[#0c2340] text-white overflow-hidden">
        {/* 1️⃣ Soft background glow for luxury feel */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,193,7,0.15),transparent_60%)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-16 md:pt-36 md:pb-20 text-center">

          <div className="relative after:absolute after:-z-10 after:w-[600px] after:h-[600px] after:bg-yellow-500/10 after:blur-3xl after:rounded-full after:top-[-200px] after:left-1/2 after:-translate-x-1/2">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            Comprehensive Digital, Real Estate <br />
            <span className="text-yellow-400">& Legal Solutions</span>
          </h1>
          </div>

          <p className="mt-6 text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Complete Digital Growth, Land Promotion & Legal Approval Support
            under one roof.
          </p>

          {/* 2️⃣ & 3️⃣ Premium buttons */}
          <div className="mt-10 flex flex-col sm:flex-row justify-center items-stretch gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-yellow-400 text-black font-semibold rounded-xl shadow-lg shadow-yellow-500/30 hover:scale-105 hover:bg-yellow-300 transition duration-300"
            >
              Get Free Consultation
            </a>

            <SmartCallButton
              className="inline-flex items-center justify-center px-8 py-3 border border-white/30 backdrop-blur-sm bg-white/5 rounded-xl hover:bg-white/10 transition duration-300"
            >
              {"📞"} Call Now
            </SmartCallButton>
          </div>

          {/* Trust section - honest & professional */}
          <p className="mt-10 text-gray-300 text-sm max-w-2xl mx-auto text-center leading-relaxed">
            Helping businesses and real estate projects grow with strategic marketing & compliance support.
          </p>

          {/* Feature icons in glass cards */}
          <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:scale-105 transition duration-300 flex flex-col items-center text-center">
              <CheckCircle2 className="mb-3 h-8 w-8 text-yellow-400" />
              <span className="font-semibold text-white text-sm">End-to-End Service Support</span>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:scale-105 transition duration-300 flex flex-col items-center text-center">
              <FileCheck2 className="mb-3 h-8 w-8 text-yellow-400" />
              <span className="font-semibold text-white text-sm">Transparent & Clear Process</span>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:scale-105 transition duration-300 flex flex-col items-center text-center">
              <UserCheck className="mb-3 h-8 w-8 text-yellow-400" />
              <span className="font-semibold text-white text-sm">Expert Consultation</span>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:scale-105 transition duration-300 flex flex-col items-center text-center">
              <Timer className="mb-3 h-8 w-8 text-yellow-400" />
              <span className="font-semibold text-white text-sm">Fast Approval Assistance</span>
            </div>
          </div>

          {/* Micro credibility strip */}
          <div className="mt-6 text-gray-400 text-sm">
            Based in Tamil Nadu {"•"} Serving Digital & Real Estate Clients
          </div>
        </div>
      </section>

    </>
  )
}
