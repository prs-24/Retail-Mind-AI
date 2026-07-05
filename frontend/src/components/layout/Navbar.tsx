import { Bell, Search } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { NAV_ITEMS } from '@/constants/navigation';

export function Navbar() {
  const location = useLocation();
  const current = NAV_ITEMS.find((item) => (item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path)));

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-white px-6">
      <div>
        <h1 className="text-sm font-semibold text-slate-900">{current?.label ?? 'RetailMind AI'}</h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <Input placeholder="Search workspace…" className="w-64 pl-8" />
        </div>

        <button className="relative flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-700">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-danger" />
        </button>

        <div className="flex items-center gap-2 border-l border-border pl-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-white">
            AM
          </div>
          <div className="hidden md:block leading-tight">
            <p className="text-xs font-medium text-slate-900">Arjun Mehta</p>
            <p className="text-[11px] text-slate-400">Ops Analyst</p>
          </div>
        </div>
      </div>
    </header>
  );
}
