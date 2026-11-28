
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";

const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Pricing", href: "/pricing" },
      { label: "Explore Categories", href: "/categories" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
      { label: "Our Story", href: "/about" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "Documentation", href: "/docs" },
      { label: "FAQs", href: "/faq" },
      { label: "Support", href: "mailto:thecodershub.bu@gmail.com" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
];

function Footer() {
  return (
    <footer className="bg-[#0B1224] text-white">
      <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">

        {/* Main Footer */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] lg:gap-10">

          {/* Brand Section */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">

            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#1746F5] to-[#0799ED] shadow-lg shadow-blue-500/20">
                <ShoppingBag size={21} />
              </span>

              <span className="text-xl font-bold tracking-tight">
                Zy<span className="text-blue-400">Cart</span>
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-xs leading-6 text-slate-400">
              Your business deserves a better way to sell online.
              Build, customize and grow your online store with
              powerful tools — all in one place.
            </p>

            {/* Social Media Icons */}
            <div className="mt-5 flex items-center gap-3">

              <a
                href="https://www.instagram.com/thecodershub_/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-pink-400/40 hover:bg-pink-500/15 hover:text-pink-400"
              >
                <FaInstagram size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/the-coders-hub-club-41354a362/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-blue-400"
              >
                <FaLinkedinIn size={19} />
              </a>

            </div>
          </div>

          {/* Footer Link Groups */}
          {footerGroups.map((group) => (
            <div key={group.title}>

              <h3 className="mb-4 text-xs font-semibold text-white">
                {group.title}
              </h3>

              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-[11px] text-slate-400 transition hover:text-blue-300"
                    >
                      {link.label}

                      <ArrowUpRight
                        size={11}
                        className="opacity-0 transition group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>

        {/* Contact Information */}
        <div className="mt-9 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">

          <a
            href="mailto:thecodershub.bu@gmail.com"
            className="flex items-center gap-2 text-[11px] text-slate-400 transition hover:text-blue-300"
          >
            <Mail size={14} />
            thecodershub.bu@gmail.com
          </a>

          <span className="flex items-center gap-2 text-[11px] text-slate-400">
            <MapPin size={14} />
            Bundelkhand University, Jhansi
          </span>

        </div>

        {/* Copyright */}
        <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-5 text-[10px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {new Date().getFullYear()} ZyCart. All rights reserved.
          </p>

          <p>
            Designed to help your business grow.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
