import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  Search,
} from 'lucide-react';
import { CAREERS, CAREER_FIELDS } from '../data/careers';
import {
  AssessmentResult,
  Career,
  CareerField,
  PathwayType,
} from '../types/aptitude';

interface CareersExplorerViewProps {
  initialField: CareerField | 'All';
  latestResult: AssessmentResult | null;
  savedCareerIds: string[];
  onToggleSave: (careerId: string) => void;
  onSelectCareer: (career: Career, matchPercent?: number, reason?: string) => void;
  onStartQuiz: () => void;
}

export function CareersExplorerView({
  initialField,
  latestResult,
  savedCareerIds,
  onToggleSave,
  onSelectCareer,
  onStartQuiz,
}: CareersExplorerViewProps) {
  const [query, setQuery] = useState('');
  const [fieldFilter, setFieldFilter] = useState<CareerField | 'All'>(
    initialField
  );
  const [pathwayFilter, setPathwayFilter] = useState<PathwayType | 'All'>('All');

  const matchLookup = useMemo(() => {
    const map: Record<string, { percent: number; reason: string }> = {};
    if (latestResult) {
      for (const m of latestResult.topMatches) {
        map[m.career.id] = { percent: m.matchPercent, reason: m.reason };
      }
    }
    return map;
  }, [latestResult]);

  const filteredCareers = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = CAREERS.filter((career) => {
      const matchesField =
        fieldFilter === 'All' || career.field === fieldFilter;
      const matchesPathway =
        pathwayFilter === 'All' || career.pathway === pathwayFilter;
      const matchesQuery =
        !q ||
        career.title.toLowerCase().includes(q) ||
        career.field.toLowerCase().includes(q) ||
        career.summary.toLowerCase().includes(q) ||
        career.coreSkills.some((s) => s.toLowerCase().includes(q));
      return matchesField && matchesPathway && matchesQuery;
    });

    if (latestResult) {
      return [...list].sort(
        (a, b) =>
          (matchLookup[b.id]?.percent ?? 0) - (matchLookup[a.id]?.percent ?? 0)
      );
    }
    return list;
  }, [query, fieldFilter, pathwayFilter, latestResult, matchLookup]);

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col gap-4 border-b border-[#E2E6EC] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#1E40AF]">Career Directory</p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            Explore 27 real professions
          </h1>
          <p className="mt-2 max-w-[60ch] text-[15px] text-[#475569]">
            Search across ten fields—from skilled trades and robotics to
            counseling, architecture, law, and design.
          </p>
        </div>

        {!latestResult && (
          <button
            type="button"
            onClick={onStartQuiz}
            className="rounded-lg bg-[#1E40AF] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            Take quiz to rank matches
          </button>
        )}
      </div>

      {/* Filter Toolbar */}
      <div className="mt-6 grid gap-3 sm:grid-cols-12">
        <div className="relative sm:col-span-5">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <label htmlFor="career-search" className="sr-only">
            Search careers or skills
          </label>
          <input
            id="career-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by role, field, or skill..."
            className="w-full rounded-lg border border-[#CBD2DC] bg-white py-2.5 pr-4 pl-10 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#1E40AF]"
          />
        </div>

        <div className="sm:col-span-4">
          <label htmlFor="explorer-field" className="sr-only">
            Filter by field
          </label>
          <select
            id="explorer-field"
            value={fieldFilter}
            onChange={(e) =>
              setFieldFilter(e.target.value as CareerField | 'All')
            }
            className="w-full rounded-lg border border-[#CBD2DC] bg-white px-3.5 py-2.5 text-sm text-[#111827]"
          >
            <option value="All">All fields ({CAREER_FIELDS.length})</option>
            {CAREER_FIELDS.map((field) => (
              <option key={field} value={field}>
                {field}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="explorer-pathway" className="sr-only">
            Filter by pathway
          </label>
          <select
            id="explorer-pathway"
            value={pathwayFilter}
            onChange={(e) =>
              setPathwayFilter(e.target.value as PathwayType | 'All')
            }
            className="w-full rounded-lg border border-[#CBD2DC] bg-white px-3.5 py-2.5 text-sm text-[#111827]"
          >
            <option value="All">All entry pathways</option>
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

      <p className="mt-4 text-xs text-[#64748B] tabular-nums">
        Showing {filteredCareers.length} of {CAREERS.length} professions
        {latestResult ? ' · sorted by your quiz match' : ''}
      </p>

      {filteredCareers.length === 0 ? (
        <div className="mt-6 rounded-xl border border-[#E2E6EC] bg-white p-12 text-center">
          <p className="text-sm font-medium text-[#111827]">
            No careers match your current search.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setFieldFilter('All');
              setPathwayFilter('All');
            }}
            className="mt-3 text-sm font-medium text-[#1E40AF] underline underline-offset-4 cursor-pointer"
          >
            Reset search and filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredCareers.map((career) => {
            const match = matchLookup[career.id];
            const isSaved = savedCareerIds.includes(career.id);
            return (
              <article
                key={career.id}
                className="flex flex-col justify-between rounded-xl border border-[#E2E6EC] bg-white p-5 hover:border-[#94A3B8] transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs text-[#64748B]">
                      {career.field}
                    </p>
                    {match && (
                      <span className="font-mono text-xs font-semibold text-[#1E40AF] tabular-nums shrink-0">
                        {match.percent}%
                      </span>
                    )}
                  </div>
                  <h2 className="mt-1 font-display text-lg font-semibold text-[#111827]">
                    {career.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#0F766E] font-medium">
                    {career.pathway}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {career.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#F1F3F6] pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectCareer(career, match?.percent, match?.reason)
                    }
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#1E40AF] hover:text-[#1E3A8A] cursor-pointer"
                  >
                    Details
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleSave(career.id)}
                    aria-label={isSaved ? 'Remove from saved' : 'Save career'}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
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
    </main>
  );
}
