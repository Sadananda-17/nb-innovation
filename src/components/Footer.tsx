import React from "react";
import Link from "next/link";
import { Mail, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { BrandLogo, InstagramIcon } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-[#07080A] text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <BrandLogo dark />
          <p className="text-sm leading-relaxed text-zinc-400">
            Where Food Ideas Become Future Brands. Complete food product R&amp;D,
            white-label &amp; private-label manufacturing support, recipe
            formulation, FSSAI labelling, testing, machinery guidance, and
            packaging for juices, kurkure snacks, frozen foods, millet mixes,
            spices &amp; more.
          </p>
          <p className="text-xs text-zinc-500">
            Founded by <span className="text-zinc-200 font-medium">Nandan Bandal</span>{" "}
            &bull; Serving Karnataka (Bengaluru, Mysuru, Hubballi-Dharwad,
            Belagavi, Mangaluru) &amp; Pan-India
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-white mb-4">
            Ecosystem
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/services" className="hover:text-emerald-400 transition-colors">15 Innovation Services</Link></li>
            <li><Link href="/white-label-food-manufacturing" className="hover:text-emerald-400 transition-colors">White-Label Food Manufacturing</Link></li>
            <li><Link href="/categories" className="hover:text-emerald-400 transition-colors">10 Food Categories</Link></li>
            <li><Link href="/journey" className="hover:text-emerald-400 transition-colors">11-Stage Idea-to-Market</Link></li>
            <li><Link href="/fssai" className="hover:text-emerald-400 transition-colors">FSSAI Compliance Guide</Link></li>
            <li><Link href="/guides" className="hover:text-emerald-400 transition-colors">Food Brand &amp; R&amp;D Guides</Link></li>
            <li><Link href="/testing-equipment" className="hover:text-emerald-400 transition-colors">Testing Equipment Lab</Link></li>
            <li><Link href="/machinery" className="hover:text-emerald-400 transition-colors">Food Processing Machinery</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-white mb-4">
            Company &amp; Portals
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-emerald-400 transition-colors">About &amp; Founder</Link></li>
            <li><Link href="/portfolio" className="hover:text-emerald-400 transition-colors">Our Work &amp; Portfolio</Link></li>
            <li><Link href="/gallery" className="hover:text-emerald-400 transition-colors">Curated Gallery</Link></li>
            <li><Link href="/dashboard" rel="nofollow" className="hover:text-emerald-400 transition-colors">Client Dashboard</Link></li>
            <li><Link href="/admin" rel="nofollow" className="hover:text-emerald-400 transition-colors">Admin Portal</Link></li>
            <li><Link href="/contact" className="hover:text-emerald-400 transition-colors">Free Consultation</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-white mb-4">
            Direct Contact
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href="mailto:nandanbandal123@gmail.com"
                className="inline-flex items-center gap-2.5 hover:text-emerald-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="break-all">nandanbandal123@gmail.com</span>
              </a>
            </li>
            <li>
              <a
                href="tel:+918762784848"
                className="inline-flex items-center gap-2.5 hover:text-emerald-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+91 8762784848</span>
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/918762784848"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-emerald-400 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WhatsApp Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/foodtechx.33?cnvx=OWRic2s0Zm5mMmQ0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-emerald-400 transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>@foodtechx.33</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-zinc-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>&copy; {new Date().getFullYear()} NB INNOVATION. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/legal/privacy" className="hover:text-zinc-300">Privacy Policy</Link>
            <Link href="/legal/terms" className="hover:text-zinc-300">Terms &amp; Conditions</Link>
            <Link href="/legal/cookies" className="hover:text-zinc-300">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
