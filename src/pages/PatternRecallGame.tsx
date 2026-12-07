import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ElderSidebar } from '../components/layout/ElderSidebar';
import { ElderHeader } from '../components/layout/ElderHeader';
import { AccessibilityBar } from '../components/common/AccessibilityBar';
import { MaterialIcon } from '../components/common/MaterialIcon';
import { useSpeech } from '../hooks/useSpeech';

interface PatternRound {
  id: number;
  sequence: { icon: string; nameKey: string; color: string }[];
  correctAnswer: { icon: string; nameKey: string; color: string };
  options: { icon: string; nameKey: string; color: string }[];
  hintKey: string;
}

const ROUNDS: PatternRound[] = [
  {
    id: 1,
    sequence: [
      { icon: 'spa', nameKey: 'pattern_recall.items.lotus', color: 'bg-primary-container text-on-primary' },
      { icon: 'wb_sunny', nameKey: 'pattern_recall.items.sun', color: 'bg-tertiary-fixed text-on-tertiary-fixed' },
      { icon: 'spa', nameKey: 'pattern_recall.items.lotus', color: 'bg-primary-container text-on-primary' },
      { icon: 'wb_sunny', nameKey: 'pattern_recall.items.sun', color: 'bg-tertiary-fixed text-on-tertiary-fixed' },
    ],
    correctAnswer: { icon: 'spa', nameKey: 'pattern_recall.items.lotus', color: 'bg-primary-container text-on-primary' },
    options: [
      { icon: 'wb_sunny', nameKey: 'pattern_recall.items.sun', color: 'bg-tertiary-fixed text-on-tertiary-fixed' },
      { icon: 'spa', nameKey: 'pattern_recall.items.lotus', color: 'bg-primary-container text-on-primary' },
      { icon: 'filter_vintage', nameKey: 'pattern_recall.items.rose', color: 'bg-secondary-container text-on-secondary-container' },
      { icon: 'local_florist', nameKey: 'pattern_recall.items.tulip', color: 'bg-surface-container text-primary' },
    ],
    hintKey: 'pattern_recall.hints.r1',
  },
  {
    id: 2,
    sequence: [
      { icon: 'music_note', nameKey: 'pattern_recall.items.chime_note', color: 'bg-secondary-container text-on-secondary-container' },
      { icon: 'music_note', nameKey: 'pattern_recall.items.chime_note', color: 'bg-secondary-container text-on-secondary-container' },
      { icon: 'graphic_eq', nameKey: 'pattern_recall.items.sound_waves', color: 'bg-primary text-on-primary' },
      { icon: 'music_note', nameKey: 'pattern_recall.items.chime_note', color: 'bg-secondary-container text-on-secondary-container' },
      { icon: 'music_note', nameKey: 'pattern_recall.items.chime_note', color: 'bg-secondary-container text-on-secondary-container' },
    ],
    correctAnswer: { icon: 'graphic_eq', nameKey: 'pattern_recall.items.sound_waves', color: 'bg-primary text-on-primary' },
    options: [
      { icon: 'music_note', nameKey: 'pattern_recall.items.chime_note', color: 'bg-secondary-container text-on-secondary-container' },
      { icon: 'graphic_eq', nameKey: 'pattern_recall.items.sound_waves', color: 'bg-primary text-on-primary' },
      { icon: 'notifications', nameKey: 'pattern_recall.items.bell', color: 'bg-tertiary-fixed text-on-tertiary-fixed' },
      { icon: 'volume_up', nameKey: 'pattern_recall.items.chime', color: 'bg-surface-container text-primary' },
    ],
    hintKey: 'pattern_recall.hints.r2',
  },
  {
    id: 3,
    sequence: [
      { icon: 'local_cafe', nameKey: 'pattern_recall.items.warm_tea', color: 'bg-tertiary-container text-on-tertiary-container' },
      { icon: 'park', nameKey: 'pattern_recall.items.garden_tree', color: 'bg-secondary text-on-secondary' },
      { icon: 'cottage', nameKey: 'pattern_recall.items.home', color: 'bg-primary-container text-on-primary' },
      { icon: 'local_cafe', nameKey: 'pattern_recall.items.warm_tea', color: 'bg-tertiary-container text-on-tertiary-container' },
      { icon: 'park', nameKey: 'pattern_recall.items.garden_tree', color: 'bg-secondary text-on-secondary' },
    ],
    correctAnswer: { icon: 'cottage', nameKey: 'pattern_recall.items.home', color: 'bg-primary-container text-on-primary' },
    options: [
      { icon: 'cottage', nameKey: 'pattern_recall.items.home', color: 'bg-primary-container text-on-primary' },
      { icon: 'local_cafe', nameKey: 'pattern_recall.items.warm_tea', color: 'bg-tertiary-container text-on-tertiary-container' },
      { icon: 'park', nameKey: 'pattern_recall.items.garden_tree', color: 'bg-secondary text-on-secondary' },
      { icon: 'bedtime', nameKey: 'pattern_recall.items.rest', color: 'bg-surface-container text-primary' },
    ],
    hintKey: 'pattern_recall.hints.r3',
  },
];

export const PatternRecallGame: React.FC = () => {
  const { t } = useTranslation();
  const { speak, isSpeaking } = useSpeech();
  const [currentRoundIdx, setCurrentRoundIdx] = useState(0);
  const [selectedOptionKey, setSelectedOptionKey] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [roundsCompleted, setRoundsCompleted] = useState(0);

  const round = ROUNDS[currentRoundIdx];

  const handleHearPattern = () => {
    const seqNames = round.sequence.map((s) => t(s.nameKey)).join(', ');
    speak(
      `${t('pattern_recall.prompt_title')} ${seqNames}. ${t('pattern_recall.choose_next')}`
    );
  };

  const handleSelectOption = (option: { nameKey: string }) => {
    setSelectedOptionKey(option.nameKey);

    const localizedName = t(option.nameKey);
    if (option.nameKey === round.correctAnswer.nameKey) {
      setFeedback({
        isCorrect: true,
        message: t('pattern_recall.correct_feedback', { name: localizedName }),
      });
      speak(t('pattern_recall.correct_feedback', { name: localizedName }));
      setRoundsCompleted((r) => r + 1);
    } else {
      setFeedback({
        isCorrect: false,
        message: t('pattern_recall.incorrect_feedback'),
      });
      speak(t('pattern_recall.incorrect_feedback'));
    }
  };

  const handleNextRound = () => {
    setSelectedOptionKey(null);
    setFeedback(null);
    if (currentRoundIdx + 1 < ROUNDS.length) {
      setCurrentRoundIdx((idx) => idx + 1);
    } else {
      setCurrentRoundIdx(0);
    }
  };

  const handleHint = () => {
    const hintText = t(round.hintKey);
    speak(hintText);
    alert(hintText);
  };

  return (
    <div className="min-h-screen bg-surface">
      <AccessibilityBar />
      <ElderSidebar />
      <ElderHeader />

      <div className="md:pl-72 pt-20">
        <main className="w-full px-4 sm:px-6 md:px-gutter py-6 max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-surface-container-high/60">
            <div className="flex items-center gap-3">
              <NavLink
                to="/games"
                className="w-11 h-11 rounded-xl bg-surface-container-low hover:bg-surface-container flex items-center justify-center text-primary"
                title={t('common.back_to_games')}
              >
                <MaterialIcon name="arrow_back" size={24} />
              </NavLink>
              <div>
                <h1 className="font-headline text-headline-sm text-primary font-bold">
                  {t('pattern_recall.title')}
                </h1>
                <p className="font-sans text-xs text-secondary font-medium">
                  {t('pattern_recall.round_info', { round: round.id, total: ROUNDS.length })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleHearPattern}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSpeaking ? 'bg-tertiary text-on-tertiary animate-pulse' : 'bg-primary text-on-primary'
                }`}
              >
                <MaterialIcon name="volume_up" size={18} />
                <span>{t('pattern_recall.hear_instructions')}</span>
              </button>

              <button
                type="button"
                onClick={handleHint}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold hover:shadow-xs cursor-pointer"
              >
                <MaterialIcon name="lightbulb" size={18} />
                <span>{t('common.gentle_hint')}</span>
              </button>
            </div>
          </div>

          {/* Prompt card */}
          <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-md border border-outline-variant/30 mb-8">
            <h2 className="font-headline text-headline-md text-on-surface font-semibold mb-2">
              {t('pattern_recall.prompt_title')}
            </h2>
            <p className="font-sans text-body-md text-on-surface-variant mb-6">
              {t('pattern_recall.prompt_sub')}
            </p>

            {/* SEQUENCE ROW */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap p-6 rounded-2xl bg-surface-container-low mb-6 border border-outline-variant/20">
              {round.sequence.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 sm:gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl ${item.color} flex items-center justify-center shadow-sm`}
                    >
                      <MaterialIcon name={item.icon} size={36} />
                    </div>
                    <span className="font-sans text-[11px] font-semibold text-on-surface-variant mt-1.5">
                      {t(item.nameKey)}
                    </span>
                  </div>
                  {idx < round.sequence.length && (
                    <MaterialIcon name="arrow_forward" size={20} className="text-outline" />
                  )}
                </div>
              ))}

              {/* TARGET QUESTION MARK */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-3 border-dashed border-primary bg-primary-fixed/20 text-primary flex items-center justify-center font-bold text-2xl animate-pulse">
                  ?
                </div>
                <span className="font-sans text-[11px] font-bold text-primary mt-1.5">
                  {t('pattern_recall.next_item')}
                </span>
              </div>
            </div>

            {/* CHOICE SELECTION AREA */}
            <div className="mt-8">
              <h3 className="font-headline text-headline-sm text-on-surface font-semibold mb-4 text-center">
                {t('pattern_recall.choose_next')}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {round.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(opt)}
                    className={`p-5 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all cursor-pointer transform hover:scale-102 ${
                      selectedOptionKey === opt.nameKey
                        ? opt.nameKey === round.correctAnswer.nameKey
                          ? 'border-secondary bg-secondary-container/40 ring-4 ring-secondary/50'
                          : 'border-error bg-error-container/30'
                        : 'border-outline-variant/40 bg-surface-container-lowest hover:border-primary hover:shadow-md'
                    }`}
                  >
                    <div className={`w-14 h-14 rounded-xl ${opt.color} flex items-center justify-center shadow-xs`}>
                      <MaterialIcon name={opt.icon} size={30} />
                    </div>
                    <span className="font-sans text-sm font-bold text-on-surface">
                      {t(opt.nameKey)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* FEEDBACK BANNER */}
            {feedback && (
              <div
                className={`mt-6 p-4 rounded-xl text-center text-sm font-bold flex flex-col sm:flex-row items-center justify-between gap-3 animate-fade-in ${
                  feedback.isCorrect
                    ? 'bg-secondary-container text-on-secondary-container border border-secondary'
                    : 'bg-surface-container text-on-surface border border-outline-variant'
                }`}
              >
                <div className="flex items-center gap-2">
                  <MaterialIcon
                    name={feedback.isCorrect ? 'check_circle' : 'help_outline'}
                    size={24}
                    className={feedback.isCorrect ? 'text-secondary' : 'text-primary'}
                  />
                  <span>{feedback.message}</span>
                </div>
                {feedback.isCorrect && (
                  <button
                    type="button"
                    onClick={handleNextRound}
                    className="px-5 py-2 rounded-xl bg-primary text-on-primary font-bold shadow-xs hover:bg-primary-container transition-colors cursor-pointer shrink-0"
                  >
                    {t('pattern_recall.next_pattern')}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* CAREGIVER & FAMILY SYNC FOOTNOTE */}
          <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-center justify-between text-xs text-on-surface-variant flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <MaterialIcon name="verified" size={18} className="text-secondary" />
              <span>
                {t('pattern_recall.sync_note', { count: roundsCompleted })}
              </span>
            </div>
            <NavLink to="/caregiver" className="text-primary font-bold hover:underline">
              {t('pattern_recall.view_portal')}
            </NavLink>
          </div>
        </main>
      </div>
    </div>
  );
};
