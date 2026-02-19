import {
  MessageCircle,
  ClipboardList,
  Rocket,
  BarChart3,
  HeadphonesIcon,
} from "lucide-react"

const steps = [
  {
    icon: MessageCircle,
    step: "01",
    title: "Consultation",
    description: "Understanding your business goals.",
  },
  {
    icon: ClipboardList,
    step: "02",
    title: "Strategy Planning",
    description: "Custom marketing & approval roadmap.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Execution",
    description: "Campaign launch or documentation processing.",
  },
  {
    icon: BarChart3,
    step: "04",
    title: "Lead Generation / Approval Processing",
    description: "Delivering measurable results.",
  },
  {
    icon: HeadphonesIcon,
    step: "05",
    title: "Reporting & Support",
    description: "Continuous updates and optimization.",
  },
]

export function WorkingProcess() {
  return (
    <section id="process" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
            Our Process
          </span>
          <h2 className="mt-4 font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground text-balance">
            Our Working <span className="text-accent">Process</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            A proven step-by-step approach that ensures your project is delivered efficiently and
            with exceptional results.
          </p>
        </div>

        {/* Desktop horizontal layout */}
        <div className="mt-16 hidden lg:block">
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-[10%] right-[10%] top-[52px] h-0.5 bg-border" />
            <div className="grid grid-cols-5 gap-6">
              {steps.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.step}
                    className="group relative flex flex-col items-center text-center"
                  >
                    {/* Step circle */}
                    <div className="relative z-10 mb-6 flex h-[104px] w-[104px] flex-col items-center justify-center rounded-full border-2 border-border bg-card transition-all duration-300 group-hover:border-secondary group-hover:shadow-lg">
                      <Icon className="mb-1 h-6 w-6 text-accent transition-colors duration-300 group-hover:text-accent" />
                      <span className="text-xs font-bold text-muted-foreground">
                        Step {item.step}
                      </span>
                    </div>
                    <h3 className="mb-2 font-heading text-base font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet vertical layout */}
        <div className="mt-12 lg:hidden">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute bottom-0 left-8 top-0 w-0.5 bg-border" />
            <div className="flex flex-col gap-8">
              {steps.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.step} className="group relative flex gap-6">
                    {/* Step circle */}
                    <div className="relative z-10 flex h-16 w-16 flex-shrink-0 flex-col items-center justify-center rounded-full border-2 border-border bg-card transition-all duration-300 group-hover:border-secondary group-hover:shadow-lg">
                      <Icon className="h-5 w-5 text-accent" />
                    </div>
                    <div className="flex-1 rounded-xl border border-border bg-card p-5 transition-all duration-300 group-hover:border-secondary/50 group-hover:shadow-md">
                      <span className="mb-1 inline-block text-xs font-bold text-accent">
                        Step {item.step}
                      </span>
                      <h3 className="mb-1 font-heading text-lg font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
