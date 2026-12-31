import { Figtree_500Medium, Figtree_700Bold } from '@expo-google-fonts/figtree';
import { LilitaOne_400Regular } from '@expo-google-fonts/lilita-one';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DIFFICULTIES, findTeam, SPORTS, type Category, type Difficulty, type Group, type Sport, type Topic } from './data/catalog';
import { buildQuiz, countCorrect, QUESTIONS_PER_QUIZ, type Answer, type Question } from './game/quiz';
import { CategoryScreen } from './screens/CategoryScreen';
import { DifficultyScreen } from './screens/DifficultyScreen';
import { LoadingScreen } from './screens/LoadingScreen';
import { MessageScreen } from './screens/MessageScreen';
import { NameScreen } from './screens/NameScreen';
import { QuizScreen } from './screens/QuizScreen';
import { ResultScreen } from './screens/ResultScreen';
import { SportScreen } from './screens/SportScreen';
import { TeamScreen } from './screens/TeamScreen';
import { loadPlayer, savePlayer, type Player } from './services/player';
import { getQuestions } from './services/questions';
import { color } from './theme';

type Step = 'sport' | 'category' | 'team' | 'difficulty' | 'name' | 'loading' | 'offline' | 'empty' | 'quiz' | 'result';
const BACK: Record<Step, Step | null> = {
  sport: null, category: 'sport', team: 'category', difficulty: 'category', name: 'difficulty', loading: 'difficulty',
  offline: 'difficulty', empty: 'difficulty', quiz: 'difficulty', result: 'difficulty',
};

/** A quiz keeps its own difficulty, so its stars never depend on what was tapped afterwards. */
type Game = { id: number; difficulty: Difficulty; questions: Question[]; answers: Answer[] };

const starsFor = (difficulty: Difficulty) => DIFFICULTIES.find((d) => d.id === difficulty)!.stars;

export default function App() {
  const [fontsReady, fontError] = useFonts({ LilitaOne_400Regular, Figtree_500Medium, Figtree_700Bold });
  const [player, setPlayer] = useState<Player | null>(null);
  const [saved, setSaved] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [step, setStep] = useState<Step>('sport');
  const [sport, setSport] = useState<Sport>(SPORTS[0]);
  const [group, setGroup] = useState<Group['id']>('international');
  const [category, setCategory] = useState<Category>(SPORTS[0].generic);
  const [topic, setTopic] = useState<Topic>(SPORTS[0].generic);
  // Where the topic was picked: the category tiles, a list of teams, or the shortcut on the first screen.
  const [pickedFrom, setPickedFrom] = useState<Step>('category');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [game, setGame] = useState<Game | null>(null);
  // Goes up on every move, so questions that arrive after the player has moved on are ignored.
  const move = useRef(0);

  const readPlayer = useCallback(async () => {
    setSaved('loading');
    try {
      setPlayer(await loadPlayer());
      setSaved('ready');
    } catch {
      setSaved('failed');
    }
  }, []);
  useEffect(() => { readPlayer(); }, [readPlayer]);

  const goTo = useCallback((to: Step) => {
    move.current += 1;
    setStep(to);
  }, []);

  const backStep = step === 'difficulty' ? pickedFrom : BACK[step];

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!backStep) return false; // Let Android leave the app.
      goTo(backStep);
      return true;
    });
    return () => sub.remove();
  }, [backStep, goTo]);

  const updatePlayer = (p: Player) => { setPlayer(p); savePlayer(p); };
  const stars = player?.stars ?? 0;
  const myTeam = player?.team ? findTeam(player.team.sport, player.team.id) : null;

  const pickTopic = (t: Topic, from: Step) => {
    setTopic(t);
    setPickedFrom(from);
    goTo('difficulty');
  };

  // The name is asked for once, when the player first decides to play.
  const pickDifficulty = (level: Difficulty) => {
    setDifficulty(level);
    if (player) start(level);
    else goTo('name');
  };

  const start = async (level: Difficulty) => {
    goTo('loading');
    const request = move.current;
    try {
      const raw = await getQuestions(sport.id, topic.id, level);
      if (request !== move.current) return;
      if (raw.length < QUESTIONS_PER_QUIZ) return goTo('empty');
      setGame({ id: request, difficulty: level, questions: buildQuiz(raw), answers: [] });
      goTo('quiz');
    } catch {
      if (request === move.current) goTo('offline');
    }
  };

  const finish = (played: Game, answers: Answer[]) => {
    setGame({ ...played, answers });
    const earned = countCorrect(played.questions, answers) * starsFor(played.difficulty);
    if (player) {
      const team = findTeam(sport.id, topic.id) ? { sport: sport.id, id: topic.id } : player.team;
      updatePlayer({ ...player, stars: player.stars + earned, team });
    }
    goTo('result');
  };

  const screen = () => {
    if (saved === 'loading' || (!fontsReady && !fontError)) return null;
    if (saved === 'failed') {
      return (
        <MessageScreen
          sport="football" title="SportsIQ"
          message="Your saved stars couldn't be read. They haven't been changed."
          actions={[{ label: 'Try again', onPress: readPlayer }]}
        />
      );
    }
    const back = () => goTo(backStep ?? 'sport');
    const otherCategory = { label: 'Change category', onPress: () => goTo('category') };
    switch (step) {
      case 'sport':
        return (
          <SportScreen
            name={player?.name} stars={stars} team={myTeam?.team}
            onPick={(id) => { setSport(SPORTS.find((s) => s.id === id)!); setGroup('international'); goTo('category'); }}
            onTeam={() => { if (myTeam) { setSport(myTeam.sport); pickTopic(myTeam.team, 'sport'); } }}
          />
        );
      case 'category':
        return (
          <CategoryScreen
            sport={sport} stars={stars} group={group} onGroup={setGroup} onBack={back}
            onPick={(c) => { setCategory(c); if (c.teams) goTo('team'); else pickTopic(c, 'category'); }}
          />
        );
      case 'team':
        return (
          <TeamScreen
            sport={sport} category={category} stars={stars} onBack={back}
            onAll={() => pickTopic(category, 'team')} onTeam={(t) => pickTopic(t, 'team')}
          />
        );
      case 'difficulty':
        return <DifficultyScreen sport={sport} topic={topic} stars={stars} onBack={back} onPick={pickDifficulty} />;
      case 'name':
        return (
          <NameScreen sport={sport.id} onBack={back} onDone={(name) => { updatePlayer({ name, stars: 0 }); start(difficulty); }} />
        );
      case 'loading':
        return <LoadingScreen sport={sport.id} title={topic.name} onBack={back} />;
      case 'offline':
        return (
          <MessageScreen
            sport={sport.id} title={topic.name} onBack={back}
            message="The questions didn't load. Check your internet connection, then try again."
            actions={[{ label: 'Try again', onPress: () => start(difficulty) }, otherCategory]}
          />
        );
      case 'empty':
        return (
          <MessageScreen
            sport={sport.id} title={topic.name} onBack={back}
            message="This quiz doesn't have enough questions yet. Pick another category or difficulty."
            actions={[otherCategory, { label: 'Change difficulty', onPress: () => goTo('difficulty') }]}
          />
        );
      case 'quiz':
        return game && (
          <QuizScreen
            key={game.id} sport={sport} topic={topic} questions={game.questions}
            onBack={back} onFinish={(answers) => finish(game, answers)}
          />
        );
      case 'result':
        return game && (
          <ResultScreen
            sport={sport} questions={game.questions} answers={game.answers}
            earned={countCorrect(game.questions, game.answers) * starsFor(game.difficulty)} total={stars}
            onAgain={() => start(game.difficulty)}
            onDifficulty={() => goTo('difficulty')}
            onCategory={() => goTo('category')}
            onSport={() => goTo('sport')}
          />
        );
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <View style={{ flex: 1, backgroundColor: color.ink }}>{screen()}</View>
    </SafeAreaProvider>
  );
}
