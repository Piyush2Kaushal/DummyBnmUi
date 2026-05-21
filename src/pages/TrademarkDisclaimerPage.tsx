import { motion } from "motion/react";
import { Link } from "react-router";
import { Tag, AlertCircle, ArrowRight, ExternalLink } from "lucide-react";

const brands = [
  { name: "Apple", note: "iPhone, iPad, MacBook, iOS, and the Apple logo are trademarks of Apple Inc., registered in the US and other countries." },
  { name: "Samsung", note: "Samsung, Galaxy, and related marks are trademarks of Samsung Electronics Co., Ltd." },
  { name: "Google", note: "Google, Pixel, and Android are trademarks of Google LLC." },
  { name: "Sony", note: "Sony and Xperia are trademarks of Sony Corporation." },
  { name: "Huawei", note: "Huawei and related marks are trademarks of Huawei Technologies Co., Ltd." },
  { name: "OnePlus", note: "OnePlus and OxygenOS are trademarks of OnePlus Technology (Shenzhen) Co., Ltd." },
  { name: "Motorola", note: "Motorola and Moto are trademarks of Motorola Trademark Holdings, LLC." },
  { name: "LG", note: "LG and related marks are trademarks of LG Electronics Inc." },
  { name: "Nokia", note: "Nokia is a registered trademark of Nokia Corporation." },
  { name: "Microsoft", note: "Microsoft and Surface are trademarks of Microsoft Corporation." },
];

const sections = [
  {
    id: "general-disclaimer",
    title: "General Trademark Disclaimer",
    content: `MobileSentrix Ltd is an independent supplier of mobile phone and electronic device repair parts. We are not affiliated with, endorsed by, sponsored by, or otherwise connected to any of the original equipment manufacturers (OEMs) whose products we carry compatible parts for.

All product names, logos, brands, and registered trademarks mentioned on this website are the property of their respective owners. Their use on our website is for descriptive and compatibility identification purposes only — to communicate which devices our parts are designed to work with.

The use of any such trademark on our website does not imply any affiliation with or endorsement by the trademark owner.`,
  },
  {
    id: "compatible-parts",
    title: "Compatible vs. OEM Parts",
    content: `MobileSentrix supplies both Original Equipment Manufacturer (OEM) parts (sourced from authorised supply chains) and high-quality compatible (aftermarket) parts manufactured to OEM-equivalent specifications.

Where a part is listed as "OEM" or "Original", it is either sourced from the original manufacturer's supply chain or pulled from a device. Where a part is listed as "compatible", "aftermarket", or "OEM-quality", it is a third-party manufactured part designed to fit and function equivalently to the original.

We clearly indicate part type in every product listing. If you have questions about the origin of a specific part, please contact our sales team before ordering.`,
  },
  {
    id: "nominative-use",
    title: "Nominative Fair Use",
    content: `We rely on the principle of nominative fair use under UK and EU intellectual property law. This allows us to use third-party trademarks to truthfully describe the products our parts are compatible with, provided that:

1. The product or service in question is not readily identifiable without using the trademark.
2. We use only so much of the trademark as is reasonably necessary.
3. We do nothing that suggests sponsorship or endorsement by the trademark holder.

We believe our use of third-party trademarks on this website meets all three criteria. If you are a trademark owner and believe otherwise, please contact us at legal@mobilesentrix.co.uk.`,
  },
  {
    id: "ip-claims",
    title: "Intellectual Property Claims",
    content: `If you are a trademark owner or authorised representative and believe that any content on our website infringes your intellectual property rights, please send a written notice to:

MobileSentrix Ltd — Legal Department
Unit 7, Trafford Park, Manchester M17 1RB
Email: legal@mobilesentrix.co.uk

Your notice should include: identification of the trademark(s) concerned, the URL(s) of the allegedly infringing content, your contact information, and a statement of good faith belief that the use is not authorised.

We take all IP claims seriously and will respond within 10 business days.`,
  },
  {
    id: "own-ip",
    title: "MobileSentrix Intellectual Property",
    content: `The "MobileSentrix" name, logo, and all associated brand assets are trademarks of MobileSentrix Ltd, registered in England & Wales. Unauthorised use of our trademarks is prohibited and may result in legal action.

All website content, including product photographs produced by MobileSentrix, descriptive text, catalogue data, and design elements, is protected by copyright and may not be reproduced without written permission.

Permission requests may be directed to: legal@mobilesentrix.co.uk.`,
  },
];

export default function TrademarkDisclaimerPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0A0F2C] via-[#0D1845] to-[#0A1628] py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/25 rounded-full px-4 py-1.5 mb-6">
              <Tag size={14} className="text-blue-300" />
              <span className="text-blue-300 text-sm font-medium">Legal</span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">Trademark Disclaimer</h1>
            <p className="text-gray-400 text-sm">Last updated: 1 January 2026</p>
            <p className="text-gray-300 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
              MobileSentrix is an independent repair parts supplier. All third-party brand names referenced on this site are the property of their respective owners.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Notice */}
      <div className="border-b border-blue-100 bg-blue-50/50">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 py-4 flex items-start gap-3 text-sm text-blue-700">
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <p>MobileSentrix Ltd is not affiliated with, endorsed by, or an authorised reseller of Apple, Samsung, Google, or any other OEM listed on this site. Brand names are used solely for compatibility identification.</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <div className="grid lg:grid-cols-4 gap-10">
          {/* TOC */}
          <aside className="hidden lg:block">
            <div className="sticky top-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Contents</p>
              <nav className="space-y-1">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block text-xs text-gray-500 hover:text-blue-600 py-1 border-l-2 border-transparent hover:border-blue-400 pl-3 transition-colors"
                  >
                    {s.title}
                  </a>
                ))}
                <a
                  href="#brands"
                  className="block text-xs text-gray-500 hover:text-blue-600 py-1 border-l-2 border-transparent hover:border-blue-400 pl-3 transition-colors"
                >
                  Referenced Brands
                </a>
              </nav>
            </div>
          </aside>

          {/* Sections */}
          <div className="lg:col-span-3 space-y-10">
            {sections.map((section, i) => (
              <motion.section
                key={section.id}
                id={section.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b border-gray-100">{section.title}</h2>
                <div className="text-sm text-gray-600 leading-relaxed space-y-2">
                  {section.content.split("\n").map((line, j) => {
                    if (line.trim() === "") return null;
                    return <p key={j}>{line}</p>;
                  })}
                </div>
              </motion.section>
            ))}

            {/* Brand table */}
            <motion.section
              id="brands"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-lg font-bold text-gray-900 mb-3 pb-2 border-b border-gray-100">Referenced Third-Party Brands</h2>
              <p className="text-sm text-gray-500 mb-5">The following is a non-exhaustive list of trademarks referenced on our website for compatibility identification purposes.</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {brands.map((brand, i) => (
                  <motion.div
                    key={brand.name}
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm"
                  >
                    <div className="font-semibold text-gray-900 text-sm mb-1">{brand.name}</div>
                    <p className="text-xs text-gray-500 leading-relaxed">{brand.note}</p>
                  </motion.div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-4">Additional brand and trademark acknowledgements are available on request.</p>
            </motion.section>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-14 p-6 bg-gray-50 rounded-2xl border border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-gray-900 text-sm">Trademark concern?</p>
            <p className="text-xs text-gray-500 mt-0.5">Contact our legal team — we'll respond within 10 business days.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:legal@mobilesentrix.co.uk"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#0A0F2C] hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Email legal team <ExternalLink size={13} />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-gray-200 hover:border-blue-300 hover:text-blue-600 text-gray-700 text-sm font-semibold rounded-xl transition-colors"
            >
              Contact page <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
