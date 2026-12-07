import React, { useState, useEffect, useCallback } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ElderSidebar } from '../components/layout/ElderSidebar';
import { ElderHeader } from '../components/layout/ElderHeader';
import { AccessibilityBar } from '../components/common/AccessibilityBar';
import { MaterialIcon } from '../components/common/MaterialIcon';
import { useSpeech } from '../hooks/useSpeech';

interface CardData {
  id: string;
  pairKey: 'apple' | 'bird' | 'rose' | 'jasmine';
  nameKey: string;
  imageSrc: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const BASE_CARD_PAIRS = [
  {
    pairKey: 'apple' as const,
    nameKey: 'memory_match.cards.apple',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBP0XXsM85rMW-YkRZDBPLNHu64HqDXojPcLvf2ZWTUWjE8v2ZUfR5Qr0bfuWoinO3jXinDteqoIJT3nEZf9QwgBlfzYYNJQBIQx5t00GK6-g',
  },
  {
    pairKey: 'bird' as const,
    nameKey: 'memory_match.cards.bird',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBu1KJH4ofyBav7-ihZkftSkUACCy84Lfm9pfV54IZCx5OQJgH4QKfyVyn_iSulorTgpxN4fg01BjC4JJr2Q9OXw3y9zB0hfem964SZy3MDAcjmL08QAREf_52Z-LaP8OxWYPgxBrXO8nMSE7haTUTY-kSuwVuNnghd-5f4Au2PLHb17BoWp6KFjzYZCB1CjA_7SFH_Niy-VK1CBncjZjGRWQy7AuJU9O7om3ka1wGR1c435f_h-Wze',
  },
  {
    pairKey: 'rose' as const,
    nameKey: 'memory_match.cards.rose',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjHi5u6zYzHnvqX4ZuXqDDiQn13Ps_oHKW_VVIBFFlZEQjkN1DZuBtNXOHWRJBRToHCzZ4LdxwqzgIzqU_zWRvJW7UzMSoBawGGwOQr-qHMqgC3IBu-QwzR6W0tBMVLD_Hd3E6RsnuWmGBvhLhVsNmH4zS-gC_GQ-a5PN-NS8am5EOyEFzB0Y1oNGQ2ZAM3-PQEW2off0IQKV_SSKUJKyFixhVcPk7ZW0uYDy3SM-H5QFxt_odq_7D',
  },
  {
    pairKey: 'jasmine' as const,
    nameKey: 'memory_match.cards.jasmine',
    imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWnGBEgrL0Y9d8ZIYkdugn6VKOkgjMk-hArxgv-LlQq0hjW4vn2UrVmMFRnYYa8mMpNbDWkNi0lLrFCXpZrOX5PMjYHt464JCagPVCEaMR9bi98C6ZGDWPMHjnsN-NCmXjRBYTxWRusGTE6cPTTAeHoUHnI5amOlXIsbffQSVG1a-OwNpW-PYTShkAlbhpa0FQU7jviE_MQ8--TSssll5ODQh0XwfIQecYfmAC9SOJRefA9ZbdRGnY',
  },
];

// Gentle chime synthesis using Web Audio API
function playGentleChime(frequency = 520) {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(frequency * 1.5, ctx.currentTime + 0.3);

    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.8);
  } catch {
    // Audio context silently ignored if unavailable
  }
}

export const MemoryMatchGame: React.FC = () => {
  const { t } = useTranslation();
  const { speak } = useSpeech();
  const [cards, setCards] = useState<CardData[]>([]);
  const [flippedCards, setFlippedCards] = useState<CardData[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [matchedPairsCount, setMatchedPairsCount] = useState(0);
  const [secondsSpent, setSecondsSpent] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);

  // Initialize and shuffle deck
  const initializeGame = useCallback(() => {
    const deck: CardData[] = [];
    BASE_CARD_PAIRS.forEach((item) => {
      // 2 cards for each pair
      deck.push({
        id: `${item.pairKey}-1`,
        pairKey: item.pairKey,
        nameKey: item.nameKey,
        imageSrc: item.imageSrc,
        isFlipped: false,
        isMatched: false,
      });
      deck.push({
        id: `${item.pairKey}-2`,
        pairKey: item.pairKey,
        nameKey: item.nameKey,
        imageSrc: item.imageSrc,
        isFlipped: false,
        isMatched: false,
      });
    });

    // Shuffle gently
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    setCards(deck);
    setFlippedCards([]);
    setIsProcessing(false);
    setMatchedPairsCount(0);
    setSecondsSpent(0);
    setGameCompleted(false);
  }, []);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  // Gentle count-up timer
  useEffect(() => {
    if (gameCompleted) return;
    const timer = setInterval(() => {
      setSecondsSpent((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [gameCompleted]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleCardClick = (card: CardData) => {
    if (isProcessing || card.isFlipped || card.isMatched) return;

    playGentleChime(440);

    // Flip this card
    const updatedCards = cards.map((c) => (c.id === card.id ? { ...c, isFlipped: true } : c));
    setCards(updatedCards);

    const newFlipped = [...flippedCards, card];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setIsProcessing(true);
      const [first, second] = newFlipped;

      if (first.pairKey === second.pairKey) {
        // MATCH!
        setTimeout(() => {
          playGentleChime(660);
          setCards((prev) =>
            prev.map((c) =>
              c.pairKey === first.pairKey ? { ...c, isMatched: true, isFlipped: true } : c
            )
          );
          setFlippedCards([]);
          setIsProcessing(false);
          const nextCount = matchedPairsCount + 1;
          setMatchedPairsCount(nextCount);

          const localizedCardName = t(first.nameKey);
          if (nextCount === BASE_CARD_PAIRS.length) {
            setGameCompleted(true);
            speak(t('memory_match.all_found_speech'));
          } else {
            speak(t('memory_match.match_found_speech', { name: localizedCardName }));
          }
        }, 600);
      } else {
        // NO MATCH - gently flip back
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === first.id || c.id === second.id ? { ...c, isFlipped: false } : c
            )
          );
          setFlippedCards([]);
          setIsProcessing(false);
        }, 1100);
      }
    }
  };

  const handleHint = () => {
    // Find first unmatched pair
    const unmatched = cards.filter((c) => !c.isMatched);
    if (unmatched.length === 0) return;
    const targetPair = unmatched[0].pairKey;
    const pairName = t(unmatched[0].nameKey);

    // Flash them briefly
    setCards((prev) =>
      prev.map((c) => (c.pairKey === targetPair ? { ...c, isFlipped: true } : c))
    );
    speak(t('memory_match.hint_speech', { name: pairName }));

    setTimeout(() => {
      setCards((prev) =>
        prev.map((c) =>
          c.pairKey === targetPair && !c.isMatched ? { ...c, isFlipped: false } : c
        )
      );
    }, 1400);
  };

  return (
    <div className="min-h-screen bg-surface">
      <AccessibilityBar />
      <ElderSidebar />
      <ElderHeader />

      <div className="md:pl-72 pt-20">
        <main className="w-full px-4 sm:px-6 md:px-gutter py-6 max-w-5xl mx-auto">
          {/* Top In-Game Bar */}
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
                  {t('memory_match.title')}
                </h1>
                <p className="font-sans text-xs text-secondary font-medium">
                  {t('memory_match.subtitle')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              {/* Pace stopwatch */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-container-low text-xs font-semibold text-on-surface">
                <MaterialIcon name="schedule" size={18} className="text-secondary" />
                <span>{t('memory_match.pace', { time: formatTime(secondsSpent) })}</span>
              </div>

              {/* Pairs progress */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary-container text-on-secondary-container text-xs font-bold">
                <MaterialIcon name="task_alt" size={18} />
                <span>
                  {t('memory_match.found_counter', {
                    found: matchedPairsCount,
                    total: BASE_CARD_PAIRS.length,
                  })}
                </span>
              </div>

              {/* Hint button */}
              <button
                type="button"
                onClick={handleHint}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold hover:shadow-xs cursor-pointer"
                title={t('common.gentle_hint')}
              >
                <MaterialIcon name="lightbulb" size={18} />
                <span>{t('common.hint')}</span>
              </button>

              {/* Restart */}
              <button
                type="button"
                onClick={initializeGame}
                className="p-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface cursor-pointer"
                title={t('common.play_again')}
              >
                <MaterialIcon name="replay" size={20} />
              </button>
            </div>
          </div>

          {/* Prompt banner */}
          <div className="bg-surface-container-low rounded-xl p-4 mb-6 flex items-center justify-between text-sm">
            <div className="flex items-center gap-2.5 text-on-surface">
              <MaterialIcon name="touch_app" size={22} className="text-primary" />
              <span>{t('memory_match.tap_prompt')}</span>
            </div>
            <button
              type="button"
              onClick={() => speak(t('memory_match.speech_instructions'))}
              className="text-xs text-primary font-bold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <MaterialIcon name="volume_up" size={18} /> {t('memory_match.hear')}
            </button>
          </div>

          {/* Cards Grid (2 rows x 4 columns) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mb-8">
            {cards.map((card) => (
              <div
                key={card.id}
                onClick={() => handleCardClick(card)}
                className={`relative h-44 sm:h-52 rounded-2xl cursor-pointer transition-all duration-300 transform select-none ${
                  card.isMatched
                    ? 'ring-4 ring-secondary/70 shadow-md scale-98 opacity-90'
                    : card.isFlipped
                    ? 'shadow-lg scale-102 ring-2 ring-primary/40'
                    : 'hover:scale-102 hover:shadow-md'
                }`}
              >
                {/* CARD FACE DOWN */}
                {!card.isFlipped && !card.isMatched && (
                  <div className="w-full h-full rounded-2xl bg-gradient-to-br from-primary-container to-primary flex flex-col items-center justify-center p-4 border border-outline-variant/30 text-on-primary shadow-sm">
                    <div className="w-14 h-14 rounded-full bg-on-primary/10 flex items-center justify-center mb-2">
                      <MaterialIcon name="filter_vintage" size={32} />
                    </div>
                    <span className="font-sans text-xs tracking-wider uppercase font-semibold text-on-primary/80">
                      {t('common.brand')}
                    </span>
                  </div>
                )}

                {/* CARD FACE UP / MATCHED */}
                {(card.isFlipped || card.isMatched) && (
                  <div className="w-full h-full rounded-2xl bg-surface-container-lowest p-3 border-2 border-primary-container flex flex-col items-center justify-between overflow-hidden shadow-sm">
                    <div className="w-full h-32 rounded-xl overflow-hidden bg-surface-container">
                      <img
                        src={card.imageSrc}
                        alt={t(card.nameKey)}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>
                    <div className="w-full flex items-center justify-between px-1 pt-1">
                      <span className="font-sans text-xs font-bold text-on-surface truncate">
                        {t(card.nameKey)}
                      </span>
                      {card.isMatched && (
                        <MaterialIcon name="check_circle" size={18} className="text-secondary" />
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Celebration Dialog upon completion */}
          {gameCompleted && (
            <div className="bg-secondary-container/80 border border-secondary rounded-2xl p-6 sm:p-8 text-center shadow-lg">
              <div className="w-16 h-16 rounded-full bg-secondary text-on-secondary flex items-center justify-center mx-auto mb-3 shadow-md">
                <MaterialIcon name="sentiment_very_satisfied" size={36} />
              </div>
              <h2 className="font-headline text-headline-md text-primary font-bold">
                {t('memory_match.completed_title')}
              </h2>
              <p className="font-sans text-body-md text-on-surface-variant max-w-md mx-auto mt-1">
                {t('memory_match.completed_msg', { time: formatTime(secondsSpent) })}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={initializeGame}
                  className="px-6 py-3 rounded-xl bg-primary text-on-primary hover:bg-primary-container font-sans text-sm font-bold shadow-xs cursor-pointer"
                >
                  {t('common.play_another_round')}
                </button>
                <NavLink
                  to="/games/pattern-recall"
                  className="px-6 py-3 rounded-xl bg-surface-container-lowest hover:bg-surface-container text-primary font-sans text-sm font-bold border border-outline-variant/40"
                >
                  {t('memory_match.try_pattern_next')}
                </NavLink>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
