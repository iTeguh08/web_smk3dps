import React from "react";
import { X } from "lucide-react";
import { Link } from "react-router-dom";

/* Facebook, LinkedIn, Instagram are not in lucide-react — use minimal brand-accurate SVGs */
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
      <rect x="2" y="9" width="4" height="12" rx="1" />
      <circle cx="4" cy="4" r="2" />
      <path d="M8 9h4v1.5a4 4 0 0 1 3-1.5c3 0 5 2 5 5V21h-4v-6c0-1.5-1-2-2-2s-2 .5-2 2v6H8z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

interface SocialLinkProps {
  label: string;
  href: string;
  children: React.ReactNode;
}

function SocialLink({ label, href, children }: SocialLinkProps) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex items-center justify-center w-7 h-7 text-gray-400 hover:text-[#1E3A8A] transition-colors duration-200 cursor-pointer"
    >
      {children}
    </a>
  );
}

export default function TopBar() {
  return (
    <div className="bg-[#F1F3F5] text-gray-500 text-xs border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-9">

          {/* Left: Social icons — 28px tap-friendly wrappers */}
          <div className="flex items-center gap-0.5">
            <SocialLink label="Facebook" href="#">
              <FacebookIcon />
            </SocialLink>
            <SocialLink label="Twitter / X" href="#">
              <X className="w-4 h-4" />
            </SocialLink>
            <SocialLink label="LinkedIn" href="#">
              <LinkedInIcon />
            </SocialLink>
            <SocialLink label="Instagram" href="#">
              <InstagramIcon />
            </SocialLink>
          </div>

          {/* Right: Utility links — hidden on mobile to keep bar clean */}
          <div className="hidden sm:flex items-center">
            {[
              { label: "Pengumuman", to: "/berita" },
              { label: "Layanan", to: "#" },
              { label: "Pusat Bantuan", to: "#" },
            ].map((item, i, arr) => (
              <span key={item.label} className="flex items-center">
                <Link
                  to={item.to}
                  className="hover:text-[#1E3A8A] transition-colors duration-200 cursor-pointer px-3 py-1"
                >
                  {item.label}
                </Link>
                {i < arr.length - 1 && <span className="text-gray-300">|</span>}
              </span>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
