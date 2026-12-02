import { useState } from 'react';
import { BookOpen, Menu, X, Zap } from 'lucide-react';

export type AppTab = 'home' | 'curriculum' | 'mindmaps' | 'decoder' | 'ipa' | 'quiz';

interface NavbarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  completedCount: number;
  totalLessons: number;
  bookPagesDoneCount: number;
  bookPagesTotalCount: number;
}

const NAV_LINKS: { id: AppTab; label: string }[] = [
  { id: 'home', label: 'Trang 1–542' },
  { id: 'curriculum', label: 'Lộ trình học' },
  { id: 'mindmaps', label: 'Sơ đồ tư duy' },
  { id: 'decoder', label: 'Giải mã từ' },
  { id: 'ipa', label: 'Bảng IPA' },
];

export default function Navbar({
  activeTab,
  onSelectTab,
  completedCount,
  totalLessons,
  bookPagesDoneCount,
  bookPagesTotalCount,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (tab: AppTab) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex shrink-0 items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
            <BookOpen className="h-4.5 w-4.5" />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap">
            Đánh Vần Tiếng Anh
          </span>
        </button>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Điều hướng chính">
          {NAV_LINKS.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`relative shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-slate-100 font-semibold text-slate-900'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {link.label}
                {link.id === 'home' && bookPagesDoneCount > 0 && (
                  <span className="ml-1.5 font-mono text-xs text-emerald-700 tabular-nums">
                    {bookPagesDoneCount}/{bookPagesTotalCount}
                  </span>
                )}
                {link.id === 'curriculum' && completedCount > 0 && (
                  <span className="ml-1.5 font-mono text-xs text-emerald-700 tabular-nums">
                    {completedCount}/{totalLessons}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleNav('quiz')}
            className={`hidden items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors sm:inline-flex ${
              activeTab === 'quiz'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            <Zap className="h-4 w-4" />
            Luyện tập ngay
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
            aria-label="Mở trình đơn"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium ${
                    isActive
                      ? 'bg-slate-100 font-semibold text-slate-900'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.id === 'home' && (
                    <span className="font-mono text-xs text-emerald-700 tabular-nums">
                      {bookPagesDoneCount}/{bookPagesTotalCount} chặng
                    </span>
                  )}
                  {link.id === 'curriculum' && (
                    <span className="font-mono text-xs text-emerald-700 tabular-nums">
                      {completedCount}/{totalLessons} bài
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('quiz')}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <Zap className="h-4 w-4" />
              Luyện tập ngay
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
