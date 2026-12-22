import { ArrowRight } from 'lucide-react';
import { DIMENSION_LIST } from '../data/dimensions';
import { AppView, CareerField } from '../types/aptitude';

interface OverviewPageProps {
  answeredCount: number;
  totalQuestions: number;
  hasResults: boolean;
  onStartQuiz: () => void;
  onExploreField: (field: CareerField) => void;
  onNavigate: (view: AppView) => void;
}

const FEATURED_TRACKS: {
  title: string;
  field: CareerField;
  subtitle: string;
  image: string;
  alt: string;
}[] = [
  {
    title: 'Engineering & Robotics',
    field: 'Engineering & Robotics',
    subtitle: 'Hardware, clean energy, sensors, and building practical machines.',
    image: '/src/assets/images/field_tech_engineering_1797653282403.jpg',
    alt: 'Young engineer inspecting a robotics circuit board with calipers and multimeter',
  },
  {
    title: 'Design, Media & Architecture',
    field: 'Design & Media',
    subtitle: 'UX interfaces, industrial products, documentary film, and spaces.',
    image: '/src/assets/images/field_design_media_1797653282032.jpg',
    alt: 'Clean creative desk with architectural ruler, camera lens, paper samples, and tablet wireframe',
  },
  {
    title: 'Healthcare & Life Sciences',
    field: 'Healthcare & Life Sciences',
    subtitle: 'Clinical care, physical therapy, lab discovery, and wellbeing.',
    image: '/src/assets/images/field_health_science_1797653281952.jpg',
    alt: 'Sunlit modern life sciences bench with microscope, botanical leaves, and research notebook',
  },
];

export function OverviewPage({
  answeredCount,
  totalQuestions,
  hasResults,
  onStartQuiz,
  onExploreField,
  onNavigate,
}: OverviewPageProps) {
  const hasDraft = answeredCount > 0 && answeredCount < totalQuestions;

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Hero 2-column balanced split */}
      <section className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-sm font-medium text-[#1E40AF]">
            Career Aptitude Assessment for Young People
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#111827]">
            Discover what you’re naturally good at and where it can lead.
          </h1>
          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#475569]">
            Pathwise uses one clear, thoughtful quiz form to measure six core
            aptitude domains—from analytical logic and hands-on building to
            creativity and care—then matches you with real careers across every
            pathway, degree or not.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartQuiz}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {hasDraft ? `Resume Quiz (${answeredCount}/${totalQuestions})` : 'Start the Aptitude Quiz'}
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate(hasResults ? 'results' : 'careers')}
              className="py-2 text-sm font-medium text-[#334155] underline decoration-[#CBD2DC] underline-offset-4 hover:text-[#111827] hover:decoration-[#111827] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {hasResults ? 'Open my latest results' : 'Browse all 27 careers'}
            </button>
          </div>

          <p className="mt-6 text-xs text-[#64748B]">
            Takes about 6–8 minutes · One single form · No sign-up required
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-[#E2E6EC] bg-[#E2E6EC]">
            <img
              src="/src/assets/images/hero_career_exploration_1797653282915.jpg"
              alt="Young adults collaborating at a sunlit studio table with architectural blueprints, electronics prototype, and material swatches"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Full-width 4-column summary strip */}
      <section
        aria-label="Assessment overview"
        className="mt-14 grid grid-cols-2 gap-6 border-y border-[#E2E6EC] py-7 lg:grid-cols-4 lg:gap-8"
      >
        <div>
          <p className="font-mono text-2xl font-semibold text-[#111827] tabular-nums">
            30
          </p>
          <p className="mt-1 text-sm text-[#475569]">
            Thoughtful questions in one scrollable form
          </p>
        </div>
        <div>
          <p className="font-mono text-2xl font-semibold text-[#111827] tabular-nums">
            6
          </p>
          <p className="mt-1 text-sm text-[#475569]">
            Aptitude pillars measured side by side
          </p>
        </div>
        <div>
          <p className="font-mono text-2xl font-semibold text-[#111827] tabular-nums">
            27
          </p>
          <p className="mt-1 text-sm text-[#475569]">
            Professions across 10 diverse fields
          </p>
        </div>
        <div>
          <p className="font-mono text-2xl font-semibold text-[#111827] tabular-nums">
            4
          </p>
          <p className="mt-1 text-sm text-[#475569]">
            Entry paths, from apprenticeships to degrees
          </p>
        </div>
      </section>

      {/* Six Aptitude Domains */}
      <section className="mt-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#111827] sm:text-3xl">
              Six skill domains we measure
            </h2>
            <p className="mt-2 max-w-[60ch] text-[15px] text-[#475569]">
              Instead of forcing you into one rigid label, Pathwise maps how
              strongly each strength shows up across your thinking, building,
              and people preferences.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartQuiz}
            className="text-sm font-medium text-[#1E40AF] hover:text-[#1E3A8A] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            Measure your profile
          </button>
        </div>

        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-[#E2E6EC] bg-[#E2E6EC] sm:grid-cols-2 lg:grid-cols-3">
          {DIMENSION_LIST.map((dim, idx) => (
            <div key={dim.id} className="bg-white p-6">
              <p className="font-mono text-xs text-[#64748B] tabular-nums">
                0{idx + 1}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#111827]">
                {dim.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {dim.tagline}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Career Track Spotlights */}
      <section className="mt-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#111827] sm:text-3xl">
              Explore fields beyond the usual suspects
            </h2>
            <p className="mt-2 max-w-[60ch] text-[15px] text-[#475569]">
              Every track includes day-to-day reality, honest entry routes, and
              one realistic first step you can try this week.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('careers')}
            className="text-sm font-medium text-[#1E40AF] hover:text-[#1E3A8A] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            View all 10 fields
          </button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {FEATURED_TRACKS.map((track) => (
            <button
              key={track.field}
              type="button"
              onClick={() => onExploreField(track.field)}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E2E6EC] bg-white text-left hover:border-[#CBD2DC] transition-colors cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E2E6EC]">
                <img
                  src={track.image}
                  alt={track.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-semibold text-[#111827] group-hover:text-[#1E40AF] transition-colors">
                  {track.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  {track.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Bottom Closing Invitation */}
      <section className="mt-16 rounded-xl border border-[#E2E6EC] bg-white px-6 py-10 sm:px-10 sm:py-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#111827]">
            Ready to map your next step?
          </h2>
          <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#475569]">
            Complete all 30 questions in one calm form. Your draft saves
            automatically on this device, and you can print or share your full
            career report anytime.
          </p>
        </div>
        <button
          type="button"
          onClick={onStartQuiz}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E40AF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {hasDraft ? 'Continue Quiz' : 'Begin Assessment'}
          <ArrowRight className="h-4 w-4" />
        </button>
      </section>
    </main>
  );
}
