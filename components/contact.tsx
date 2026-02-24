"use client"

import { useState } from "react"
import { Phone, Mail, MapPin, CheckCircle2, MessageCircle, X } from "lucide-react"
import emailjs from "@emailjs/browser"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const serviceOptions = [
  "Digital Marketing",
  "Web Development",
  "Meta Ads",
  "Google Ads",
  "Video Editing",
  "Lead Generation",
  "Land Promotion",
  "Land Advertisement",
  "Document Work",
  "DTCP Approval",
  "Land Conversion",
  "CMDA Approval",
  "RERA Approval",
  "Other",
]

const trustPoints = [
  "End-to-End Support",
  "Transparent Process",
  "Faster Approvals",
  "Measurable Marketing Results",
]

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  })
  const [showModal, setShowModal] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [error, setError] = useState("")
  const [sending, setSending] = useState(false)

  const validateForm = () => {
    if (!formData.name || !formData.phone || !formData.service || !formData.message) {
      setError("Please fill in all required fields.")
      return false
    }
    if (!/^\+?\d{10,15}$/.test(formData.phone.replace(/\s+/g, ""))) {
      setError("Please enter a valid phone number.")
      return false
    }
    if (formData.email && !formData.email.includes("@")) {
      setError("Please enter a valid email address.")
      return false
    }
    setError("")
    return true
  }

  const handleOpenModal = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      setShowModal(true)
    }
  }

  const sendToWhatsApp = () => {
    const message =
      `*New Consultation Request — Greenyas Consultancy Services & Solutions*\n\n` +
      `Name: ${formData.name}\n` +
      `Phone: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Service: ${formData.service}\n` +
      `Message: ${formData.message}`
    window.open(`https://wa.me/918220378004?text=${encodeURIComponent(message)}`, "_blank")
    completeSubmission()
  }

  const sendToEmail = () => {
    setSending(true)
    const templateParams = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      service: formData.service,
      message: formData.message,
    }
    emailjs
      .send("service_qymstih", "template_kk6g1i9", templateParams, "TKrXOXzvmtHnoYX1f")
      .then(() => {
        setSending(false)
        completeSubmission()
      })
      .catch((err) => {
        console.error("EmailJS error:", err)
        setSending(false)
        setShowModal(false)
        setError("Failed to send email. Please try WhatsApp instead.")
      })
  }

  const completeSubmission = () => {
    setShowModal(false)
    setShowConfirmation(true)
    if ((window as any).gtag) {
      (window as any).gtag("event", "contact_form_submit", {
        name: formData.name,
        service: formData.service,
      })
    }
    setTimeout(() => {
      setShowConfirmation(false)
      setFormData({ name: "", phone: "", email: "", service: "", message: "" })
    }, 3000)
  }

  return (
    <section id="contact" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">

        {/* Hero header */}
        <div className="text-center">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Let{"'"}s Discuss Your Project
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed text-[17px]">
            We help businesses and real estate developers grow with marketing and compliance support.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="mt-16 grid gap-16 lg:grid-cols-5">

          {/* Left — Contact Information */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-bold text-foreground">Contact Information</h3>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Mobile</p>
                  <a href="tel:+917418502019" className="mt-1 block font-semibold text-foreground hover:text-secondary transition-colors">
                    +91 74185 02019
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Office Landline</p>
                  <a href="tel:04446177803" className="mt-1 block font-semibold text-foreground hover:text-secondary transition-colors">
                    044-4617 7803
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Email</p>
                  <a href="mailto:gcsdigitalads@gmail.com" className="mt-1 block font-semibold text-foreground hover:text-secondary transition-colors">
                    gcsdigitalads@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Location</p>
                  <p className="mt-1 font-semibold text-foreground">Tamil Nadu, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-border bg-card p-6 lg:p-10">
              {showConfirmation ? (
                <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
                    <CheckCircle2 className="h-7 w-7 text-secondary" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    Consultation Request Sent!
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Our team will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleOpenModal} className="space-y-6">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium text-foreground">
                        Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="border-border bg-background text-foreground placeholder:text-muted-foreground/50 focus-visible:ring-secondary h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-medium text-foreground">
                        Phone Number <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="border-border bg-background text-foreground placeholder:text-muted-foreground/50 focus-visible:ring-secondary h-12"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-foreground">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="border-border bg-background text-foreground placeholder:text-muted-foreground/50 focus-visible:ring-secondary h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service" className="text-sm font-medium text-foreground">
                      Service Required <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) => setFormData({ ...formData, service: value })}
                    >
                      <SelectTrigger className="border-border bg-background text-foreground focus:ring-secondary h-12">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {serviceOptions.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium text-foreground">
                      Message <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your project..."
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="border-border bg-background text-foreground placeholder:text-muted-foreground/50 focus-visible:ring-secondary"
                    />
                  </div>

                  {error && (
                    <div className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
                      {error}
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold h-13 text-base rounded-xl"
                  >
                    Schedule Free Consultation
                  </Button>

                  <p className="text-center text-xs text-muted-foreground">
                    Response within 24 hours.
                  </p>

                  {/* Direct contact block */}
                  <div className="mt-6 pt-6 border-t border-border text-center">
                    <p className="text-sm font-medium text-muted-foreground">Prefer to contact directly?</p>
                    <div className="mt-3 space-y-1.5 text-sm text-foreground">
                      <p>
                        <span className="text-muted-foreground">Call:</span>{" "}
                        <a href="tel:+917418502019" className="font-medium hover:text-secondary transition-colors">+91 74185 02019</a>
                      </p>
                      <p>
                        <span className="text-muted-foreground">WhatsApp:</span>{" "}
                        <a href="https://wa.me/918220378004?text=Hi%20I%20want%20to%20know%20more%20about%20your%20services" target="_blank" rel="noopener noreferrer" className="font-medium hover:text-secondary transition-colors">+91 82203 78004</a>
                      </p>
                      <p>
                        <span className="text-muted-foreground">Email:</span>{" "}
                        <a href="mailto:gcsdigitalads@gmail.com" className="font-medium hover:text-secondary transition-colors">gcsdigitalads@gmail.com</a>
                      </p>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Trust section */}
        <div className="mt-20 text-center">
          <h3 className="text-xl md:text-2xl font-bold text-foreground">
            Why Clients Choose Greenyas
          </h3>
          <div className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-4">
            {trustPoints.map((point) => (
              <div key={point} className="flex items-center gap-2 text-[15px] text-muted-foreground">
                <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0" />
                {point}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Method Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="relative w-full max-w-md mx-4 rounded-2xl bg-white p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="text-2xl font-bold text-gray-800 text-center">
              Choose how you want to continue
            </h3>
            <p className="mt-2 text-gray-500 text-center text-sm">
              Pick your preferred contact method.
            </p>

            <div className="mt-8 flex gap-4">
              <button
                onClick={sendToWhatsApp}
                disabled={sending}
                className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white py-3.5 rounded-full font-semibold text-sm transition duration-300 disabled:opacity-50"
              >
                <MessageCircle className="h-4 w-4" />
                Continue on WhatsApp
              </button>
              <button
                onClick={sendToEmail}
                disabled={sending}
                className="flex-1 flex items-center justify-center gap-2 bg-[#0b1d3a] hover:bg-[#0e2a4d] text-white py-3.5 rounded-full font-semibold text-sm transition duration-300 disabled:opacity-50"
              >
                <Mail className="h-4 w-4" />
                {sending ? "Sending..." : "Send via Email"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
