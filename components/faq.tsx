import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How long does RERA approval take?",
    answer:
      "The RERA approval process typically takes 4-6 weeks depending on the complexity of the project and the state regulations. Our team ensures all documentation is properly prepared to minimize delays and streamline the approval process.",
  },
  {
    question: "What is the minimum budget required for Meta or Google Ads?",
    answer:
      "We recommend a minimum monthly budget of INR 10,000-15,000 for Meta Ads and INR 15,000-20,000 for Google Ads to see meaningful results. However, we customize budgets based on your specific goals, target audience, and industry competition.",
  },
  {
    question: "Do you handle complete land documentation?",
    answer:
      "Yes, we provide end-to-end land documentation services including title verification, sale deed preparation, encumbrance certificates, and all necessary legal paperwork required for property transactions.",
  },
  {
    question: "How many leads can I expect per month?",
    answer:
      "Lead volume depends on your industry, budget, and target market. On average, our clients see 100-300+ quality leads per month through our optimized digital campaigns. We focus on lead quality over quantity to ensure higher conversion rates.",
  },
  {
    question: "Do you provide website maintenance?",
    answer:
      "Yes, we offer comprehensive website maintenance packages that include security updates, performance optimization, content updates, and technical support to keep your website running smoothly and efficiently.",
  },
  {
    question: "How can I get started?",
    answer:
      "Getting started is easy! Simply fill out our contact form, call us at +91 74185 02019, or reach out via WhatsApp. We offer a free initial consultation to understand your needs and recommend the best solutions for your business.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-accent-foreground">
            FAQ
          </span>
          <h2 className="mt-4 font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground text-balance">
            Frequently Asked <span className="text-accent">Questions</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Find answers to common questions about our services and processes.
          </p>
        </div>

        <div className="mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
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
  )
}
