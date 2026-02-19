import { Phone } from "lucide-react"
import { SmartCallButton } from "./smart-call-button"

export function FinalCTA() {
  return (
    <section className="bg-gradient-to-br from-[#0b1d3a] via-[#0e2a4d] to-[#0b1d3a] py-20 lg:py-24 text-center text-white">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
          Let{"'"}s Discuss Your Project
        </h2>
        <p className="mt-4 text-gray-300 text-lg leading-relaxed">
          Have a digital campaign or approval requirement? Talk to our experts today.
        </p>

        <div className="mt-8 flex items-center justify-center gap-2 text-xl font-semibold text-yellow-400">
          <Phone className="h-5 w-5" />
          <SmartCallButton className="hover:text-yellow-300 transition-colors">
            +91 74185 02019
          </SmartCallButton>
        </div>

        <div className="mt-8">
          <a
            href="/#contact"
            className="inline-block px-10 py-4 bg-yellow-400 text-black font-bold text-base rounded-full shadow-lg shadow-yellow-400/20 hover:bg-yellow-300 transition duration-300"
          >
            Schedule Free Consultation
          </a>
        </div>
      </div>
    </section>
  )
}
