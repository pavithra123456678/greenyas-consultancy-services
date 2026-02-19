import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { serviceCategories } from "@/lib/services-data"

export const metadata: Metadata = {
  title: "Our Professional Services | GCS - Greenyass Consultancy Services",
  description:
    "Comprehensive digital marketing, real estate promotion and legal approval solutions. Explore our full range of services at GCS.",
}

export default function ServicesPage() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0b1d3a] via-[#0e2a4d] to-[#0b1d3a] pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="relative mx-auto max-w-7xl px-4 text-center lg:px-8">
          <span className="inline-block rounded-full bg-secondary/20 px-4 py-1.5 text-sm font-semibold text-secondary">
            What We Offer
          </span>
          <h1 className="mt-6 font-heading text-4xl font-bold text-primary-foreground md:text-5xl lg:text-6xl text-balance">
            Our Professional Services
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/70 leading-relaxed">
            Comprehensive digital marketing, real estate promotion and legal approval solutions
            tailored to help your business grow.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
        </div>
      </section>

      {/* Service Categories */}
      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {serviceCategories.map((category) => (
            <div key={category.key} className="mb-20 last:mb-0">
              <div className="mb-10 text-center">
                <h2 className="font-heading text-2xl font-bold text-foreground md:text-3xl">
                  {category.title}
                </h2>
                <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-secondary" />
              </div>
              <div
                className={`grid gap-6 ${
                  category.services.length <= 2
                    ? "mx-auto max-w-2xl grid-cols-1 sm:grid-cols-2"
                    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                }`}
              >
                {category.services.map((service) => {
                  const Icon = service.icon
                  return (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-secondary/50"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      <div className="relative">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors duration-300 group-hover:bg-secondary group-hover:text-secondary-foreground">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="mb-2 font-heading text-lg font-semibold text-card-foreground">
                          {service.name}
                        </h3>
                        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                          {service.shortDescription}
                        </p>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors group-hover:text-accent/80">
                          Learn More
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
