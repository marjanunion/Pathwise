import { useEffect } from 'react';
import { Bookmark, BookmarkCheck, X, ArrowUpRight } from 'lucide-react';
import { CAREERS } from '../data/careers';
import { DIMENSIONS, DIMENSION_ORDER } from '../data/dimensions';
import { Career, DimensionId } from '../types/aptitude';

interface CareerDetailModalProps {
  career: Career | null;
  matchPercent?: number;
  reason?: string;
  userScores?: Record<DimensionId, number>;
  isSaved: boolean;
  onToggleSave: (careerId: string) => void;
  onSelectCareer: (career: Career) => void;
  onClose: () => void;
}

export function CareerDetailModal({
  career,
  matchPercent,
  reason,
  userScores,
  isSaved,
  onToggleSave,
  onSelectCareer,
  onClose,
}: CareerDetailModalProps) {
  useEffect(() => {
    if (!career) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [career, onClose]);

  if (!career) return null;

  const relatedCareers = career.relatedIds
    .map((id) => CAREERS.find((c) => c.id === id))
    .filter((c): c is Career => Boolean(c));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="career-detail-title"
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#E2E6EC] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E6EC] px-6 py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
              <span>{career.field}</span>
              <span aria-hidden="true">·</span>
              <span>{career.pathway}</span>
              {typeof matchPercent === 'number' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono font-medium text-[#1E40AF] tabular-nums">
                    {matchPercent}% match
                  </span>
                </>
              )}
            </div>
            <h2
              id="career-detail-title"
              className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#111827]"
            >
              {career.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close career details"
            className="rounded-lg p-2 text-[#64748B] hover:bg-[#F1F3F6] hover:text-[#111827] transition-colors cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 space-y-6">
          <p className="text-[15px] leading-relaxed text-[#334155]">
            {career.summary}
          </p>

          {reason && (
            <div className="rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] px-4 py-3.5">
              <p className="text-xs font-semibold text-[#1E40AF]">
                Why it matches your profile
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#1E3A8A]">
                {reason}
              </p>
            </div>
          )}

          {/* Aptitude comparison bars */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-3">
              <h3 className="font-display text-base font-semibold text-[#111827]">
                Aptitude Alignment
              </h3>
              {userScores && (
                <div className="flex items-center gap-4 text-xs text-[#64748B]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2 w-2 rounded-sm bg-[#1E40AF]" />
                    Your score
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2 w-2 rounded-sm bg-[#CBD2DC]" />
                    Role profile
                  </span>
                </div>
              )}
            </div>
            <div className="space-y-3">
              {DIMENSION_ORDER.map((dim) => {
                const roleVal = career.profile[dim];
                const userVal = userScores?.[dim];
                return (
                  <div key={dim} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#334155]">
                        {DIMENSIONS[dim].name}
                      </span>
                      <span className="font-mono text-[#64748B] tabular-nums">
                        {typeof userVal === 'number'
                          ? `You ${userVal}% / Role ${roleVal}%`
                          : `Role focus ${roleVal}%`}
                      </span>
                    </div>
                    <div className="relative h-2 w-full rounded-full bg-[#F1F3F6] overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-[#CBD2DC]"
                        style={{ width: `${roleVal}%` }}
                      />
                      {typeof userVal === 'number' && (
                        <div
                          className="absolute inset-y-0 left-0 rounded-full bg-[#1E40AF]"
                          style={{ width: `${userVal}%`, opacity: 0.85 }}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid gap-5 border-t border-[#E2E6EC] pt-5 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#111827]">
                Typical Day-to-Day
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                {career.dayToDay}
              </p>
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-[#111827]">
                Pathway & Entry
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                {career.pathwayDetail}
              </p>
            </div>
          </div>

          <div className="grid gap-5 border-t border-[#E2E6EC] pt-5 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#111827]">
                Core Skills Used
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                {career.coreSkills.join(' · ')}
              </p>
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-[#111827]">
                Future Outlook
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                {career.outlook}
              </p>
            </div>
          </div>

          <div className="rounded-lg bg-[#F0FDFA] border border-[#CCFBF1] px-4 py-3.5">
            <h3 className="text-xs font-semibold text-[#0F766E]">
              Try this first step this week
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#115E59]">
              {career.starterStep}
            </p>
          </div>

          {relatedCareers.length > 0 && (
            <div className="border-t border-[#E2E6EC] pt-5">
              <h3 className="font-display text-sm font-semibold text-[#111827] mb-3">
                Related Professions to Explore
              </h3>
              <div className="grid gap-2 sm:grid-cols-3">
                {relatedCareers.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectCareer(rel)}
                    className="group flex items-center justify-between rounded-lg border border-[#E2E6EC] px-3 py-2.5 text-left hover:border-[#1E40AF]/50 hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#111827] group-hover:text-[#1E40AF]">
                        {rel.title}
                      </p>
                      <p className="truncate text-xs text-[#64748B]">
                        {rel.field}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#64748B] shrink-0 ml-1 group-hover:text-[#1E40AF]" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#E2E6EC] bg-[#F7F8FA] px-6 py-4">
          <button
            type="button"
            onClick={() => onToggleSave(career.id)}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isSaved
                ? 'bg-[#0F766E] text-white hover:bg-[#115E59]'
                : 'border border-[#CBD2DC] bg-white text-[#111827] hover:bg-[#F1F3F6]'
            }`}
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="h-4 w-4" />
                Saved to Shortlist
              </>
            ) : (
              <>
                <Bookmark className="h-4 w-4" />
                Save Career
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#1E40AF] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
