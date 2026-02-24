import Link from "next/link"
import { Instagram } from "lucide-react"

const digitalServices = [
  { name: "Digital Marketing", href: "/services/digital-marketing" },
  { name: "Web Development", href: "/services/web-development" },
  { name: "Meta & Google Ads", href: "/services/meta-ads" },
  { name: "Video Editing", href: "/services/video-editing" },
  { name: "Lead Generation", href: "/services/lead-generation" },
]

const realEstateServices = [
  { name: "Land Promotion", href: "/services/land-promotion" },
  { name: "Land Advertisement", href: "/services/land-advertisement" },
  { name: "DTCP Approval", href: "/services/dtdc-approval" },
  { name: "CMDA Approval", href: "/services/cmd-approval" },
  { name: "RERA Registration", href: "/services/rera-approval" },
  { name: "Dry Land Conversion", href: "/services/dry-land-to-wet-land-conversion" },
  { name: "Document Work", href: "/services/document-work" },
]

export function Footer() {
  return (
    <footer className="bg-[#0c2238] text-gray-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-12">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4">

          {/* Column 1 — Brand */}
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight">
              Greenyas Consultancy Services & Solutions
            </h3>
            <p className="mt-4 text-sm leading-relaxed">
              Strategic digital marketing and real estate compliance solutions under one roof.
            </p>
            <p className="mt-3 text-sm leading-relaxed">
              Serving businesses and developers across Tamil Nadu.
            </p>
            <p className="mt-4 text-sm">Mon – Sat | 9AM – 7PM</p>
          </div>

          {/* Column 2 — Digital Services */}
          <div>
            <h4 className="text-base font-semibold text-white">Digital Services</h4>
            <ul className="mt-5 space-y-3">
              {digitalServices.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="text-sm hover:text-yellow-400 transition-colors duration-300">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Real Estate & Legal */}
          <div>
            <h4 className="text-base font-semibold text-white">Real Estate & Legal</h4>
            <ul className="mt-5 space-y-3">
              {realEstateServices.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="text-sm hover:text-yellow-400 transition-colors duration-300">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h4 className="text-base font-semibold text-white">Contact</h4>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Mobile</p>
                <a href="tel:+917418502019" className="mt-1 block text-gray-300 hover:text-yellow-400 transition-colors duration-300">
                  +91 74185 02019
                </a>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Office</p>
                <a href="tel:04446177803" className="mt-1 block text-gray-300 hover:text-yellow-400 transition-colors duration-300">
                  044-4617 7803
                </a>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Email</p>
                <a href="mailto:gcsdigitalads@gmail.com" className="mt-1 block text-gray-300 hover:text-yellow-400 transition-colors duration-300">
                  gcsdigitalads@gmail.com
                </a>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Follow Us</p>
              <a
                href="https://www.instagram.com/gcs_ads"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-gray-300 hover:text-yellow-400 transition-colors duration-300"
              >
                <Instagram className="h-5 w-5" />
                <span className="text-sm">@gcs_ads</span>
              </a>
            </div>

            <a
              href="/#contact"
              className="mt-7 inline-block px-6 py-3 bg-yellow-400 text-black font-semibold text-sm rounded-full shadow-lg shadow-yellow-400/15 hover:bg-yellow-300 transition duration-300"
            >
              Get Free Consultation
            </a>
          </div>

        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>&copy; 2026 Greenyas Consultancy Services & Solutions. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-gray-400 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="text-gray-600">|</span>
            <span className="hover:text-gray-400 transition-colors cursor-pointer">Terms & Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
