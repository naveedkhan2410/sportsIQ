/** Shirts use team colours only. Official badges are trademarked. */
export type Shirt = { main: string; trim: string; text: string; code: string; stripes?: boolean };
export type Team = { id: string; name: string; shirt: Shirt };

const team = (id: string, name: string, code: string, main: string, trim: string, text: string, stripes?: boolean): Team =>
  ({ id, name, shirt: { main, trim, text, code, stripes } });

const WHITE = '#FFFFFF';
const INK = '#14262B';

export const CRICKET_NATIONS: Team[] = [
  team('team-afg', 'Afghanistan', 'AFG', '#1F5FBF', '#D8323A', WHITE),
  team('team-aus', 'Australia', 'AUS', '#FFCD1F', '#0B6B45', INK),
  team('team-ban', 'Bangladesh', 'BAN', '#0A7350', '#E0383E', WHITE),
  team('team-eng', 'England', 'ENG', '#1E3F8F', '#D8323A', WHITE),
  team('team-ind', 'India', 'IND', '#1D6FD1', '#FF9A3D', WHITE),
  team('team-ire', 'Ireland', 'IRE', '#1B8A4B', '#1E3F8F', WHITE),
  team('team-nzl', 'New Zealand', 'NZ', '#22282B', '#C9D2D6', WHITE),
  team('team-pak', 'Pakistan', 'PAK', '#0B6B3A', '#A6E05A', WHITE),
  team('team-rsa', 'South Africa', 'SA', '#0C7A4D', '#FFC72C', WHITE),
  team('team-sri', 'Sri Lanka', 'SL', '#1B3E9C', '#FFC72C', WHITE),
  team('team-win', 'West Indies', 'WI', '#7B1E3A', '#F2B632', WHITE),
  team('team-zim', 'Zimbabwe', 'ZIM', '#C92A32', '#FFC72C', WHITE),
];

export const IPL_TEAMS: Team[] = [
  team('ipl-csk', 'Chennai Super Kings', 'CSK', '#FFD02E', '#1D5FB8', INK),
  team('ipl-dc', 'Delhi Capitals', 'DC', '#1B4FA8', '#E0383E', WHITE),
  team('ipl-gt', 'Gujarat Titans', 'GT', '#1C2C4C', '#D9B25F', WHITE),
  team('ipl-kkr', 'Kolkata Knight Riders', 'KKR', '#4B2A82', '#E8B93A', WHITE),
  team('ipl-lsg', 'Lucknow Super Giants', 'LSG', '#1D4C9E', '#FF8A3D', WHITE),
  team('ipl-mi', 'Mumbai Indians', 'MI', '#0F5EB0', '#D9B25F', WHITE),
  team('ipl-pbks', 'Punjab Kings', 'PBKS', '#C9242F', '#C9D2D6', WHITE),
  team('ipl-rr', 'Rajasthan Royals', 'RR', '#C2307E', '#1E3F8F', WHITE),
  team('ipl-rcb', 'Royal Challengers Bengaluru', 'RCB', '#B91F2B', '#22282B', WHITE),
  team('ipl-srh', 'Sunrisers Hyderabad', 'SRH', '#F47B2A', '#22282B', INK),
];

export const EPL_CLUBS: Team[] = [
  team('epl-ars', 'Arsenal', 'ARS', '#CE2030', WHITE, WHITE),
  team('epl-che', 'Chelsea', 'CHE', '#1C46A3', WHITE, WHITE),
  team('epl-liv', 'Liverpool', 'LIV', '#B81D2C', '#B81D2C', WHITE),
  team('epl-mci', 'Manchester City', 'MCI', '#86C5EC', WHITE, INK),
  team('epl-mun', 'Manchester United', 'MUN', '#D3262F', '#22282B', WHITE),
];

export const LA_LIGA_CLUBS: Team[] = [
  team('liga-atm', 'Atlético Madrid', 'ATM', '#CF2A36', '#2A4A9B', INK, true),
  team('liga-bar', 'Barcelona', 'BAR', '#23418F', '#A3213F', WHITE),
  team('liga-rma', 'Real Madrid', 'RMA', WHITE, '#E3BE5B', INK),
];
