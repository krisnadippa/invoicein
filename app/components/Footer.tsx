"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";

interface FooterLink {
  label: string;
  href: string;
  badge?: string;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

const footerColumns: FooterColumn[] = [
  {
    title: "Fitur & Layanan",
    links: [
      { label: "Pembuat Invoice Instan", href: "/register" },
      { label: "Hitung DP & Pajak", href: "/register", badge: "Baru" },
      { label: "Export PDF Siap Cetak", href: "/register" },
      { label: "Rekapitulasi Arus Kas", href: "/register" },
    ],
  },
  {
    title: "Solusi Usaha",
    links: [
      { label: "Tour & Travel Agent", href: "/register" },
      { label: "Freelancer & Kreatif", href: "/register" },
      { label: "Jasa & Konsultan IT", href: "/register" },
      { label: "UMKM & Bisnis Retail", href: "/register" },
    ],
  },
  {
    title: "Perusahaan",
    links: [
      { label: "Tentang Kami", href: "/register" },
      { label: "Panduan Pengguna", href: "/register" },
      { label: "Syarat & Ketentuan", href: "/register" },
      { label: "Kebijakan Privasi", href: "/register" },
    ],
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer" id="footer">
      <div className="container-inner">
        <div className="footer-top">
          {/* Brand & Value Proposition Column */}
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              <Image
                src="/images/logoin2.png"
                alt="Logo Invoice.In"
                width={36}
                height={36}
                style={{ objectFit: "contain" }}
              />
              <span>Invoice.In</span>
            </Link>

            <p className="footer-tagline">
              Platform pembuatan invoice profesional, otomatisasi uang muka (DP), perhitungan PPN/PPh, dan manajemen penagihan untuk mempercepat arus kas bisnis di Indonesia.
            </p>
          </div>

          {/* Categorized Links Grid */}
          <div className="footer-links-grid">
            {footerColumns.map((col) => (
              <div className="footer-col" key={col.title}>
                <h4>{col.title}</h4>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="footer-link-item">
                        <span>{link.label}</span>
                        {link.badge && (
                          <span className="footer-link-badge">{link.badge}</span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-info">
            <div className="footer-copyright">
              <span suppressHydrationWarning>
                &copy; {new Date().getFullYear()} Invoice.In
              </span>
              <span className="footer-dot-sep">•</span>
              <span>Hak Cipta Dilindungi</span>
            </div>
            <span className="footer-credit">
              Dirancang untuk efisiensi bisnis, transparansi invoice, dan penagihan tepat waktu.
            </span>
          </div>

          <div className="footer-actions">
            <div className="footer-social" aria-label="Media Sosial">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="Twitter / X"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="LinkedIn"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="Instagram"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="GitHub"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
            </div>

            <button
              onClick={scrollToTop}
              type="button"
              className="footer-back-to-top"
              aria-label="Kembali ke atas"
            >
              <span>Ke Atas</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

