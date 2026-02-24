import {
  Award,
  TrendingUp,
  Zap,
  MessageSquare,
  Layers,
  Headphones,
} from "lucide-react"

const reasons = [
  {
    icon: Award,
    title: "Experienced & Skilled Team",
    description:
      "Our seasoned professionals bring years of expertise in digital marketing, real estate, and legal consultancy.",
  },
  {
    icon: TrendingUp,
    title: "Result-Oriented Marketing Strategies",
    description:
      "Every strategy is data-driven and optimized for measurable results and maximum ROI.",
  },
  {
    icon: Zap,
    title: "Fast Approval Processing",
    description:
      "Our streamlined processes ensure quick turnaround on all documentation and approvals.",
  },
  {
    icon: MessageSquare,
    title: "Transparent Communication",
    description:
      "We keep you informed at every step with clear updates, reports, and open communication channels.",
  },
  {
    icon: Layers,
    title: "End-to-End Project Handling",
    description:
      "From concept to completion, we manage every aspect of your project seamlessly.",
  },
  {
    icon: Headphones,
    title: "Dedicated Client Support",
    description:
      "A dedicated support team is always available to address your queries and provide timely assistance.",
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-gradient-to-br from-[#0b1d3a] via-[#0e2a4d] to-[#0b1d3a] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-secondary/20 px-4 py-1.5 text-sm font-semibold text-secondary">
            Why Choose Us
          </span>
          <h2 className="mt-4 font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-primary-foreground text-balance">
            Why Choose{" "}
             <span className="text-secondary">Greenyas Consultancy Services & Solutions?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/70 leading-relaxed">
            We combine industry expertise with innovative solutions to deliver exceptional results
            for our clients.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <div
                key={reason.title}
                className="group relative rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-8 transition-all duration-300 hover:border-secondary/40 hover:bg-primary-foreground/10"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-secondary/10 text-secondary transition-colors duration-300 group-hover:bg-secondary group-hover:text-secondary-foreground">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 font-heading text-xl font-semibold text-primary-foreground">
                  {reason.title}
                </h3>
                <p className="text-sm leading-relaxed text-primary-foreground/60">
                  {reason.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
