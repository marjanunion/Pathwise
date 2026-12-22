import { ArrowUpRight, Trash2 } from 'lucide-react';
import { CAREERS } from '../data/careers';
import { AppView, AssessmentResult, Career } from '../types/aptitude';

interface SavedCareersViewProps {
  savedCareerIds: string[];
  latestResult: AssessmentResult | null;
  onToggleSave: (careerId: string) => void;
  onSelectCareer: (career: Career, matchPercent?: number, reason?: string) => void;
  onNavigate: (view: AppView) => void;
}

export function SavedCareersView({
  savedCareerIds,
  latestResult,
  onToggleSave,
  onSelectCareer,
  onNavigate,
}: SavedCareersViewProps) {
  const savedCareers = savedCareerIds
    .map((id) => CAREERS.find((c) => c.id === id))
    .filter((c): c is Career => Boolean(c));

  const getMatch = (careerId: string) =>
    latestResult?.topMatches.find((m) => m.career.id === careerId);

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b border-[#E2E6EC] pb-8">
        <p className="text-sm font-medium text-[#1E40AF]">Personal Shortlist</p>
        <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
          Saved Careers
        </h1>
        <p className="mt-2 max-w-[60ch] text-[15px] text-[#475569]">
          Compare the professions you bookmarked side by side—entry pathways,
          core skills, and a realistic first step to try.
        </p>
      </div>

      {savedCareers.length === 0 ? (
        <div className="mt-10 rounded-xl border border-[#E2E6EC] bg-white px-6 py-14 text-center">
          <h2 className="font-display text-xl font-semibold text-[#111827]">
            No careers saved yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#475569]">
            Take the aptitude quiz or browse the career directory and save any
            professions that catch your interest.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate(latestResult ? 'results' : 'quiz')}
              className="rounded-lg bg-[#1E40AF] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E3A8A] transition-colors cursor-pointer"
            >
              {latestResult ? 'View My Matches' : 'Take the Quiz'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('careers')}
              className="rounded-lg border border-[#CBD2DC] bg-white px-5 py-2.5 text-sm font-medium text-[#334155] hover:bg-[#F1F3F6] transition-colors cursor-pointer"
            >
              Browse Careers
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-xl border border-[#E2E6EC] bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E2E6EC] bg-[#F7F8FA] text-xs font-semibold text-[#475569]">
                <th className="px-5 py-3.5">Profession</th>
                <th className="px-5 py-3.5">Field</th>
                <th className="px-5 py-3.5">Entry Pathway</th>
                {latestResult && <th className="px-5 py-3.5">Match</th>}
                <th className="px-5 py-3.5">First Step to Try</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E6EC]">
              {savedCareers.map((career) => {
                const match = getMatch(career.id);
                return (
                  <tr key={career.id} className="hover:bg-[#F7F8FA]/60">
                    <td className="px-5 py-4 align-top">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectCareer(
                            career,
                            match?.matchPercent,
                            match?.reason
                          )
                        }
                        className="font-display font-semibold text-[#111827] hover:text-[#1E40AF] text-left inline-flex items-center gap-1 cursor-pointer"
                      >
                        {career.title}
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </button>
                    </td>
                    <td className="px-5 py-4 align-top text-[#475569]">
                      {career.field}
                    </td>
                    <td className="px-5 py-4 align-top text-[#475569]">
                      {career.pathway}
                    </td>
                    {latestResult && (
                      <td className="px-5 py-4 align-top font-mono font-semibold text-[#1E40AF] tabular-nums">
                        {match ? `${match.matchPercent}%` : '—'}
                      </td>
                    )}
                    <td className="px-5 py-4 align-top text-xs leading-relaxed text-[#475569] max-w-xs">
                      {career.starterStep}
                    </td>
                    <td className="px-5 py-4 align-top text-right">
                      <button
                        type="button"
                        onClick={() => onToggleSave(career.id)}
                        aria-label={`Remove ${career.title} from saved`}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#64748B] hover:bg-[#FEF2F2] hover:text-[#DC2626] transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
