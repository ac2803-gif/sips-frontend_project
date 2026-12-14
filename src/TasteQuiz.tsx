import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, ArrowRight, RefreshCw, X } from 'lucide-react';
import { type Cocktail } from './data';
import { DrinkArt } from './DrinkArt';
import { useI18n } from './i18n';
import { tastes, spirits, times, matchesFor } from './quiz';

const questions = [
  { prompt: '想尝哪种风味？', choices: tastes },
  { prompt: '偏爱哪种基酒？', choices: spirits },
  { prompt: '想花多久调一杯？', choices: times },
];

export function TasteQuiz({ onClose, onOpen }: { onClose: () => void; onOpen: (c: Cocktail) => void }) {
  const { language, t } = useI18n();
  const [answers, setAnswers] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  const step = answers.length;
  useEffect(() => {
    title.current?.focus();
  }, [step]);
  const question = questions[step];
  const matches = question ? [] : matchesFor(answers);
  const drink = matches[index];
  const close = () => dialog.current?.close();
  return (
    <dialog
      ref={dialog}
      className="quiz"
      onClose={onClose}
      aria-label={t('今晚口味小测试')}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <div className="quiz-body">
        <button className="close-dialog icon-button" onClick={close} aria-label={t('关闭测试')}>
          <X />
        </button>
        <div className="eyebrow">
          {t('今晚口味小测试')} · {question ? `0${step + 1} / 03` : 'YOUR MATCH'}
        </div>
        <div className="quiz-meter">
          {questions.map((q, i) => (
            <i key={q.prompt} className={i <= step ? 'filled' : ''} />
          ))}
        </div>
        <h2 ref={title} tabIndex={-1}>
          {t(question ? question.prompt : '今晚，试试这一杯')}
        </h2>
        {question ? (
          <div className="quiz-choices">
            {question.choices.map((option) => (
              <button key={option} onClick={() => setAnswers([...answers, option])}>
                {t(option)}
                <ArrowRight size={15} />
              </button>
            ))}
          </div>
        ) : (
          <div className="quiz-match" aria-live="polite">
            <DrinkArt drink={drink} />
            <h3>{drink.name}</h3>
            <p>
              {language === 'zh' && drink.zh + ' · '}
              {t(drink.flavor)} · {t(drink.base)} · {drink.minutes} {t('分钟')}
            </p>
            <button
              className="primary-button"
              onClick={() => {
                close();
                onOpen(drink);
              }}
            >
              {t('查看配方')}
              <ArrowRight size={17} />
            </button>
            {matches.length > 1 && (
              <button className="text-button" onClick={() => setIndex((index + 1) % matches.length)}>
                {t('换一杯')}
                <RefreshCw size={15} />
              </button>
            )}
          </div>
        )}
        {step > 0 && (
          <button
            className="text-button quiz-back"
            onClick={() => {
              setIndex(0);
              setAnswers(question ? answers.slice(0, -1) : []);
            }}
          >
            <ArrowLeft size={16} />
            {t(question ? '上一题' : '再测一次')}
          </button>
        )}
      </div>
    </dialog>
  );
}
