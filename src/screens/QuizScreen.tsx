import * as Haptics from 'expo-haptics';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GameButton } from '../components/ui/GameButton';
import { PLAY_MS, PlayScene, type Play } from '../components/scenes/PlayScene';
import { Scoreline, type Mark } from '../components/ui/Scoreline';
import { Screen } from '../components/ui/Screen';
import type { Category, Sport } from '../data/catalog';
import { fillTimedOut, isCorrect, QUIZ_SECONDS, type Answer, type Question } from '../game/quiz';
import { color, font, sportTheme } from '../theme';

type Props = {
  sport: Sport; category: Category; questions: Question[];
  onBack: () => void; onFinish: (answers: Answer[]) => void;
};

const FEEDBACK_MS = PLAY_MS + 450;

export function QuizScreen({ sport, category, questions, onBack, onFinish }: Props) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [msLeft, setMsLeft] = useState(QUIZ_SECONDS * 1000);
  // The clock stops while an answer is being shown, so animations never cost the player time.
  const budget = useRef(QUIZ_SECONDS * 1000);
  const startedAt = useRef(Date.now());
  const locked = useRef(false);
  const finish = useRef(onFinish);
  finish.current = onFinish;

  const showing = answers.length > index;
  const question = questions[index];

  useEffect(() => {
    if (showing) {
      const next = setTimeout(() => {
        if (index + 1 === questions.length) finish.current(answers);
        else setIndex(index + 1);
      }, FEEDBACK_MS);
      return () => clearTimeout(next);
    }
    locked.current = false;
    startedAt.current = Date.now();
    const tick = setInterval(() => {
      const left = Math.max(0, budget.current - (Date.now() - startedAt.current));
      setMsLeft(left);
      if (left === 0 && !locked.current) {
        locked.current = true;
        finish.current(fillTimedOut(questions, answers));
      }
    }, 100);
    return () => clearInterval(tick);
  }, [showing, index, answers, questions]);

  const choose = (option: number) => {
    if (locked.current) return;
    const left = budget.current - (Date.now() - startedAt.current);
    if (left <= 0) return; // The next tick ends the quiz.
    locked.current = true;
    budget.current = left;
    setMsLeft(left);
    setAnswers([...answers, option]);
    Haptics.notificationAsync(
      isCorrect(question, option) ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error,
    ).catch(() => {});
  };

  const play: Play = !showing ? 'ready' : isCorrect(question, answers[index]) ? 'right' : 'wrong';
  const marks = questions.map((q, i): Mark =>
    i < answers.length ? (isCorrect(q, answers[i]) ? 'right' : 'wrong') : i === index ? 'now' : 'next');
  const seconds = Math.ceil(msLeft / 1000);
  const hurry = seconds <= 10;
  const t = sportTheme[sport.id];

  return (
    <Screen sport={sport.id} title={category.name} onBack={onBack}>
      <View style={styles.status}>
        <Scoreline marks={marks} />
        <Text style={[styles.clock, hurry && { color: color.sun }]} accessibilityLabel={`${seconds} seconds left`}>{seconds}</Text>
      </View>
      <View style={[styles.track, { backgroundColor: t.edge }]}>
        <View style={[styles.fill, { width: `${(msLeft / (QUIZ_SECONDS * 1000)) * 100}%`, backgroundColor: hurry ? color.sun : color.chalk }]} />
      </View>
      <PlayScene key={index} sport={sport.id} play={play} />
      <Text style={styles.question} accessibilityLiveRegion="polite">{question.text}</Text>
      <View style={styles.options}>
        {question.options.map((o, i) => {
          const isRight = showing && i === question.correctIndex;
          const isMiss = showing && i === answers[index] && !isRight;
          return (
            <GameButton
              key={o}
              label={o}
              size={20}
              disabled={showing}
              onPress={() => choose(i)}
              face={isRight ? color.right : isMiss ? color.wrong : color.chalk}
              edge={isRight ? color.rightEdge : isMiss ? color.wrongEdge : t.edge}
              style={showing && !isRight && !isMiss && { opacity: 0.45 }}
            />
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  status: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  clock: { fontFamily: font.display, fontSize: 40, lineHeight: 46, color: color.chalk, minWidth: 56, textAlign: 'right' },
  track: { height: 10, borderRadius: 5, overflow: 'hidden', marginBottom: 14 },
  fill: { height: 10, borderRadius: 5 },
  question: {
    fontFamily: font.bold, fontSize: 22, lineHeight: 29, color: color.chalk, textAlign: 'center',
    minHeight: 87, marginTop: 10, marginBottom: 14, textAlignVertical: 'center',
  },
  options: { gap: 11 },
});
