import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav className="flex items-center text-xs font-medium text-slate-500 py-3 overflow-x-auto whitespace-nowrap">
      <Link
        to="/"
        className="inline-flex items-center text-slate-600 hover:text-[#0B2E59] transition-colors"
      >
        <Home className="w-3.5 h-3.5 mr-1.5 text-amber-600" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <ChevronRight className="w-3.5 h-3.5 mx-2 text-slate-400 shrink-0" />
          {item.path ? (
            <Link
              to={item.path}
              className="text-slate-600 hover:text-[#0B2E59] transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-[#0B2E59] font-semibold">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
