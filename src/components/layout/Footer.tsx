import { Link } from "react-router";
import { Mail, Phone, MapPin, Twitter, Linkedin, Youtube, Instagram, Shield, CreditCard, ArrowRight } from "lucide-react";
import { Recycle } from "lucide-react";

const footerLinks = [
  {
    heading: "Products",
    links: [
      { label: "iPhone Parts", to: "/category/iphone-parts" },
      { label: "Samsung Parts", to: "/category/samsung-parts" },
      { label: "Google Pixel Parts", to: "/category/google-parts" },
      { label: "iPad & Tablet", to: "/category/ipad-parts" },
      { label: "MacBook & Laptop", to: "/category/macbook-parts" },
      { label: "Repair Tools", to: "/category/tools" },
      { label: "Cables & Accessories", to: "/category/accessories" },
      { label: "Soldering Equipment", to: "/category/soldering" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Trade Accounts", to: "/about" },
      { label: "Volume Pricing", to: "/about" },
      { label: "Technical Support", to: "/contact" },
      { label: "Returns & Warranty", to: "/faq" },
      { label: "Bulk Ordering", to: "/contact" },
      { label: "Order Tracking", to: "/orders" },
      { label: "LCD Buyback", to: "/lcd-buyback" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About MobileSentrix", to: "/about" },
      { label: "Quality Standards", to: "/quality" },
      { label: "Contact Us", to: "/contact" },
      { label: "Blog", to: "/blog" },
      { label: "FAQ", to: "/faq" },
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms of Service", to: "/terms" },
      { label: "Return Policy", to: "/return-policy" },
      { label: "Trademark Disclaimer", to: "/trademark-disclaimer" },
      { label: "API Consumers", to: "/api-consumers" },
    ],
  },
];

const socials = [
  { Icon: Twitter, href: "#", label: "Twitter" },
  { Icon: Linkedin, href: "#", label: "LinkedIn" },
  { Icon: Instagram, href: "#", label: "Instagram" },
  { Icon: Youtube, href: "#", label: "YouTube" },
];

const paymentIcons = ["VISA", "MC", "AMEX", "PayPal", "Apple Pay", "GPay"];

export function Footer() {
  return (
    <footer className="bg-[#0A0F2C] text-white">
      {/* CTA Band */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold">Open a trade account</h3>
              <p className="text-gray-400 mt-1 text-sm">Unlock tiered pricing, NET-30 invoicing and a dedicated account manager.</p>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors shrink-0"
            >
              Apply for trade account <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <span className="text-white font-bold">MS</span>
              </div>
              <span className="font-bold text-xl">
                Mobile<span className="text-blue-400">Sentrix</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              UK's #1 wholesale supplier of mobile phone repair parts and tools. Trade-priced, OEM-grade, same-day dispatch from Manchester.
            </p>
            <div className="mt-6 space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2.5">
                <MapPin size={14} className="text-blue-400 shrink-0" />
                Unit 7, Trafford Park, Manchester M17 1RB
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={14} className="text-blue-400 shrink-0" />
                +44 (0) 161 555 0188
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={14} className="text-blue-400 shrink-0" />
                hello@mobilesentrix.co.uk
              </div>
            </div>
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-blue-600 flex items-center justify-center transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((col) => (
            <div key={col.heading}>
              <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">{col.heading}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-gray-400 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © 2026 MobileSentrix Ltd. Registered in England & Wales No. 10934812. VAT No. GB 298 123 456.
          </p>
          <div className="flex items-center gap-3">
            <Shield size={14} className="text-gray-500" />
            <span className="text-xs text-gray-500">Secure payments:</span>
            {paymentIcons.map((p) => (
              <span key={p} className="text-[10px] font-bold text-gray-400 border border-white/10 rounded px-1.5 py-0.5">
                {p}
              </span>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 lg:px-6 pb-5 flex flex-wrap items-center gap-x-4 gap-y-1">
          {[
            { label: "Privacy Policy", to: "/privacy" },
            { label: "Terms of Service", to: "/terms" },
            { label: "Return Policy", to: "/return-policy" },
            { label: "Trademark Disclaimer", to: "/trademark-disclaimer" },
            { label: "API Consumers", to: "/api-consumers" },
          ].map((link, i, arr) => (
            <span key={link.label} className="flex items-center gap-4">
              <Link to={link.to} className="text-[11px] text-gray-600 hover:text-gray-300 transition-colors">
                {link.label}
              </Link>
              {i < arr.length - 1 && <span className="text-gray-700 text-[11px]">·</span>}
            </span>
          ))}
        </div>

      </div>
    </footer>
  );
}