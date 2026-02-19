import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Real Estate Developer",
    content:
      "GCS helped us generate 300+ quality leads in just 45 days. Highly professional team.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Property Owner",
    content:
      "The RERA approval process was smooth and stress-free thanks to their expert support.",
    rating: 5,
  },
  {
    name: "Arvind Menon",
    role: "Business Owner",
    content:
      "Our Google Ads ROI improved significantly after working with GCS.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-muted py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
            Testimonials
          </span>
          <h2 className="mt-4 font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground text-balance">
            What Our <span className="text-accent">Clients Say</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Hear from our satisfied clients across India who have transformed their businesses
            with our services.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:shadow-lg hover:border-secondary/50"
            >
              <Quote className="mb-5 h-10 w-10 text-secondary/30" />
              <div className="mb-5 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-secondary text-secondary"
                  />
                ))}
              </div>
              <p className="mb-8 text-base leading-relaxed text-muted-foreground">
                {`"${testimonial.content}"`}
              </p>
              <div className="flex items-center gap-4 border-t border-border pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-sm font-bold text-secondary">
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="font-heading font-semibold text-card-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
