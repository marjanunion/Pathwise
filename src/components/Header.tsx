import { AppView } from '../types/aptitude';

interface HeaderProps {
  currentView: AppView;
  hasResults: boolean;
  savedCount: number;
  answeredCount: number;
  totalQuestions: number;
  onNavigate: (view: AppView) => void;
}

export function Header({
  currentView,
  hasResults,
  savedCount,
  answeredCount,
  totalQuestions,
  onNavigate,
}: HeaderProps) {
  const navItems: { id: AppView; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'quiz', label: 'Quiz' },
    ...(hasResults ? [{ id: 'results' as AppView, label: 'Results' }] : []),
    { id: 'careers', label: 'Careers' },
    {
      id: 'saved',
      label: savedCount > 0 ? `Saved (${savedCount})` : 'Saved',
    },
  ];

  const primaryLabel =
    currentView === 'quiz'
      ? `${answeredCount}/${totalQuestions} Done`
      : hasResults && currentView !== 'results'
        ? 'View Results'
        : answeredCount > 0 && answeredCount < totalQuestions
          ? 'Resume Quiz'
          : 'Start Quiz';

  const handlePrimaryAction = () => {
    if (currentView === 'quiz') {
      const submitBtn = document.getElementById('quiz-submit-button');
      submitBtn?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (hasResults && currentView !== 'results') {
      onNavigate('results');
      return;
    }
    onNavigate('quiz');
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E2E6EC] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="font-display text-xl font-bold tracking-tight text-[#111827] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1E40AF] transition-colors"
        >
          Pathwise
        </button>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569]"
        >
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[#111827] font-semibold'
                    : 'text-[#475569] hover:text-[#111827]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-0 -bottom-[21px] left-0 h-[2px] bg-[#1E40AF]" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrimaryAction}
            className="rounded-lg bg-[#1E40AF] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            {primaryLabel}
          </button>
        </div>
      </div>

      {/* Compact single-row mobile nav */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center justify-between gap-2 overflow-x-auto border-t border-[#E2E6EC] px-4 py-2 text-xs font-medium"
      >
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`px-2 py-1.5 whitespace-nowrap shrink-0 rounded-md cursor-pointer transition-colors ${
                isActive
                  ? 'bg-[#EFF6FF] text-[#1E40AF] font-semibold'
                  : 'text-[#475569]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
