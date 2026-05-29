import { X, Code2, Link2 } from "lucide-react";
import { siteConfig } from "@/lib/config";

const socialLinks = [
  { icon: X, href: siteConfig.social.twitter, label: "Twitter" },
  { icon: Code2, href: siteConfig.social.github, label: "GitHub" },
  { icon: Link2, href: siteConfig.social.linkedin, label: "LinkedIn" },
];

const columns = [
  {
    title: "Services",
    links: [
      { label: "Web Development", href: "#services" },
      { label: "UI/UX Design", href: "#services" },
      { label: "Mobile Apps", href: "#services" },
    ],
  },
  {
    title: "Work",
    links: [
      { label: "Pricing", href: "#pricing" },
      { label: "My Process", href: "#process" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Email Me", href: `mailto:${siteConfig.email}` },
      { label: "LinkedIn", href: siteConfig.social.linkedin },
      { label: "GitHub", href: siteConfig.social.github },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center shadow-lg">
                <span className="text-white font-black text-sm">{siteConfig.initials}</span>
              </div>
              <span className="text-white font-bold text-xl">
                <span className="gradient-text">{siteConfig.name}</span>
              </span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              {siteConfig.footerTagline}
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="w-8 h-8 glass rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-white text-sm font-semibold mb-4">{col.title}</h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-gray-500 hover:text-gray-300 text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-gray-600 text-sm">
            © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-gray-700 text-xs">
            Built with Next.js · Tailwind CSS · shadcn/ui
          </p>
        </div>
      </div>
    </footer>
  );
}
