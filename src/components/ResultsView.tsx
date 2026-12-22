import { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Check,
  Copy,
  Printer,
  RotateCcw,
  ArrowUpRight,
} from 'lucide-react';
import { CAREER_FIELDS } from '../data/careers';
import { DIMENSIONS } from '../data/dimensions';
import {
  AssessmentResult,
  Career,
  CareerField,
  DimensionId,
  PathwayType,
} from '../types/aptitude';
import { RadarChart } from './RadarChart';

interface ResultsViewProps {
  result: AssessmentResult;
  history: AssessmentResult[];
  savedCareerIds: string[];
  onToggleSave: (careerId: string) => void;
  onSelectCareer: (career: Career, matchPercent: number, reason: string) => void;
  onSelectHistoryResult: (attempt: AssessmentResult) => void;
  onRetakeQuiz: () => void;
}

export function ResultsView({
  result,
  history,
  savedCareerIds,
  onToggleSave,
  onSelectCareer,
  onSelectHistoryResult,
  onRetakeQuiz,
}: ResultsViewProps) {
  const [selectedDimension, setSelectedDimension] = useState<DimensionId>(
    result.rankedDimensions[0].id
  );
  const [fieldFilter, setFieldFilter] = useState<CareerField | 'All'>('All');
  const [pathwayFilter, setPathwayFilter] = useState<PathwayType | 'All'>('All');
  const [copied, setCopied] = useState(false);

  const filteredMatches = useMemo(() => {
    return result.topMatches.filter((m) => {
      const matchField = fieldFilter === 'All' || m.career.field === fieldFilter;
      const matchPathway =
        pathwayFilter === 'All' || m.career.pathway === pathwayFilter;
      return matchField && matchPathway;
    });
  }, [result.topMatches, fieldFilter, pathwayFilter]);

  const activeDimInfo = DIMENSIONS[selectedDimension];
  const activeDimScore = result.scores[selectedDimension];
  const activeDimRank =
    result.rankedDimensions.find((d) => d.id === selectedDimension)?.rank ?? 1;

  const formattedDate = new Date(result.completedAt).toLocaleDateString(
    undefined,
    { month: 'long', day: 'numeric', year: 'numeric' }
  );

  const displayName = result.profile.name.trim();

  const handleCopySummary = async () => {
    const topThreeDims = result.rankedDimensions
      .slice(0, 3)
      .map((d) => `${DIMENSIONS[d.id].name} (${d.score}%)`)
      .join(', ');
    const topFiveCareers = result.topMatches
      .slice(0, 5)
      .map((m, i) => `${i + 1}. ${m.career.title} (${m.matchPercent}% match)`)
      .join('\n');

    const text = [
      `Pathwise Aptitude Report${displayName ? ` — ${displayName}` : ''}`,
      `Profile: ${result.archetypeTitle}`,
      `Stage: ${result.profile.stage} | Completed: ${formattedDate}`,
      `Top Strengths: ${topThreeDims}`,
      '',
      'Top Career Recommendations:',
      topFiveCareers,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked silently
    }
  };

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Results Header */}
      <section className="flex flex-col gap-6 border-b border-[#E2E6EC] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
            <span>{result.profile.stage}</span>
            <span aria-hidden="true">·</span>
            <span>Completed {formattedDate}</span>
            {result.profile.curiosity !== 'Open to Anything' && (
              <>
                <span aria-hidden="true">·</span>
                <span>Exploring {result.profile.curiosity}</span>
              </>
            )}
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            {displayName
              ? `${displayName}, you’re ${result.archetypeTitle}`
              : result.archetypeTitle}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            {result.archetypeSummary}
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 rounded-lg border border-[#CBD2DC] bg-white px-4 py-2 text-sm font-medium text-[#334155] hover:bg-[#F1F3F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#0F766E]" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Summary
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg border border-[#CBD2DC] bg-white px-4 py-2 text-sm font-medium text-[#334155] hover:bg-[#F1F3F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Print Report
          </button>

          <button
            type="button"
            onClick={onRetakeQuiz}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Retake Quiz
          </button>
        </div>
      </section>

      {/* Radar Chart & Ranked Dimensions */}
      <section className="print-break-inside-avoid mt-10 grid gap-8 lg:grid-cols-12">
        <div className="rounded-xl border border-[#E2E6EC] bg-white p-6 lg:col-span-5 flex flex-col justify-center">
          <h2 className="font-display text-lg font-semibold text-[#111827] mb-2">
            Aptitude Balance
          </h2>
          <RadarChart
            scores={result.scores}
            selectedDimension={selectedDimension}
            onSelectDimension={setSelectedDimension}
          />
        </div>

        <div className="rounded-xl border border-[#E2E6EC] bg-white p-6 lg:col-span-7 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#111827]">
              Your Six Skill Domains
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Select a row to explore where this strength shines and how to grow it.
            </p>

            <div className="mt-5 space-y-3">
              {result.rankedDimensions.map((dimScore) => {
                const dim = DIMENSIONS[dimScore.id];
                const isSelected = selectedDimension === dimScore.id;
                return (
                  <button
                    key={dimScore.id}
                    type="button"
                    onClick={() => setSelectedDimension(dimScore.id)}
                    className={`w-full rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#1E40AF] bg-[#EFF6FF]/60'
                        : 'border-[#E2E6EC] bg-white hover:bg-[#F7F8FA]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-baseline gap-2.5 min-w-0">
                        <span className="font-mono text-xs text-[#64748B] tabular-nums">
                          #{dimScore.rank}
                        </span>
                        <span className="font-medium text-sm text-[#111827] truncate">
                          {dim.name}
                        </span>
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#111827] tabular-nums shrink-0">
                        {dimScore.score}%
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-[#E2E6EC] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${dimScore.score}%`,
                          backgroundColor: isSelected ? '#1E40AF' : '#64748B',
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Dimension Insight */}
          <div className="mt-6 border-t border-[#E2E6EC] pt-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-[#111827]">
                {activeDimInfo.name}
              </h3>
              <span className="font-mono text-xs text-[#1E40AF] tabular-nums">
                Rank #{activeDimRank} · {activeDimScore}%
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              {activeDimInfo.description}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 text-sm">
              <div>
                <p className="font-semibold text-[#111827] text-xs mb-1.5">
                  Natural strengths
                </p>
                <ul className="space-y-1 text-[#475569] text-xs leading-relaxed">
                  {activeDimInfo.strengths.map((s) => (
                    <li key={s}>· {s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-[#111827] text-xs mb-1.5">
                  How to keep building this
                </p>
                <ul className="space-y-1 text-[#475569] text-xs leading-relaxed">
                  {activeDimInfo.growthTips.map((tip) => (
                    <li key={tip}>· {tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized Career Recommendations */}
      <section className="mt-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#111827] sm:text-3xl">
              Recommended Careers for You
            </h2>
            <p className="mt-1.5 text-sm text-[#475569]">
              Ranked by alignment with your aptitude scores. Click any career to
              compare skills, entry routes, and a starter project.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2.5">
            <label htmlFor="res-field-filter" className="sr-only">
              Filter by field
            </label>
            <select
              id="res-field-filter"
              value={fieldFilter}
              onChange={(e) =>
                setFieldFilter(e.target.value as CareerField | 'All')
              }
              className="rounded-lg border border-[#CBD2DC] bg-white px-3 py-2 text-xs font-medium text-[#334155]"
            >
              <option value="All">All fields (10)</option>
              {CAREER_FIELDS.map((field) => (
                <option key={field} value={field}>
                  {field}
                </option>
              ))}
            </select>

            <label htmlFor="res-pathway-filter" className="sr-only">
              Filter by pathway
            </label>
            <select
              id="res-pathway-filter"
              value={pathwayFilter}
              onChange={(e) =>
                setPathwayFilter(e.target.value as PathwayType | 'All')
              }
              className="rounded-lg border border-[#CBD2DC] bg-white px-3 py-2 text-xs font-medium text-[#334155]"
            >
              <option value="All">All pathways</option>
              <option value="University Degree">University Degree</option>
              <option value="Vocational / Apprenticeship">
                Vocational / Apprenticeship
              </option>
              <option value="Self-Taught / Portfolio">
                Self-Taught / Portfolio
              </option>
              <option value="Flexible Pathway">Flexible Pathway</option>
            </select>
          </div>
        </div>

        {filteredMatches.length === 0 ? (
          <div className="mt-6 rounded-xl border border-[#E2E6EC] bg-white p-10 text-center">
            <p className="text-sm font-medium text-[#111827]">
              No careers match those exact filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setFieldFilter('All');
                setPathwayFilter('All');
              }}
              className="mt-3 text-sm font-medium text-[#1E40AF] underline underline-offset-4 cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {filteredMatches.slice(0, 12).map((match, idx) => {
              const isSaved = savedCareerIds.includes(match.career.id);
              const isTopThree = idx < 3 && fieldFilter === 'All' && pathwayFilter === 'All';

              return (
                <article
                  key={match.career.id}
                  className={`print-break-inside-avoid flex flex-col justify-between rounded-xl border bg-white p-5 transition-colors hover:border-[#94A3B8] ${
                    isTopThree ? 'border-[#BFDBFE]' : 'border-[#E2E6EC]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                          <span>{match.career.field}</span>
                          <span aria-hidden="true">·</span>
                          <span>{match.career.pathway}</span>
                        </div>
                        <h3 className="mt-1 font-display text-lg font-semibold text-[#111827]">
                          {match.career.title}
                        </h3>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="font-mono text-xl font-semibold text-[#1E40AF] tabular-nums">
                          {match.matchPercent}%
                        </p>
                        <p className="text-[11px] text-[#64748B]">match</p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                      {match.reason}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                      Starter step: {match.career.starterStep}
                    </p>
                  </div>

                  <div className="no-print mt-5 flex items-center justify-between gap-3 border-t border-[#F1F3F6] pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectCareer(
                          match.career,
                          match.matchPercent,
                          match.reason
                        )
                      }
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#1E40AF] hover:text-[#1E3A8A] transition-colors cursor-pointer"
                    >
                      Explore career
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleSave(match.career.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSaved
                          ? 'bg-[#F0FDFA] text-[#0F766E]'
                          : 'text-[#475569] hover:bg-[#F1F3F6] hover:text-[#111827]'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <BookmarkCheck className="h-3.5 w-3.5" />
                          Saved
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-3.5 w-3.5" />
                          Save
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Past Attempts Timeline */}
      {history.length > 1 && (
        <section className="no-print mt-14 border-t border-[#E2E6EC] pt-10">
          <h2 className="font-display text-xl font-semibold text-[#111827]">
            Previous Quiz Snapshots
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Your interests evolve as you try new things—compare past results on this device.
          </p>
          <div className="mt-4 divide-y divide-[#E2E6EC] rounded-xl border border-[#E2E6EC] bg-white">
            {history.map((attempt) => {
              const isCurrent = attempt.id === result.id;
              const dateLabel = new Date(attempt.completedAt).toLocaleDateString(
                undefined,
                { month: 'short', day: 'numeric', year: 'numeric' }
              );
              const topTwo = attempt.rankedDimensions
                .slice(0, 2)
                .map((d) => `${DIMENSIONS[d.id].shortName} ${d.score}%`)
                .join(' · ');

              return (
                <button
                  key={attempt.id}
                  type="button"
                  onClick={() => onSelectHistoryResult(attempt)}
                  className={`flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors cursor-pointer ${
                    isCurrent ? 'bg-[#EFF6FF]/60' : 'hover:bg-[#F7F8FA]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#111827] truncate">
                      {attempt.archetypeTitle}
                      {isCurrent && (
                        <span className="ml-2 text-xs font-normal text-[#1E40AF]">
                          Viewing now
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {dateLabel} · {attempt.profile.stage}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#475569] tabular-nums whitespace-nowrap shrink-0">
                    {topTwo}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}
