import { useMemo, useState } from 'react';
import { AlertCircle, Check, RotateCcw, ArrowRight } from 'lucide-react';
import { CAREER_FIELDS } from '../data/careers';
import {
  LIKERT_OPTIONS,
  QUIZ_QUESTIONS,
  QUIZ_SECTIONS,
} from '../data/questions';
import {
  AnswerMap,
  CareerField,
  LifeStage,
  UserProfile,
} from '../types/aptitude';

interface AptitudeQuizFormProps {
  profile: UserProfile;
  answers: AnswerMap;
  onProfileChange: (next: UserProfile) => void;
  onAnswerChange: (questionId: string, value: number | string) => void;
  onResetForm: () => void;
  onSubmit: () => void;
}

const LIFE_STAGES: LifeStage[] = [
  'Middle School',
  'High School',
  'University / College',
  'Gap Year / Exploring',
  'Early Career',
];

export function AptitudeQuizForm({
  profile,
  answers,
  onProfileChange,
  onAnswerChange,
  onResetForm,
  onSubmit,
}: AptitudeQuizFormProps) {
  const [showValidation, setShowValidation] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const answeredCount = useMemo(
    () =>
      QUIZ_QUESTIONS.filter((q) => {
        const val = answers[q.id];
        return val !== undefined && val !== '';
      }).length,
    [answers]
  );

  const unansweredIds = useMemo(
    () =>
      QUIZ_QUESTIONS.filter((q) => {
        const val = answers[q.id];
        return val === undefined || val === '';
      }).map((q) => q.id),
    [answers]
  );

  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

  const sectionCounts = useMemo(() => {
    const counts: Record<string, { done: number; total: number }> = {};
    for (const sec of QUIZ_SECTIONS) {
      const qs = QUIZ_QUESTIONS.filter((q) => q.sectionId === sec.id);
      const done = qs.filter((q) => {
        const val = answers[q.id];
        return val !== undefined && val !== '';
      }).length;
      counts[sec.id] = { done, total: qs.length };
    }
    return counts;
  }, [answers]);

  const handleJumpToSection = (sectionId: string) => {
    const el = document.getElementById(`section-${sectionId}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (unansweredIds.length > 0) {
      setShowValidation(true);
      const firstId = unansweredIds[0];
      const target = document.getElementById(`question-${firstId}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setShowValidation(false);
    onSubmit();
  };

  const handleResetConfirm = () => {
    onResetForm();
    setShowValidation(false);
    setConfirmReset(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="mx-auto max-w-[920px] px-4 pt-10 pb-28 sm:px-6 lg:px-8 lg:pt-14">
      <div className="border-b border-[#E2E6EC] pb-8">
        <p className="text-sm font-medium text-[#1E40AF]">
          Single-Form Assessment
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
          Aptitude & Career Discovery Form
        </h1>
        <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-[#475569]">
          Answer all 30 questions below on one scrollable page—pick what feels
          most true right now, not what sounds impressive. Your progress saves
          automatically as you go.
        </p>

        {/* Section jump bar */}
        <div className="mt-6 flex flex-wrap gap-2">
          {QUIZ_SECTIONS.map((sec) => {
            const counts = sectionCounts[sec.id];
            const complete = counts.done === counts.total;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleJumpToSection(sec.id)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  complete
                    ? 'border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]'
                    : 'border-[#E2E6EC] bg-white text-[#334155] hover:border-[#CBD2DC] hover:text-[#111827]'
                }`}
              >
                <span className="font-mono tabular-nums">{sec.number}</span>
                <span className="hidden sm:inline">{sec.title.split(' ')[0]}</span>
                <span className="font-mono text-[11px] tabular-nums opacity-80">
                  {counts.done}/{counts.total}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleFormSubmit} noValidate className="mt-10 space-y-12">
        {/* Optional Quick Profile */}
        <section
          aria-labelledby="profile-heading"
          className="rounded-xl border border-[#E2E6EC] bg-white p-6 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h2
              id="profile-heading"
              className="font-display text-lg font-semibold text-[#111827]"
            >
              About You (Optional)
            </h2>
            <span className="text-xs text-[#64748B]">
              Used only to personalize your results report
            </span>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <div>
              <label
                htmlFor="user-name"
                className="block text-sm font-medium text-[#334155]"
              >
                First name or nickname
              </label>
              <input
                id="user-name"
                type="text"
                value={profile.name}
                onChange={(e) =>
                  onProfileChange({ ...profile, name: e.target.value })
                }
                placeholder="e.g. Sam"
                className="mt-1.5 w-full rounded-lg border border-[#CBD2DC] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15"
              />
            </div>

            <div>
              <label
                htmlFor="user-stage"
                className="block text-sm font-medium text-[#334155]"
              >
                Current stage
              </label>
              <select
                id="user-stage"
                value={profile.stage}
                onChange={(e) =>
                  onProfileChange({
                    ...profile,
                    stage: e.target.value as LifeStage,
                  })
                }
                className="mt-1.5 w-full rounded-lg border border-[#CBD2DC] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15"
              >
                {LIFE_STAGES.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="user-curiosity"
                className="block text-sm font-medium text-[#334155]"
              >
                Field you’re curious about
              </label>
              <select
                id="user-curiosity"
                value={profile.curiosity}
                onChange={(e) =>
                  onProfileChange({
                    ...profile,
                    curiosity: e.target.value as CareerField | 'Open to Anything',
                  })
                }
                className="mt-1.5 w-full rounded-lg border border-[#CBD2DC] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF]/15"
              >
                <option value="Open to Anything">Open to anything</option>
                {CAREER_FIELDS.map((field) => (
                  <option key={field} value={field}>
                    {field}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* All 5 Quiz Sections in One Scrollable Form */}
        {QUIZ_SECTIONS.map((section) => {
          const questions = QUIZ_QUESTIONS.filter(
            (q) => q.sectionId === section.id
          );
          const counts = sectionCounts[section.id];

          return (
            <section
              key={section.id}
              id={`section-${section.id}`}
              className="scroll-mt-24 space-y-5"
            >
              <div className="flex flex-col justify-between gap-2 border-b border-[#E2E6EC] pb-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-xs font-medium text-[#1E40AF] tabular-nums">
                    Section {section.number}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#111827]">
                    {section.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#475569]">
                    {section.description}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#64748B] whitespace-nowrap shrink-0 tabular-nums">
                  {counts.done} / {counts.total} answered
                </span>
              </div>

              <div className="space-y-4">
                {questions.map((question) => {
                  const globalIndex =
                    QUIZ_QUESTIONS.findIndex((item) => item.id === question.id) +
                    1;
                  const currentValue = answers[question.id];
                  const isAnswered =
                    currentValue !== undefined && currentValue !== '';
                  const isMissingError = showValidation && !isAnswered;

                  if (question.kind === 'likert') {
                    return (
                      <fieldset
                        key={question.id}
                        id={`question-${question.id}`}
                        className={`rounded-xl border bg-white p-5 sm:p-6 transition-colors ${
                          isMissingError
                            ? 'border-[#DC2626] bg-[#FEF2F2]/30'
                            : isAnswered
                              ? 'border-[#CBD2DC]'
                              : 'border-[#E2E6EC]'
                        }`}
                      >
                        <legend className="sr-only">
                          Question {globalIndex}: {question.prompt}
                        </legend>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <span className="mt-0.5 font-mono text-xs font-medium text-[#64748B] w-6 shrink-0 tabular-nums">
                              {String(globalIndex).padStart(2, '0')}
                            </span>
                            <p className="text-[15px] font-medium leading-snug text-[#111827]">
                              {question.prompt}
                            </p>
                          </div>
                          {isAnswered && (
                            <span
                              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F0FDFA] text-[#0F766E]"
                              aria-label="Answered"
                            >
                              <Check className="h-3.5 w-3.5" />
                            </span>
                          )}
                        </div>

                        <div
                          className="mt-5 grid grid-cols-5 gap-2 sm:ml-9"
                          role="radiogroup"
                          aria-label={question.prompt}
                        >
                          {LIKERT_OPTIONS.map((opt) => {
                            const selected = Number(currentValue) === opt.value;
                            return (
                              <label
                                key={opt.value}
                                className={`flex min-h-[48px] flex-col items-center justify-center rounded-lg border px-1.5 py-2 text-center transition-colors cursor-pointer select-none ${
                                  selected
                                    ? 'border-[#1E40AF] bg-[#1E40AF] text-white'
                                    : 'border-[#E2E6EC] bg-[#F7F8FA] text-[#334155] hover:border-[#94A3B8] hover:bg-white'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={question.id}
                                  value={opt.value}
                                  checked={selected}
                                  onChange={() =>
                                    onAnswerChange(question.id, opt.value)
                                  }
                                  className="sr-only"
                                />
                                <span
                                  className={`font-mono text-sm font-semibold tabular-nums ${
                                    selected ? 'text-white' : 'text-[#111827]'
                                  }`}
                                >
                                  {opt.shortLabel}
                                </span>
                                <span
                                  className={`mt-0.5 text-[11px] leading-tight hidden sm:block ${
                                    selected ? 'text-[#DBEAFE]' : 'text-[#64748B]'
                                  }`}
                                >
                                  {opt.label}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                        <div className="mt-2 flex items-center justify-between text-[11px] text-[#64748B] sm:hidden">
                          <span>1 · Not like me</span>
                          <span>5 · Definitely me</span>
                        </div>
                        {isMissingError && (
                          <p className="mt-3 sm:ml-9 inline-flex items-center gap-1.5 text-xs font-medium text-[#DC2626]">
                            <AlertCircle className="h-3.5 w-3.5" />
                            Please select a response for this question.
                          </p>
                        )}
                      </fieldset>
                    );
                  }

                  // Scenario multiple-choice question
                  return (
                    <fieldset
                      key={question.id}
                      id={`question-${question.id}`}
                      className={`rounded-xl border bg-white p-5 sm:p-6 transition-colors ${
                        isMissingError
                          ? 'border-[#DC2626] bg-[#FEF2F2]/30'
                          : isAnswered
                            ? 'border-[#CBD2DC]'
                            : 'border-[#E2E6EC]'
                      }`}
                    >
                      <legend className="sr-only">
                        Question {globalIndex}: {question.prompt}
                      </legend>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 font-mono text-xs font-medium text-[#64748B] w-6 shrink-0 tabular-nums">
                            {String(globalIndex).padStart(2, '0')}
                          </span>
                          <div>
                            <p className="text-xs font-medium text-[#64748B]">
                              {question.context}
                            </p>
                            <p className="mt-1 text-[15px] font-medium leading-snug text-[#111827]">
                              {question.prompt}
                            </p>
                          </div>
                        </div>
                        {isAnswered && (
                          <span
                            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F0FDFA] text-[#0F766E]"
                            aria-label="Answered"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </div>

                      <div
                        className="mt-5 grid gap-3 sm:ml-9 sm:grid-cols-2"
                        role="radiogroup"
                        aria-label={question.prompt}
                      >
                        {question.options.map((opt) => {
                          const selected = currentValue === opt.id;
                          return (
                            <label
                              key={opt.id}
                              className={`flex items-start gap-3 rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                                selected
                                  ? 'border-[#1E40AF] bg-[#EFF6FF]'
                                  : 'border-[#E2E6EC] bg-[#F7F8FA] hover:border-[#94A3B8] hover:bg-white'
                              }`}
                            >
                              <input
                                type="radio"
                                name={question.id}
                                value={opt.id}
                                checked={selected}
                                onChange={() =>
                                  onAnswerChange(question.id, opt.id)
                                }
                                className="sr-only"
                              />
                              <span
                                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold uppercase ${
                                  selected
                                    ? 'bg-[#1E40AF] text-white'
                                    : 'border border-[#CBD2DC] bg-white text-[#475569]'
                                }`}
                              >
                                {opt.id}
                              </span>
                              <div>
                                <p
                                  className={`text-sm font-medium leading-snug ${
                                    selected ? 'text-[#1E3A8A]' : 'text-[#111827]'
                                  }`}
                                >
                                  {opt.label}
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                                  {opt.detail}
                                </p>
                              </div>
                            </label>
                          );
                        })}
                      </div>

                      {isMissingError && (
                        <p className="mt-3 sm:ml-9 inline-flex items-center gap-1.5 text-xs font-medium text-[#DC2626]">
                          <AlertCircle className="h-3.5 w-3.5" />
                          Please choose one option to continue.
                        </p>
                      )}
                    </fieldset>
                  );
                })}
              </div>
            </section>
          );
        })}

        {/* Form Submission Area */}
        <section className="rounded-xl border border-[#E2E6EC] bg-white p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#111827]">
              {unansweredIds.length === 0
                ? 'All 30 questions answered'
                : `${unansweredIds.length} question${unansweredIds.length === 1 ? '' : 's'} remaining`}
            </h3>
            <p className="mt-1 text-sm text-[#475569]">
              {unansweredIds.length === 0
                ? 'Submit to unlock your six-domain radar chart and ranked career recommendations.'
                : 'Finish the highlighted questions and your personalized report will appear instantly.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {confirmReset ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetConfirm}
                  className="rounded-lg bg-[#DC2626] px-3.5 py-2.5 text-sm font-medium text-white hover:bg-[#B91C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Clear all answers
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg border border-[#CBD2DC] px-3.5 py-2.5 text-sm font-medium text-[#334155] hover:bg-[#F1F3F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD2DC] px-4 py-2.5 text-sm font-medium text-[#475569] hover:bg-[#F1F3F6] hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            )}

            <button
              id="quiz-submit-button"
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              See My Career Matches
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </form>

      {/* Compact Sticky Progress Strip (well under 15% mobile height) */}
      <div className="no-print fixed right-0 bottom-0 left-0 z-30 border-t border-[#E2E6EC] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[920px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-1 items-center gap-3 min-w-0">
            <span className="font-mono text-xs font-medium text-[#111827] whitespace-nowrap shrink-0 tabular-nums">
              {answeredCount}/{totalQuestions}
            </span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E2E6EC]">
              <div
                className="h-full rounded-full bg-[#1E40AF] transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="hidden sm:inline font-mono text-xs text-[#64748B] whitespace-nowrap shrink-0 tabular-nums">
              {progressPercent}%
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              if (unansweredIds.length === 0) {
                onSubmit();
              } else {
                setShowValidation(true);
                const target = document.getElementById(
                  `question-${unansweredIds[0]}`
                );
                target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }}
            className="rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {unansweredIds.length === 0 ? 'See Results' : 'Next Unanswered'}
          </button>
        </div>
      </div>
    </main>
  );
}
