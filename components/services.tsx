"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { serviceCategories } from "@/lib/services-data"

export function Services() {
  return (
    <section id="services" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
            Our Services
          </span>
          <h2 className="mt-4 font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground text-balance">
            Everything You Need to{" "}
            <span className="text-accent">Grow Your Business</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            From digital marketing to real estate promotion and legal approvals — we provide
            comprehensive solutions under one roof.
          </p>
        </div>

        {serviceCategories.map((category) => (
          <div key={category.key} className="mt-16">
            <h3 className="mb-8 text-center font-heading text-xl font-semibold text-foreground md:text-2xl">
              {category.title}
            </h3>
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
                    className="group relative overflow-hidden rounded-xl border border-gray-100 bg-white/90 backdrop-blur-sm p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-secondary/50"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors duration-300 group-hover:bg-secondary group-hover:text-secondary-foreground">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h4 className="mb-2 font-heading text-lg font-semibold text-card-foreground">
                        {service.name}
                      </h4>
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

        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            View All Services
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
