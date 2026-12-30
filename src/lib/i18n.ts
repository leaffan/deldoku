export type Language = 'de' | 'en';

export type Translations = {
	title: string;
	subtitle: string;
	pageTitle: string;
	loading: string;
	error: string;
	errorConsole: string;
	noChallenge: string;
	showStats: string;
	hideStats: string;
	correctAnswer: string;
	partialAnswer: string;
	answersGiven: string;
	submitSolution: string;
	restartGame: string;
	statistics: string;
	totalGames: string;
	winRate: string;
	gamesWon: string;
	currentStreak: string;
	longestStreak: string;
	pointsPercent: string;
	saveFailed: string;
	gameHistory: string;
	won: string;
	lost: string;
	score: string;
	selectPlayer: string;
	row: string;
	column: string;
	jerseyNumber: string;
	cancel: string;
	showDetails: string;
	howToPlay: string;
	close: string;
	rulesGoal: string;
	rulesGoalText: string;
	rulesHowTo: string;
	rulesHowTo1: string;
	rulesHowTo2: string;
	rulesHowTo3: string;
	rulesHowTo4: string;
	rulesScoring: string;
	rulesScoring1: string;
	rulesScoring2: string;
	rulesScoring3: string;
	rulesScoring4: string;
	points: string;
	noGamesYet: string;
	deleteData: string;
	yourId: string;
	deleteDataConfirm: string;
	deleteDataConfirmButton: string;
	deleteDataFailed: string;
	deleteDataDone: string;
	delStats: string;
	privacyPolicy: string;
	imprint: string;
	version: string;
	todaysTopic: string;
	shareResult: string;
	shareCopied: string;
	shareFailed: string;
	searchPlaceholder: string;
	selectButton: string;
	emptyCell: string;
	pointsShort: string;
	cellCorrect: string;
	cellIncorrect: string;
	cellOpen: string;
	answerCorrect: string;
	answerIncorrect: string;
	languageToggle: string;

	// Aggregated stats
	globalStatsTitle: string;
	globalStatsLoading: string;
	globalStatsError: string;
	globalStatsGamesToday: string;
	globalStatsAvgCorrect: string;
	globalStatsAvgScore: string;
};

export type CategoryKey =
	| '20_goal'
	| '50_point'
	| '20_g_season'
	| '30_g_season'
	| '40_g_season'
	| '5_g_season_po'
	| '5_a_season_po'
	| '10_pts_season_po'
	| '20_pts_season_po'
	| '30_a_season'
	| '40_a_season'
	| '50_a_season'
	| '20_pts_season'
	| '40_pts_season'
	| '50_pts_season'
	| '60_pts_season'
	| '70_pts_season'
	| '1_so_season'
	| '5_so_season'
	| '1_so_season_po'
	| '100_gp_career'
	| '500_gp_career'
	| '1000_gp_career'
	| '10_gp_career_po'
	| '25_gp_career_po'
	| '50_gp_career_po'
	| '100_gp_career_po'
	| '50_g_career'
	| '100_g_career'
	| '150_g_career'
	| '200_g_career'
	| '10_g_career_po'
	| '20_g_career_po'
	| '100_a_career'
	| '200_a_career'
	| '250_a_career'
	| '250_pts_career'
	| '400_pts_career'
	| '500_pts_career'
	| '10_pts_career_po'
	| '30_pts_career_po'
	| '50_pts_career_po'
	| '500_pim_career'
	| '100_pim_career_po'
	| '50_pim_career_po'
	| '10_so_career'
	| '20_so_career'
	| '25_so_career'
	| '30_so_career'
	| '1_teams'
	| '2_teams'
	| '1990s'
	| '2000s'
	| '2010s'
	| '2020s'
	| '3_teams'
	| '3_plus_teams'
	| '5_plus_teams'
	| '6_teams'
	| 'italy-champion'
	| 'del-champion'
	| 'del2-champion'
	| 'dnl-champion'
	| 'liiga-champion'
	| 'nl-champion'
	| 'czech-extraliga-champion'
	| 'spengler-cup-winner'
	| 'spengler-cup-all-star-team'
	| 'hobey-baker-memorial-award-finalist'
	| 'memorial-cup'
	| 'deutschland-cup'
	| '100_pim_season'
	| '50_pim_season_po'
	| '1994'
	| '2025'
	| 'wjc-20'
	| 'u20-wjc-gold-medal'
	| 'u20-wjc-medals'
	| 'world-championship-medal'
	| 'world-championship-gold-medal'
	| 'world-championship-silver-medal'
	| 'world-championship-bronze-medal'
	| 'shl-champion'
	| 'shl-sm-silver-medal'
	| 'drafted'
	| 'not_drafted'
	| 'dual_nationalities'
	| 'draft_2000s'
	| 'draft_2010s'
	| 'draft_round_1'
	| 'draft_round_2'
	| 'draft_position_top_100'
	| 'draft_position_after_top_200'
	| 'draft_team_canadian'
	| 'goalie'
	| 'defender'
	| 'forward'
	| 'le_2.0_gaa_season'
	| 'le_2.5_gaa_season'
	| 'le_3.0_gaa_season'
	| 'le_100_gp_career'
	| 'le_10_gp_career'
	| 'le_25_gp_career'
	| 'goalscorer_over_40'
	| 'relative_del'
	| 'relative_nhl'
	| '50_w_career'
	| '100_w_career'
	| '150_w_career'
	| '10_w_season'
	| '20_w_season'
	| '30_w_season'
	| '5_w_season_po'
	| '10_w_season_po'
	| 'le_2.0_gaa_season_po'
	| 'le_3.0_gaa_season_po'
	| 'last_name_initial_A'
	| 'last_name_initial_B'
	| 'last_name_initial_C'
	| 'last_name_initial_D'
	| 'last_name_initial_E'
	| 'last_name_initial_F'
	| 'last_name_initial_G'
	| 'last_name_initial_H'
	| 'last_name_initial_N'
	| 'last_name_initial_T'
	| 'last_name_initial_Z'
	| '2_plus_championships'
	| '3_plus_championships'
	| '5_plus_championships'
	| '0_championships'
	| '1_championships'
	| '2_championships'
	| 'staff-del'
	| 'first_name_starts_with_max'
	| 'nikolaus_variants'
	| 'del_leading_scorers'
	| '1_season'
	| '5_plus_seasons'
	| '10_plus_seasons'
	| '15_plus_seasons'
	| '20_plus_seasons'
	| '00s'
	| '90s'
	| 'repdigit_players';

export const categories: Record<Language, Record<CategoryKey, string>> = {
	de: {
		'20_goal': '20-Tore-Saison',
		'50_point': '50-Punkte-Saison',
		'20_g_season': '20-Tore-Saison',
		'30_g_season': '30-Tore-Saison',
		'40_g_season': '40-Tore-Saison',
		'5_g_season_po': '5-Tore-Saison (Playoffs)',
		'5_a_season_po': '5-Vorlagen-Saison (Playoffs)',
		'10_pts_season_po': '10-Punkte-Saison (Playoffs)',
		'20_pts_season_po': '20-Punkte-Saison (Playoffs)',
		'30_a_season': '30-Vorlagen-Saison',
		'40_a_season': '40-Vorlagen-Saison',
		'50_a_season': '50-Vorlagen-Saison',
		'20_pts_season': '20-Punkte-Saison',
		'40_pts_season': '40-Punkte-Saison',
		'50_pts_season': '50-Punkte-Saison',
		'60_pts_season': '60-Punkte-Saison',
		'70_pts_season': '70-Punkte-Saison',
		'100_pim_season': '100 Straf\u00ADminuten-Saison',
		'50_pim_season_po': '50 Straf\u00ADminuten in Playoffs / Saison',
		'1_so_season': '1+ Shutout-Saison',
		'1_so_season_po': '1+ Shutout-Saison (Playoffs)',
		'5_so_season': '5+ Shutout-Saison',
		'le_2.0_gaa_season': 'Saison mit ≤ 2,00 GTS',
		'le_2.5_gaa_season': 'Saison mit ≤ 2,50 GTS',
		'le_3.0_gaa_season': 'Saison mit ≤ 3,00 GTS',
		'100_gp_career': '100 Spiele / Karriere',
		'500_gp_career': '500 Spiele / Karriere',
		'1000_gp_career': '1000 Spiele / Karriere',
		'10_gp_career_po': '10 Playoff-Spiele / Karriere',
		'25_gp_career_po': '25 Playoff-Spiele / Karriere',
		'50_gp_career_po': '50 Playoff-Spiele / Karriere',
		'100_gp_career_po': '100 Playoff-Spiele / Karriere',
		'50_g_career': '50 Tore / Karriere',
		'100_g_career': '100 Tore / Karriere',
		'150_g_career': '150 Tore / Karriere',
		'200_g_career': '200 Tore / Karriere',
		'10_g_career_po': '10 Playoff-Tore / Karriere',
		'20_g_career_po': '20 Playoff-Tore / Karriere',
		'100_a_career': '100 Vorlagen / Karriere',
		'200_a_career': '200 Vorlagen / Karriere',
		'250_a_career': '250 Vorlagen / Karriere',
		'250_pts_career': '250 Punkte / Karriere',
		'400_pts_career': '400 Punkte / Karriere',
		'500_pts_career': '500 Punkte / Karriere',
		'10_pts_career_po': '10 Playoff-Punkte / Karriere',
		'30_pts_career_po': '30 Playoff-Punkte / Karriere',
		'50_pts_career_po': '50 Playoff-Punkte / Karriere',
		'500_pim_career': '500 Straf\u00ADminuten / Karriere',
		'100_pim_career_po': '100 Straf\u00ADminuten in Playoffs / Karriere',
		'50_pim_career_po': '50 Straf\u00ADminuten in Playoffs / Karriere',
		'10_so_career': '10+ Shutouts / Karriere',
		'20_so_career': '20+ Shutouts / Karriere',
		'25_so_career': '25+ Shutouts / Karriere',
		'30_so_career': '30+ Shutouts / Karriere',
		le_100_gp_career: '≤ 100 Spiele / Karriere',
		le_10_gp_career: '≤ 10 Spiele / Karriere',
		le_25_gp_career: '≤ 25 Spiele / Karriere',
		'1_teams': 'Nur ein Team',
		'2_teams': 'Exakt 2 Teams',
		'1990s': 'Aktiv in den 1990ern',
		'2000s': 'Aktiv in den 2000ern',
		'2010s': 'Aktiv in den 2010ern',
		'2020s': 'Aktiv in den 2020ern',
		'3_plus_teams': '3+ Teams',
		'3_teams': 'Exakt 3 Teams',
		'5_plus_teams': '5+ Teams',
		'6_teams': 'Exakt 6 Teams',
		'del-champion': 'DEL-Meister',
		'del2-champion': 'DEL2-Meister',
		'dnl-champion': 'DNL-Meister',
		'liiga-champion': 'Liiga-Meister',
		'italy-champion': 'Italie\u00ADnischer Meister',
		'nl-champion': 'NL-Meister (Schweiz)',
		'czech-extraliga-champion': 'Tsche\u00ADchischer Meister',
		'spengler-cup-winner': 'Spengler-Cup-Sieger',
		'spengler-cup-all-star-team': 'Spengler-Cup-All-Star-Team',
		'hobey-baker-memorial-award-finalist': 'Finalist Hobey-Baker-Award',
		'memorial-cup': 'Teil\u00ADnehmer Memorial Cup',
		'deutschland-cup': 'Teil\u00ADnehmer Deutsch\u00ADland-Cup',
		'1994': '1994/95 aktive Spieler',
		'2025': '2025/26 aktive Spieler',
		'wjc-20': 'U20-WM-Teil\u00ADnehmer',
		'u20-wjc-gold-medal': 'U20-WM-Titel',
		'u20-wjc-medals': 'U20-WM-Medaille',
		'world-championship-medal': 'WM-Medaille',
		'world-championship-gold-medal': 'WM-Gold\u00ADmedaille',
		'world-championship-silver-medal': 'WM-Silber\u00ADmedaille',
		'world-championship-bronze-medal': 'WM-Bronze\u00ADmedaille',
		'shl-champion': 'SHL-Meister',
		'shl-sm-silver-medal': 'SHL-Vize\u00ADmeister',
		drafted: 'Aus\u00ADgewählt im NHL-Draft',
		not_drafted: 'Nicht aus\u00ADgewählt im NHL-Draft',
		dual_nationalities: 'Doppel\u00ADflaggen-Spieler',
		draft_2000s: 'Aus\u00ADgewählt im NHL-Draft der 2000er',
		draft_2010s: 'Aus\u00ADgewählt im NHL-Draft der 2010er',
		draft_round_1: 'In Runde 1 gedraftet',
		draft_round_2: 'In Runde 2 gedraftet',
		draft_position_top_100: 'In den Top 100 gedraftet',
		draft_position_after_top_200: 'Nach den Top 200 gedraftet',
		draft_team_canadian: 'Gedraftet von kana\u00ADdischen NHL-Team',
		goalie: 'Torwart',
		defender: 'Ver\u00ADteidiger',
		forward: 'Stürmer',
		goalscorer_over_40: 'Tor\u00ADschütze über 40 Jahre',
		relative_del: 'Ver\u00ADwandter mit DEL-Spiel(en)',
		relative_nhl: 'Ver\u00ADwandter mit NHL-Spiel(en)',
		'50_w_career': '50+ Siege / Karriere',
		'100_w_career': '100+ Siege / Karriere',
		'150_w_career': '150+ Siege / Karriere',
		'10_w_season': '10+ Siege / Saison',
		'20_w_season': '20+ Siege / Saison',
		'30_w_season': '30+ Siege / Saison',
		'5_w_season_po': '5+ Siege in Playoffs / Saison',
		'10_w_season_po': '10+ Siege in Playoffs / Saison',
		'le_2.0_gaa_season_po': 'Saison mit ≤ 2,0 GTS in Playoffs',
		'le_3.0_gaa_season_po': 'Saison mit ≤ 3,0 GTS in Playoffs',
		last_name_initial_A: 'Nachname beginnt mit A',
		last_name_initial_B: 'Nachname beginnt mit B',
		last_name_initial_C: 'Nachname beginnt mit C',
		last_name_initial_D: 'Nachname beginnt mit D',
		last_name_initial_E: 'Nachname beginnt mit E',
		last_name_initial_F: 'Nachname beginnt mit F',
		last_name_initial_G: 'Nachname beginnt mit G',
		last_name_initial_H: 'Nachname beginnt mit H',
		last_name_initial_N: 'Nachname beginnt mit N',
		last_name_initial_T: 'Nachname beginnt mit T',
		last_name_initial_Z: 'Nachname beginnt mit Z',
		'2_plus_championships': '2+ Meister\u00ADschaften',
		'3_plus_championships': '3+ Meister\u00ADschaften',
		'5_plus_championships': '5+ Meister\u00ADschaften',
		'0_championships': 'Keine Meister\u00ADschaft',
		'1_championships': 'DEL-Meister\u00ADschaft',
		'2_championships': '2 Meister\u00ADschaften',
		'staff-del': 'Für ein DEL-Team ge\u00ADarbeitet',
		first_name_starts_with_max: 'Vorname beginnt mit Max',
		nikolaus_variants: 'Varianten von Nikolaus',
		del_leading_scorers: 'Einstmaliger DEL-Rekord-Scorer',
		'1_season': 'Eine DEL-Saison',
		'5_plus_seasons': '5+ DEL-Saisons',
		'20_plus_seasons': '20+ DEL-Saisons',
		'10_plus_seasons': '10+ DEL-Saisons',
		'15_plus_seasons': '15+ DEL-Saisons',
		'00s': 'Einstellige Rückennummer',
		'90s': 'Rückennummer in den 90ern',
		repdigit_players: 'Schnapszahl-Rückennummer'
	},
	en: {
		'20_goal': '20 Goals / Season',
		'50_point': '50 Points / Season',
		'20_g_season': '20 Goals / Season',
		'30_g_season': '30 Goals / Season',
		'40_g_season': '40 Goals / Season',
		'5_g_season_po': '5 Goals / Season (Playoffs)',
		'5_a_season_po': '5 Assists / Season (Playoffs)',
		'10_pts_season_po': '10 Points / Season (Playoffs)',
		'20_pts_season_po': '20 Points / Season (Playoffs)',
		'30_a_season': '30 Assists / Season',
		'40_a_season': '40 Assists / Season',
		'50_a_season': '50 Assists / Season',
		'20_pts_season': '20 Points / Season',
		'40_pts_season': '40 Points / Season',
		'50_pts_season': '50 Points / Season',
		'60_pts_season': '60 Points / Season',
		'70_pts_season': '70 Points / Season',
		'100_pim_season': '100 PIMs / Season',
		'50_pim_season_po': '50 PIMs in Playoffs / Season',
		'1_so_season': '1+ Shutout Season',
		'1_so_season_po': '1+ Shutout Season (Playoffs)',
		'le_2.0_gaa_season': '≤ 2.00 GAA / Season',
		'le_2.5_gaa_season': '≤ 2.50 GAA / Season',
		'le_3.0_gaa_season': '≤ 3.00 GAA / Season',
		'100_gp_career': '100 Games / Career',
		'500_gp_career': '500 Games / Career',
		'1000_gp_career': '1000 Games / Career',
		'10_gp_career_po': '10 Playoff Games / Career',
		'25_gp_career_po': '25 Playoff Games / Career',
		'50_gp_career_po': '50 Playoff Games / Career',
		'100_gp_career_po': '100 Playoff Games / Career',
		'50_g_career': '50 Goals / Career',
		'100_g_career': '100 Goals / Career',
		'150_g_career': '150 Goals / Career',
		'200_g_career': '200 Goals / Career',
		'10_g_career_po': '10 Playoff Goals / Career',
		'20_g_career_po': '20 Playoff Goals / Career',
		'100_a_career': '100 Assists / Career',
		'200_a_career': '200 Assists / Career',
		'250_a_career': '250 Assists / Career',
		'250_pts_career': '250 Points / Career',
		'400_pts_career': '400 Points / Career',
		'500_pts_career': '500 Points / Career',
		'10_pts_career_po': '10 Playoff Points / Career',
		'30_pts_career_po': '30 Playoff Points / Career',
		'50_pts_career_po': '50 Playoff Points / Career',
		'500_pim_career': '500 PIMs / Career',
		'100_pim_career_po': '100 PIMs in Playoffs / Career',
		'50_pim_career_po': '50 PIMs in Playoffs / Career',
		'10_so_career': '10+ Shutouts / Career',
		'20_so_career': '20+ Shutouts / Career',
		'25_so_career': '25+ Shutouts / Career',
		'30_so_career': '30+ Shutouts / Career',
		'5_so_season': '5+ Shutout Season',
		le_100_gp_career: '≤ 100 Games / Career',
		le_10_gp_career: '≤ 10 Games / Career',
		le_25_gp_career: '≤ 25 Games / Career',
		'1_teams': 'Single Team',
		'2_teams': 'Exactly 2 Teams',
		'1990s': 'Active in the 1990s',
		'2000s': 'Active in the 2000s',
		'2010s': 'Active in the 2010s',
		'2020s': 'Active in the 2020s',
		'3_plus_teams': '3+ Teams',
		'3_teams': 'Exactly 3 Teams',
		'5_plus_teams': '5+ Teams',
		'6_teams': 'Exactly 6 Teams',
		'del-champion': 'DEL Champion',
		'del2-champion': 'DEL2 Champion',
		'dnl-champion': 'DNL Champion',
		'italy-champion': 'Italian Champion',
		'nl-champion': 'NL-Champion (Switzer\u00ADland)',
		'czech-extraliga-champion': 'Czech Extraliga Champion',
		'liiga-champion': 'Liiga Champion',
		'spengler-cup-winner': 'Spengler Cup Champion',
		'spengler-cup-all-star-team': 'Spengler Cup All-Star Team',
		'hobey-baker-memorial-award-finalist': 'Hobey Baker Award Finalist',
		'memorial-cup': 'Memorial Cup Par\u00ADtici\u00ADpant',
		'deutschland-cup': 'Deutsch\u00ADland Cup Par\u00ADtici\u00ADpant',
		'world-championship-medal': 'World Cham\u00ADpion\u00ADship Medal',
		'world-championship-gold-medal': 'World Cham\u00ADpion\u00ADship Gold Medal',
		'world-championship-silver-medal': 'World Cham\u00ADpion\u00ADship Silver Medal',
		'world-championship-bronze-medal': 'World Cham\u00ADpion\u00ADship Bronze Medal',
		'shl-champion': 'SHL Champion',
		'shl-sm-silver-medal': 'SHL Silver Medal',
		'1994': '1994/95 Active Players',
		'2025': '2025/26 Active Players',
		'wjc-20': 'U20s Par\u00ADtici\u00ADpant',
		'u20-wjc-gold-medal': 'U20s Gold Medal',
		'u20-wjc-medals': 'U20s Medal',
		drafted: 'Selected in NHL Draft',
		not_drafted: 'Not selected in NHL Draft',
		draft_round_1: 'Drafted in Round 1',
		draft_round_2: 'Drafted in Round 2',
		draft_position_top_100: 'Drafted in Top 100',
		draft_position_after_top_200: 'Drafted after Top 200',
		draft_team_canadian: 'Drafted by a Canadian NHL-Team',
		dual_nationalities: 'Dual Nation\u00ADal\u00ADities',
		draft_2000s: 'Selected in NHL Draft of 2000s',
		draft_2010s: 'Selected in NHL Draft of 2010s',
		goalie: 'Goalie',
		defender: 'Defender',
		forward: 'Forward',
		goalscorer_over_40: 'Goal\u00ADscorer over 40 years',
		relative_del: 'Relative with DEL game(s) played',
		relative_nhl: 'Relative with NHL game(s) played',
		'50_w_career': '50 Wins / Career',
		'100_w_career': '100+ Wins / Career',
		'150_w_career': '150+ Wins / Career',
		'10_w_season': '10+ Wins / Season',
		'20_w_season': '20+ Wins / Season',
		'30_w_season': '30+ Wins / Season',
		'5_w_season_po': '5+ Wins in Playoffs / Season',
		'10_w_season_po': '10+ Wins in Playoffs / Season',
		'le_2.0_gaa_season_po': '≤ 2.0 GAA / Season in Playoffs',
		'le_3.0_gaa_season_po': '≤ 3.0 GAA / Season in Playoffs',
		last_name_initial_A: 'Last name starts with A',
		last_name_initial_B: 'Last name starts with B',
		last_name_initial_C: 'Last name starts with C',
		last_name_initial_D: 'Last name starts with D',
		last_name_initial_E: 'Last name starts with E',
		last_name_initial_F: 'Last name starts with F',
		last_name_initial_G: 'Last name starts with G',
		last_name_initial_H: 'Last name starts with H',
		last_name_initial_N: 'Last name starts with N',
		last_name_initial_T: 'Last name starts with T',
		last_name_initial_Z: 'Last name starts with Z',
		'2_plus_championships': '2+ Cham\u00ADpion\u00ADships',
		'3_plus_championships': '3+ Cham\u00ADpion\u00ADships',
		'5_plus_championships': '5+ Cham\u00ADpion\u00ADships',
		'0_championships': 'No Cham\u00ADpion\u00ADships',
		'1_championships': '1 Cham\u00ADpion\u00ADship',
		'2_championships': '2 Cham\u00ADpion\u00ADships',
		'staff-del': 'Worked as DEL Staff',
		first_name_starts_with_max: 'First name starts with Max',
		nikolaus_variants: 'Variants of Nikolaus',
		del_leading_scorers: 'One-time DEL Leading Scorer',
		'1_season': 'One DEL Season',
		'5_plus_seasons': '5+ DEL Seasons',
		'20_plus_seasons': '20+ DEL Seasons',
		'10_plus_seasons': '10+ DEL Seasons',
		'15_plus_seasons': '15+ DEL Seasons',
		'00s': 'Single-digit jersey number',
		'90s': 'Jersey number in the 90s',
		repdigit_players: 'Repeating digits in jersey number'
	}
};

export const translations: Record<Language, Translations> = {
	de: {
		title: 'DELDoku',
		subtitle:
			'Neun Felder, neun DEL-Spieler: Finde jeden Tag Spieler, die zu zwei Kategorien passen – Team, Meilenstein oder Jahrzehnt. Seltene Antworten bringen mehr Punkte.',
		pageTitle: 'DELDoku – das tägliche DEL-Quiz',
		loading: 'Laden...',
		error: 'Fehler beim Laden: ',
		errorConsole: 'Bitte öffne die Browser-Konsole (F12) für mehr Details.',
		noChallenge: 'Heute ist keine Challenge verfügbar. Schau später noch einmal vorbei.',
		showStats: 'Statistiken anzeigen',
		hideStats: 'Statistiken ausblenden',
		correctAnswer: '🎉 Glückwunsch! Rätsel gelöst!',
		partialAnswer: 'Zellen korrekt. Versuchen Sie es erneut!',
		answersGiven: 'Antworten',
		submitSolution: 'Lösung einreichen',
		restartGame: 'Spiel neu starten',
		statistics: 'Statistiken',
		totalGames: 'Spiele gesamt',
		winRate: 'Gewinnquote',
		gamesWon: 'Spiele gewonnen',
		currentStreak: 'Aktuelle Serie (Tage)',
		longestStreak: 'Längste Serie (Tage)',
		pointsPercent: 'Punktequote (bestes Spiel pro Tag)',
		saveFailed: 'Ergebnis konnte nicht gespeichert werden',
		gameHistory: 'Spielhistorie',
		won: '✓ Gewonnen',
		lost: '✗ Verloren',
		todaysTopic: 'Heutiges Thema',
		shareResult: 'Ergebnis teilen',
		shareCopied: 'In die Zwischenablage kopiert ✓',
		shareFailed: 'Kopieren fehlgeschlagen',
		searchPlaceholder: 'Spieler suchen …',
		selectButton: 'Auswählen',
		emptyCell: '(leer)',
		pointsShort: 'Pkt.',
		cellCorrect: 'richtig',
		cellIncorrect: 'falsch',
		cellOpen: 'offen',
		answerCorrect: 'Richtig!',
		answerIncorrect: 'Falsch, versuch es noch einmal.',
		languageToggle: 'Sprache: Deutsch. Auf Englisch umschalten',
		score: 'Punkte',
		selectPlayer: 'Spieler auswählen',
		row: 'Zeile',
		column: 'Spalte',
		jerseyNumber: 'Rückennummer',
		cancel: 'Abbrechen',
		showDetails: 'Details anzeigen',
		howToPlay: 'Spielregeln',
		close: 'Schließen',
		rulesGoal: 'Spielziel',
		rulesGoalText:
			'Fülle das 3x3-Raster mit DEL-Spielern, die sowohl die Zeilen- als auch die Spaltenbedingung erfüllen. Jeder Spieler darf nur einmal verwendet werden.',
		rulesHowTo: 'Spielablauf',
		rulesHowTo1: 'Klicke auf eine Zelle, um einen Spieler durch Eingabe des Namens auszuwählen',
		rulesHowTo2: 'Der Spieler muss beide Bedingungen (Zeile und Spalte) erfüllen',
		rulesHowTo3: 'Richtige Antworten füllen die Zelle grün, falsche rot',
		rulesHowTo4: 'Das Spiel endet nach 9 Antworten oder durch Klick auf "Lösung einreichen"',
		rulesScoring: 'Punktewertung',
		rulesScoring1: 'Jede richtige Antwort bringt 10-100 Punkte basierend auf der Seltenheit',
		rulesScoring2: 'Seltenere Spieler (weniger oft verwendet) bringen mehr Punkte',
		rulesScoring3: 'Bei vollständig gelöstem Rätsel gibt es 100 Bonuspunkte',
		rulesScoring4: 'Maximale Punktzahl: 1000 Punkte',
		points: 'Pkt',
		noGamesYet: 'Noch keine Spiele gespielt. Starten Sie ein Spiel um Statistiken zu sammeln!',
		deleteData: 'Meine Daten löschen',
		yourId: 'Deine Kennung (für Anfragen zu deinen Daten):',
		deleteDataConfirm:
			'Alle Spiele, Statistiken und Serien dieses Geräts werden unwiderruflich vom Server gelöscht.',
		deleteDataConfirmButton: 'Endgültig löschen',
		deleteDataFailed: 'Löschen fehlgeschlagen: ',
		deleteDataDone: 'Deine Daten wurden gelöscht.',
		delStats: 'DEL-Statistiken',
		privacyPolicy: 'Datenschutz',
		imprint: 'Impressum',
		version: 'Version',
		globalStatsTitle: '🌍 Gesamtstatistiken (heute)',
		globalStatsLoading: 'Lade Gesamtstatistiken...',
		globalStatsError: 'Fehler: ',
		globalStatsGamesToday: 'Spiele heute',
		globalStatsAvgCorrect: 'Ø richtige Antworten',
		globalStatsAvgScore: 'Ø Punkte'
	},
	en: {
		title: 'DELDoku',
		subtitle:
			'Nine cells, nine DEL players: every day, find players who match two categories – a team, a career milestone or a decade. Rare answers score more points.',
		pageTitle: 'DELDoku – the daily DEL hockey quiz',
		loading: 'Loading...',
		error: 'Error loading: ',
		errorConsole: 'Please open the browser console (F12) for more details.',
		noChallenge: 'No challenge is available today. Please check back later.',
		showStats: 'Show Statistics',
		hideStats: 'Hide Statistics',
		correctAnswer: '🎉 Congratulations! Puzzle solved!',
		partialAnswer: 'cells correct. Try again!',
		answersGiven: 'Answers',
		submitSolution: 'Submit Solution',
		restartGame: 'Restart Game',
		statistics: 'Statistics',
		totalGames: 'Total Games',
		winRate: 'Win Rate',
		gamesWon: 'Games Won',
		currentStreak: 'Current streak (days)',
		longestStreak: 'Longest streak (days)',
		pointsPercent: 'Points ratio (best game per day)',
		saveFailed: 'Result could not be saved',
		gameHistory: 'Game History',
		won: '✓ Won',
		lost: '✗ Lost',
		todaysTopic: "Today's Topic",
		shareResult: 'Share Result',
		shareCopied: 'Copied to clipboard ✓',
		shareFailed: 'Copying failed',
		searchPlaceholder: 'Search player …',
		selectButton: 'Select',
		emptyCell: '(empty)',
		pointsShort: 'pts',
		cellCorrect: 'correct',
		cellIncorrect: 'incorrect',
		cellOpen: 'open',
		answerCorrect: 'Correct!',
		answerIncorrect: 'Incorrect, try again.',
		languageToggle: 'Language: English. Switch to German',
		score: 'Score',
		selectPlayer: 'Select Player',
		row: 'Row',
		column: 'Column',
		jerseyNumber: 'Jersey number',
		cancel: 'Cancel',
		showDetails: 'Show Details',
		howToPlay: 'How to Play',
		close: 'Close',
		rulesGoal: 'Game Objective',
		rulesGoalText:
			'Fill the 3x3 grid with DEL players who meet both the row and column conditions. Each player can only be used once.',
		rulesHowTo: 'How to Play',
		rulesHowTo1: 'Click on a cell to select a player',
		rulesHowTo2: 'The player must meet both conditions (row and column)',
		rulesHowTo3: 'Correct answers fill the cell green, incorrect ones red',
		rulesHowTo4: 'The game ends after 9 answers or by clicking "Submit Solution"',
		rulesScoring: 'Scoring',
		rulesScoring1: 'Each correct answer earns 10-100 points based on rarity',
		rulesScoring2: 'Rarer players (used less often) earn more points',
		rulesScoring3: 'Completely solved puzzles earn 100 bonus points',
		rulesScoring4: 'Maximum score: 1000 points',
		points: 'Pts',
		noGamesYet: 'No games played yet. Start a game to collect statistics!',
		deleteData: 'Delete my data',
		yourId: 'Your identifier (for requests about your data):',
		deleteDataConfirm:
			'All games, statistics and streaks of this device will be permanently deleted from the server.',
		deleteDataConfirmButton: 'Delete permanently',
		deleteDataFailed: 'Deletion failed: ',
		deleteDataDone: 'Your data has been deleted.',
		delStats: 'DEL Statistics',
		privacyPolicy: 'Privacy',
		imprint: 'Imprint',
		version: 'Version',
		globalStatsTitle: '🌍 Global Statistics (today)',
		globalStatsLoading: 'Loading global statistics...',
		globalStatsError: 'Error: ',
		globalStatsGamesToday: 'Games today',
		globalStatsAvgCorrect: 'Avg. correct answers',
		globalStatsAvgScore: 'Avg. score'
	}
};

export function t(key: keyof typeof translations.de, lang: Language | undefined): string {
	const language: Language = lang === 'en' ? 'en' : 'de';
	return translations[language][key] || translations.de[key];
}

export function c(key: keyof typeof categories.de, lang: Language | undefined): string {
	const language: Language = lang === 'en' ? 'en' : 'de';
	return categories[language][key] || categories.de[key];
}
