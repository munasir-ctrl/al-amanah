import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import type { Service } from '@/data/services';

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="group bg-white rounded-xl border border-slate-200/90 hover:border-brand-green shadow-card hover:shadow-premium overflow-hidden flex flex-col justify-between transition-all"
    >
      <div>
        {service.image && (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            {service.category && (
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 text-brand-blue text-[11px] font-semibold shadow-sm">
                {service.category}
              </span>
            )}
          </div>
        )}

        <div className="p-5 sm:p-6">
          <h3 className="font-serif text-lg sm:text-xl text-brand-blue mb-2 group-hover:text-brand-greenDark transition-colors">
            {service.title}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
            {service.shortDescription}
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-6 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
        <span className="inline-flex items-center gap-1.5 text-slate-500">
          {service.duration && (
            <>
              <Clock className="w-3.5 h-3.5 text-brand-green" />
              <span>{service.duration}</span>
            </>
          )}
        </span>

        <span className="inline-flex items-center gap-1 text-brand-blue group-hover:text-brand-greenDark transition-colors">
          Learn More <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}