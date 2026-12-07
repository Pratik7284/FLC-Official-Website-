import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: 'dark' | 'light';
}

export default function Breadcrumbs({ items, variant = 'dark' }: BreadcrumbsProps) {
  const mutedText = variant === 'dark' ? 'text-[#A2ABA5]' : 'text-[#555D57]';
  const activeText = variant === 'dark' ? 'text-[#F7F6F2]' : 'text-[#111512]';
  const hoverText = variant === 'dark' ? 'hover:text-[#F7F6F2]' : 'hover:text-[#111512]';

  return (
    <nav aria-label="Breadcrumb" className={`mb-6 flex flex-wrap items-center gap-2 text-xs ${mutedText}`}>
      <Link to="/" className={`transition-colors ${hoverText}`}>
        Home
      </Link>
      {items.map((item, idx) => (
        <span key={item.label} className="inline-flex items-center gap-2">
          <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
          {item.to && idx < items.length - 1 ? (
            <Link to={item.to} className={`transition-colors ${hoverText}`}>
              {item.label}
            </Link>
          ) : (
            <span className={`font-medium ${activeText}`} aria-current="page">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
