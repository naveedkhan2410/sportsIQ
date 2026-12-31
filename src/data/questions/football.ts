import type { SportQuestions } from './types';

export const footballQuestions: SportQuestions = {
  generic: {
    easy: [
      ['How many players does each team start with?', '11', '9', '10', '12'],
      ['How long is a match before added time?', '90 minutes', '60 minutes', '80 minutes', '100 minutes'],
      ['Which card sends a player off?', 'Red', 'Yellow', 'Blue', 'Green'],
      ['Who may handle the ball inside their own penalty area?', 'The goalkeeper', 'The captain', 'Any defender', 'The striker'],
      ['What is it called when one player scores three goals?', 'A hat-trick', 'A brace', 'A clean sheet', 'A treble'],
    ],
    medium: [
      ['How far is the penalty spot from the goal line?', '12 yards', '10 yards', '15 yards', '18 yards'],
      ['How wide is a full-size goal?', '8 yards', '6 yards', '7 yards', '10 yards'],
      ['What does VAR stand for?', 'Video assistant referee', 'Virtual assistant referee', 'Video action replay', 'Visual area review'],
      ['What is the longest half-time interval the Laws allow?', '15 minutes', '10 minutes', '20 minutes', '25 minutes'],
      ['What is the fewest players a team can have for a match to go on?', '7', '6', '8', '9'],
    ],
    high: [
      ['How high is a full-size goal?', '2.44 m', '2.20 m', '2.54 m', '2.75 m'],
      ['Which Law of the Game covers offside?', 'Law 11', 'Law 7', 'Law 12', 'Law 14'],
      ["Who won the first Ballon d'Or, in 1956?", 'Stanley Matthews', 'Alfredo Di Stéfano', 'Ferenc Puskás', 'Raymond Kopa'],
      ['In which city was FIFA founded?', 'Paris', 'Zurich', 'London', 'Brussels'],
      ['At which World Cup were yellow and red cards introduced?', '1970', '1962', '1966', '1974'],
    ],
  },
  international: {
    easy: [
      ["Who won the men's World Cup in 2022?", 'Argentina', 'France', 'Croatia', 'Brazil'],
      ["Who won the men's World Cup in 2018?", 'France', 'Croatia', 'Belgium', 'Germany'],
      ['Which country hosted the 2014 World Cup?', 'Brazil', 'South Africa', 'Germany', 'Russia'],
      ['How often is the World Cup held?', 'Every 4 years', 'Every 2 years', 'Every 3 years', 'Every 5 years'],
      ['Which country hosted the 2022 World Cup?', 'Qatar', 'UAE', 'Saudi Arabia', 'Russia'],
    ],
    medium: [
      ["Which team did Maradona's 'Hand of God' goal knock out in 1986?", 'England', 'West Germany', 'Belgium', 'Italy'],
      ['Who scored the winner in the 2010 World Cup final?', 'Andrés Iniesta', 'David Villa', 'Xavi', 'Fernando Torres'],
      ['Who won Euro 2016?', 'Portugal', 'France', 'Germany', 'Wales'],
      ['Who won the Golden Boot at the 2022 World Cup?', 'Kylian Mbappé', 'Lionel Messi', 'Olivier Giroud', 'Julián Álvarez'],
      ['Which country hosted the first World Cup, in 1930?', 'Uruguay', 'Brazil', 'Italy', 'Argentina'],
    ],
    high: [
      ['How many goals did Just Fontaine score at the 1958 World Cup?', '13', '9', '11', '15'],
      ['Who won Euro 2004?', 'Greece', 'Portugal', 'Czech Republic', 'France'],
      ['Who won Euro 1992 after a late call-up?', 'Denmark', 'Sweden', 'Netherlands', 'Germany'],
      ['How many World Cup goals did Miroslav Klose score?', '16', '14', '15', '18'],
      ['In which city did Germany beat Brazil 7–1 in 2014?', 'Belo Horizonte', 'Rio de Janeiro', 'São Paulo', 'Brasília'],
    ],
  },
  laliga: {
    easy: [
      ['Which country is La Liga in?', 'Spain', 'Italy', 'Portugal', 'Argentina'],
      ["What is Real Madrid's stadium called?", 'Santiago Bernabéu', 'Camp Nou', 'Mestalla', 'San Mamés'],
      ["What is Barcelona's stadium called?", 'Camp Nou', 'Santiago Bernabéu', 'Metropolitano', 'Anoeta'],
      ['What is Real Madrid against Barcelona called?', 'El Clásico', 'El Derbi', 'Superclásico', 'La Final'],
      ['How many teams play in La Liga?', '20', '16', '18', '22'],
    ],
    medium: [
      ['How many league goals did Messi score in 2011–12?', '50', '43', '46', '53'],
      ['Who coached Atlético Madrid to the 2013–14 title?', 'Diego Simeone', 'Quique Sánchez Flores', 'Unai Emery', 'Rafael Benítez'],
      ['Which club is known for fielding only Basque players?', 'Athletic Club', 'Real Sociedad', 'Osasuna', 'Alavés'],
      ["What is the award for La Liga's top scorer called?", 'Pichichi', 'Zamora', 'Zarra', 'Capocannoniere'],
      ["Who are Sevilla's city rivals?", 'Real Betis', 'Málaga', 'Granada', 'Cádiz'],
    ],
    high: [
      ['Who won the first La Liga, in 1929?', 'Barcelona', 'Real Madrid', 'Athletic Club', 'Real Unión'],
      ['Which club won its only title in 1999–2000?', 'Deportivo La Coruña', 'Celta Vigo', 'Real Zaragoza', 'Mallorca'],
      ['Which club won back-to-back titles in 1981 and 1982?', 'Real Sociedad', 'Athletic Club', 'Atlético Madrid', 'Valencia'],
      ['Which trophy goes to the goalkeeper with the best goals-against average?', 'Zamora', 'Pichichi', 'Zarra', 'Yashin'],
      ['Which club, with Real Madrid and Barcelona, has never been relegated?', 'Athletic Club', 'Valencia', 'Atlético Madrid', 'Sevilla'],
    ],
  },
  ucl: {
    easy: [
      ['Which club has won the competition the most times?', 'Real Madrid', 'AC Milan', 'Liverpool', 'Bayern Munich'],
      ['Which body runs the Champions League?', 'UEFA', 'FIFA', 'CONMEBOL', 'The FA'],
      ['Who won the Champions League in 2023?', 'Manchester City', 'Inter Milan', 'Real Madrid', 'Chelsea'],
      ['Who won the Champions League in 2020?', 'Bayern Munich', 'Paris Saint-Germain', 'Liverpool', 'Barcelona'],
      ['Who won the Champions League in 2019?', 'Liverpool', 'Tottenham', 'Ajax', 'Barcelona'],
    ],
    medium: [
      ['Who did Liverpool beat in Istanbul in 2005?', 'AC Milan', 'Juventus', 'Inter Milan', 'Bayern Munich'],
      ['Who did Chelsea beat on penalties in the 2012 final?', 'Bayern Munich', 'Barcelona', 'Real Madrid', 'Manchester United'],
      ["Who scored Manchester United's winner in the 1999 final?", 'Ole Gunnar Solskjær', 'Teddy Sheringham', 'Andy Cole', 'Dwight Yorke'],
      ['Who scored an overhead kick in the 2018 final?', 'Gareth Bale', 'Cristiano Ronaldo', 'Karim Benzema', 'Sadio Mané'],
      ['Who managed Porto to the 2004 title?', 'José Mourinho', 'André Villas-Boas', 'Fernando Santos', 'Jesualdo Ferreira'],
    ],
    high: [
      ['Who did Real Madrid beat in the first European Cup final?', 'Reims', 'AC Milan', 'Fiorentina', 'Hibernian'],
      ['Which was the first British club to win the European Cup?', 'Celtic', 'Manchester United', 'Liverpool', 'Rangers'],
      ['Which English club won it in both 1979 and 1980?', 'Nottingham Forest', 'Liverpool', 'Aston Villa', 'Leeds United'],
      ['Who won the European Cup in 1991?', 'Red Star Belgrade', 'Marseille', 'Sampdoria', 'Steaua Bucharest'],
      ['How many goals did Cristiano Ronaldo score in the 2013–14 competition?', '17', '12', '14', '19'],
    ],
  },
  epl: {
    easy: [
      ["What is Liverpool's stadium called?", 'Anfield', 'Goodison Park', 'Old Trafford', 'Villa Park'],
      ['Which club plays at Old Trafford?', 'Manchester United', 'Manchester City', 'Leeds United', 'Everton'],
      ['Who were the surprise champions of 2015–16?', 'Leicester City', 'Tottenham', 'Southampton', 'West Ham'],
      ['How many clubs are relegated each season?', '3', '2', '4', '5'],
      ['Which club is nicknamed the Gunners?', 'Arsenal', 'Chelsea', 'West Ham', 'Fulham'],
    ],
    medium: [
      ['Which club went the whole 2003–04 season unbeaten?', 'Arsenal', 'Chelsea', 'Manchester United', 'Liverpool'],
      ['How many Premier League goals did Alan Shearer score?', '260', '208', '234', '283'],
      ["Who did Manchester City beat with Agüero's title-winning goal in 2012?", 'Queens Park Rangers', 'Sunderland', 'Bolton', 'Wigan'],
      ['Who won the first Premier League season?', 'Manchester United', 'Blackburn Rovers', 'Aston Villa', 'Leeds United'],
      ['Who managed Leicester City to the title?', 'Claudio Ranieri', 'Nigel Pearson', 'Brendan Rodgers', 'Craig Shakespeare'],
    ],
    high: [
      ['How many points did Manchester City finish with in 2017–18?', '100', '95', '98', '102'],
      ['Who won the league in 1994–95?', 'Blackburn Rovers', 'Manchester United', 'Newcastle United', 'Nottingham Forest'],
      ['How many points did Derby County finish with in 2007–08?', '11', '9', '15', '17'],
      ['Who scored the first Premier League goal?', 'Brian Deane', 'Teddy Sheringham', 'Alan Shearer', 'Mark Hughes'],
      ['How many clean sheets did Petr Čech keep in 2004–05?', '24', '18', '21', '27'],
    ],
  },
};
