import { useEffect, useMemo, useState } from 'react';
import { AptitudeQuizForm } from './components/AptitudeQuizForm';
import { CareerDetailModal } from './components/CareerDetailModal';
import { CareersExplorerView } from './components/CareersExplorerView';
import { Header } from './components/Header';
import { OverviewPage } from './components/OverviewPage';
import { ResultsView } from './components/ResultsView';
import { SavedCareersView } from './components/SavedCareersView';
import { QUIZ_QUESTIONS } from './data/questions';
import {
  AnswerMap,
  AppView,
  AssessmentResult,
  Career,
  CareerField,
  UserProfile,
} from './types/aptitude';
import { calculateAssessmentResult } from './utils/scoring';
import {
  DEFAULT_PROFILE,
  clearDraftAnswers,
  loadDraftAnswers,
  loadDraftProfile,
  loadResultsHistory,
  loadSavedCareers,
  saveDraftAnswers,
  saveDraftProfile,
  saveResultToHistory,
  saveSavedCareers,
} from './utils/storage';

interface ModalSelection {
  career: Career;
  matchPercent?: number;
  reason?: string;
}

export default function App() {
  const [view, setView] = useState<AppView>('overview');
  const [profile, setProfile] = useState<UserProfile>(() => loadDraftProfile());
  const [answers, setAnswers] = useState<AnswerMap>(() => loadDraftAnswers());
  const [history, setHistory] = useState<AssessmentResult[]>(() =>
    loadResultsHistory()
  );
  const [activeResult, setActiveResult] = useState<AssessmentResult | null>(
    () => loadResultsHistory()[0] ?? null
  );
  const [savedCareerIds, setSavedCareerIds] = useState<string[]>(() =>
    loadSavedCareers()
  );
  const [explorerField, setExplorerField] = useState<CareerField | 'All'>('All');
  const [modalSelection, setModalSelection] = useState<ModalSelection | null>(
    null
  );

  useEffect(() => {
    saveDraftAnswers(answers);
  }, [answers]);

  useEffect(() => {
    saveDraftProfile(profile);
  }, [profile]);

  useEffect(() => {
    saveSavedCareers(savedCareerIds);
  }, [savedCareerIds]);

  const answeredCount = useMemo(
    () =>
      QUIZ_QUESTIONS.filter((q) => {
        const val = answers[q.id];
        return val !== undefined && val !== '';
      }).length,
    [answers]
  );

  const navigate = (nextView: AppView) => {
    if (nextView === 'careers' && view !== 'careers') {
      setExplorerField('All');
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreField = (field: CareerField) => {
    setExplorerField(field);
    setView('careers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswerChange = (questionId: string, value: number | string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleResetForm = () => {
    setAnswers({});
    setProfile(DEFAULT_PROFILE);
    clearDraftAnswers();
  };

  const handleSubmitQuiz = () => {
    const result = calculateAssessmentResult(answers, profile);
    const updatedHistory = saveResultToHistory(result);
    setHistory(updatedHistory);
    setActiveResult(result);
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetakeQuiz = () => {
    setAnswers({});
    clearDraftAnswers();
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSave = (careerId: string) => {
    setSavedCareerIds((prev) =>
      prev.includes(careerId)
        ? prev.filter((id) => id !== careerId)
        : [...prev, careerId]
    );
  };

  const handleSelectCareer = (
    career: Career,
    matchPercent?: number,
    reason?: string
  ) => {
    const matchInfo =
      typeof matchPercent === 'number'
        ? { percent: matchPercent, reason }
        : activeResult?.topMatches.find((m) => m.career.id === career.id);

    setModalSelection({
      career,
      matchPercent:
        matchInfo && 'percent' in matchInfo
          ? matchInfo.percent
          : matchInfo?.matchPercent,
      reason: matchInfo?.reason,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#111827]">
      <Header
        currentView={view}
        hasResults={Boolean(activeResult)}
        savedCount={savedCareerIds.length}
        answeredCount={answeredCount}
        totalQuestions={QUIZ_QUESTIONS.length}
        onNavigate={navigate}
      />

      <div className="flex-1">
        {view === 'overview' && (
          <OverviewPage
            answeredCount={answeredCount}
            totalQuestions={QUIZ_QUESTIONS.length}
            hasResults={Boolean(activeResult)}
            onStartQuiz={() => navigate('quiz')}
            onExploreField={handleExploreField}
            onNavigate={navigate}
          />
        )}

        {view === 'quiz' && (
          <AptitudeQuizForm
            profile={profile}
            answers={answers}
            onProfileChange={setProfile}
            onAnswerChange={handleAnswerChange}
            onResetForm={handleResetForm}
            onSubmit={handleSubmitQuiz}
          />
        )}

        {view === 'results' && activeResult && (
          <ResultsView
            result={activeResult}
            history={history}
            savedCareerIds={savedCareerIds}
            onToggleSave={handleToggleSave}
            onSelectCareer={handleSelectCareer}
            onSelectHistoryResult={(attempt) => {
              setActiveResult(attempt);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onRetakeQuiz={handleRetakeQuiz}
          />
        )}

        {view === 'careers' && (
          <CareersExplorerView
            key={explorerField}
            initialField={explorerField}
            latestResult={activeResult}
            savedCareerIds={savedCareerIds}
            onToggleSave={handleToggleSave}
            onSelectCareer={handleSelectCareer}
            onStartQuiz={() => navigate('quiz')}
          />
        )}

        {view === 'saved' && (
          <SavedCareersView
            savedCareerIds={savedCareerIds}
            latestResult={activeResult}
            onToggleSave={handleToggleSave}
            onSelectCareer={handleSelectCareer}
            onNavigate={navigate}
          />
        )}
      </div>

      <footer className="no-print border-t border-[#E2E6EC] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-4 py-6 text-xs text-[#64748B] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            <span className="font-display font-semibold text-[#111827]">
              Pathwise
            </span>{' '}
            · Your answers and saved careers stay privately on this device.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigate('overview')}
              className="hover:text-[#111827] cursor-pointer"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => navigate('quiz')}
              className="hover:text-[#111827] cursor-pointer"
            >
              Take Quiz
            </button>
            <button
              type="button"
              onClick={() => navigate('careers')}
              className="hover:text-[#111827] cursor-pointer"
            >
              Career Directory
            </button>
          </div>
        </div>
      </footer>

      <CareerDetailModal
        career={modalSelection?.career ?? null}
        matchPercent={modalSelection?.matchPercent}
        reason={modalSelection?.reason}
        userScores={activeResult?.scores}
        isSaved={
          modalSelection
            ? savedCareerIds.includes(modalSelection.career.id)
            : false
        }
        onToggleSave={handleToggleSave}
        onSelectCareer={(nextCareer) => handleSelectCareer(nextCareer)}
        onClose={() => setModalSelection(null)}
      />
    </div>
  );
}
