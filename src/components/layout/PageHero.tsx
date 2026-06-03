import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
}

export default function PageHero({ title, subtitle, breadcrumbs }: PageHeroProps) {
  return (
    <div className="bg-gradient-to-r from-[#0F2460] via-[#1E3A8A] to-[#2563EB] pt-20 md:pt-24 pb-12 md:pb-16 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-blue-200 text-xs mb-5 font-[Work_Sans] flex-wrap">
          <Link to="/" className="flex items-center gap-1 hover:text-white transition-colors">
            <Home className="w-3.5 h-3.5 shrink-0" />
            <span>Home</span>
          </Link>
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <ChevronRight className="w-3 h-3 shrink-0 text-blue-300/60" />
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-white transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-orange-400 font-semibold">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {/* Orange accent line */}
        <div className="flex items-center gap-3 mb-3">
          <div className="h-1 w-10 bg-[#F97316]" />
          <div className="h-px w-6 bg-[#F97316]/50" />
        </div>

        {/* Title */}
        <h1 className="text-white font-[Outfit] font-extrabold text-3xl sm:text-4xl md:text-[2.75rem] uppercase tracking-tight leading-tight mb-1">
          {title}
        </h1>

        {subtitle && (
          <p className="text-blue-200 text-base md:text-lg leading-relaxed font-[Work_Sans] mt-4 max-w-2xl border-l-2 border-white/30 pl-4">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
