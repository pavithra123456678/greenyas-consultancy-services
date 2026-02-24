import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Phone, MessageCircle, ArrowLeft, TrendingUp, Target, Shield, CheckCircle2, Layers, BarChart3, Sparkles, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { services, getServiceBySlug } from "@/lib/services-data"

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const { slug } = params
  const service = getServiceBySlug(slug)
  if (!service) {
    return { title: "Service Not Found | Greenyas Consultancy Services & Solutions" }
  }
  return {
    title: service.metaTitle,
    description: service.metaDescription,
  }
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  const Icon = service.icon

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0b1d3a] via-[#0e2a4d] to-[#0b1d3a] pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <Link
            href="/services"
            className="mb-8 inline-flex items-center gap-2 text-sm text-primary-foreground/60 transition-colors hover:text-secondary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Services
          </Link>
          <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:gap-8">
            <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
              <Icon className="h-10 w-10" />
            </div>
            <div>
              <h1 className="font-heading text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl text-balance">
                {service.headline || service.name}
              </h1>
              <p className="mt-3 max-w-2xl text-lg text-primary-foreground/70 leading-relaxed">
                {service.tagline}
              </p>
              <div className="mt-6">
                <Button
                  asChild
                  size="lg"
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8 py-6 text-base font-semibold"
                >
                  <Link href="/#contact">
                    Get Free Consultation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
              {service.heroBadges && service.heroBadges.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-3">
                  {service.heroBadges.map((badge) => (
                    <span key={badge} className="text-sm text-primary-foreground/60">
                      {"✔"} {badge}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-primary-foreground/50">
                  Performance-driven marketing focused on real results.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* About This Service */}
      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
              About This Service
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-foreground md:text-4xl text-balance">
              What We Offer in{" "}
              <span className="text-accent">{service.name}</span>
            </h2>
          </div>
          <div className="mt-10">
            {/* First paragraph as intro */}
            {service.aboutParagraphs[0] && (
              <p className="text-muted-foreground leading-relaxed">
                {service.aboutParagraphs[0]}
              </p>
            )}

            {/* Key highlights as scannable bullets */}
            {service.highlights && service.highlights.length > 0 && (
              <ul className="mt-6 space-y-3">
                {service.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary text-xs font-bold">{"✓"}</span>
                    <span className="leading-relaxed">{highlight}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Remaining paragraphs */}
            {service.aboutParagraphs.slice(1).map((paragraph, i) => (
              <p key={i} className="mt-5 text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-muted py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
              Benefits
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-foreground md:text-4xl text-balance">
              Why Choose Our{" "}
              <span className="text-accent">{service.name}</span> Service
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {service.benefits.map((benefit) => {
              const BenefitIcon = benefit.icon
              return (
                <div
                  key={benefit.title}
                  className="group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-secondary/50"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors duration-300 group-hover:bg-secondary group-hover:text-secondary-foreground">
                    <BenefitIcon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-heading text-lg font-semibold text-card-foreground">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      {service.whoItsFor && service.whoItsFor.length > 0 && (
        <section className="bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-5xl px-4 lg:px-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
                Ideal For
              </span>
              <h2 className="mt-4 font-heading text-2xl font-bold text-foreground md:text-3xl">
                Who This Service Is <span className="text-accent">Ideal For</span>
              </h2>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              {service.whoItsFor.map((item) => (
                <span
                  key={item}
                  className="rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-secondary/50"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Differentiators */}
      {service.differentiators && (
        <section className="bg-background py-20 lg:py-28">
          <div className="mx-auto max-w-5xl px-4 lg:px-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
                Our Edge
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold text-foreground md:text-4xl text-balance">
                {service.differentiators.title}
              </h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.differentiators.items.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-secondary/50"
                >
                  <Zap className="h-5 w-5 text-secondary flex-shrink-0" />
                  <span className="font-medium text-card-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Metrics */}
      {service.metrics && (
        <section className="bg-muted py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 lg:px-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
                Performance
              </span>
              <h2 className="mt-4 font-heading text-2xl font-bold text-foreground md:text-3xl">
                {service.metrics.title}
              </h2>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              {service.metrics.items.map((item) => (
                <span
                  key={item}
                  className="rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-secondary/50"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tech Stack */}
      {service.techStack && service.techStack.length > 0 && (
        <section className="bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-5xl px-4 lg:px-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
                Our Stack
              </span>
              <h2 className="mt-4 font-heading text-2xl font-bold text-foreground md:text-3xl">
                Technologies We Work With
              </h2>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              {service.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-secondary/50"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Expected Results */}
      {service.expectedResults && service.expectedResults.length > 0 && (
        <section className="bg-background py-20 lg:py-28">
          <div className="mx-auto max-w-5xl px-4 lg:px-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
                {service.expectedResultsTitle ? "Why It Matters" : "Expected Results"}
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold text-foreground md:text-4xl text-balance">
                {service.expectedResultsTitle ? <>{service.expectedResultsTitle}</> : <>What Results You Can <span className="text-accent">Expect</span></>}
              </h2>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.expectedResults.map((result) => (
                <div
                  key={result}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-secondary/50"
                >
                  <TrendingUp className="h-5 w-5 text-secondary flex-shrink-0" />
                  <span className="font-medium text-card-foreground">{result}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Packages / Pricing */}
      {service.packages && service.packages.length > 0 && (
        <section className="bg-muted py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-4 lg:px-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
                Packages
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold text-foreground md:text-4xl text-balance">
                Website <span className="text-accent">Packages</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
                Transparent pricing to help you choose the right plan for your business.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {service.packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className="group rounded-xl border border-border bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-secondary/50"
                >
                  <h3 className="font-heading text-xl font-bold text-card-foreground">{pkg.name}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-center justify-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-secondary flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-lg font-bold text-accent">{pkg.price}</p>
                  <Link
                    href="/#contact"
                    className="mt-4 inline-block rounded-lg bg-secondary px-6 py-2.5 text-sm font-semibold text-secondary-foreground hover:bg-secondary/90 transition-colors"
                  >
                    Get Started
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Special Section (e.g. Real Estate angle) */}
      {service.specialSection && (
        <section className="bg-background py-20 lg:py-28">
          <div className="mx-auto max-w-5xl px-4 lg:px-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
                Specialized
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold text-foreground md:text-4xl text-balance">
                {service.specialSection.title}
              </h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {service.specialSection.items.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-secondary/50"
                >
                  <Layers className="h-5 w-5 text-secondary flex-shrink-0" />
                  <span className="font-medium text-card-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Budget Info / Pricing Transparency */}
      {service.budgetInfo && (
        <section className="bg-muted py-16 lg:py-20">
          <div className="mx-auto max-w-3xl px-4 lg:px-8">
            <div className="rounded-2xl border border-border bg-card p-8 lg:p-10 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                <BarChart3 className="h-7 w-7" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-card-foreground md:text-3xl">
                Recommended Budget
              </h3>
              <div className="mt-6 space-y-3">
                {service.budgetInfo.details.map((detail) => (
                  <p key={detail} className="text-lg text-muted-foreground">
                    {detail}
                  </p>
                ))}
              </div>
              <p className="mt-4 text-sm font-medium text-accent">
                {service.budgetInfo.description}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Our Process */}
      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
              Our Process
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-foreground md:text-4xl text-balance">
              How We Deliver{" "}
              <span className="text-accent">{service.name}</span>
            </h2>
          </div>
          <div className="mt-12 flex flex-col gap-6">
            {service.process.map((step, i) => (
              <div
                key={step.step}
                className="group flex gap-6"
              >
                {/* Step number */}
                <div className="relative flex flex-col items-center">
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full border-2 border-secondary bg-card text-lg font-bold text-accent font-heading transition-all duration-300 group-hover:bg-secondary group-hover:text-secondary-foreground">
                    {step.step}
                  </div>
                  {i < service.process.length - 1 && (
                    <div className="mt-2 h-full w-0.5 bg-border" />
                  )}
                </div>
                {/* Step content */}
                <div className="flex-1 rounded-xl border border-border bg-card p-6 transition-all duration-300 group-hover:border-secondary/50 group-hover:shadow-md">
                  <h3 className="mb-2 font-heading text-lg font-semibold text-card-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-muted py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
              FAQ
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-foreground md:text-4xl text-balance">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-12">
            <Accordion type="single" collapsible className="w-full">
              {service.faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-b border-border"
                >
                  <AccordionTrigger className="py-5 text-left font-heading font-semibold text-foreground hover:text-accent hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Proof Points / Why Businesses Choose Us */}
      {service.proofPoints && service.proofPoints.length > 0 && (
        <section className="bg-background py-20 lg:py-28">
          <div className="mx-auto max-w-5xl px-4 lg:px-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
                Why Us
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold text-foreground md:text-4xl text-balance">
                Why Businesses <span className="text-accent">Choose Us</span>
              </h2>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.proofPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-secondary/50"
                >
                  <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0" />
                  <span className="font-medium text-card-foreground">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What Results Can You Expect (generic fallback) */}
      {!service.expectedResults && (
      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
              Our Approach
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-foreground md:text-4xl text-balance">
              What Results Can You <span className="text-accent">Expect</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
              We focus on measurable outcomes that directly impact your business growth.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                <TrendingUp className="h-7 w-7" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-card-foreground">Measurable Growth</h3>
              <p className="mt-2 text-sm text-muted-foreground">Track real progress with transparent reporting and data-driven insights.</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                <Target className="h-7 w-7" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-card-foreground">Targeted Strategy</h3>
              <p className="mt-2 text-sm text-muted-foreground">Custom plans tailored to your industry, audience, and business goals.</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                <Shield className="h-7 w-7" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-card-foreground">Ongoing Support</h3>
              <p className="mt-2 text-sm text-muted-foreground">Continuous optimization and dedicated support throughout your journey.</p>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Final CTA */}
      <section className="bg-gradient-to-br from-[#0b1d3a] via-[#0e2a4d] to-[#0b1d3a] py-20 lg:py-28 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl text-balance">
            {service.ctaHeadline || <>Ready to Grow with {service.name}?</>}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300 leading-relaxed">
            {service.ctaDescription || <>Let{"'"} discuss your goals and build a strategy tailored for your business.</>}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="/#contact"
              className="px-8 py-3 bg-yellow-400 text-black font-semibold rounded-xl shadow-lg shadow-yellow-500/30 hover:scale-105 hover:bg-yellow-300 transition duration-300"
            >
              {service.ctaButtons?.consult || "Get Free Consultation"}
            </a>
            <a
              href="https://wa.me/918220378004?text=Hi%20I%20want%20to%20know%20more%20about%20your%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-[#25D366] text-white font-semibold rounded-xl shadow-lg hover:scale-105 hover:bg-[#20BD5A] transition duration-300"
            >
              {service.ctaButtons?.whatsapp || <>{"\ud83d\udcac"} WhatsApp Us</>}
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
