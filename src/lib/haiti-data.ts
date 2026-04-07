// Comprehensive data about Haiti's history, culture, and global connections
// Used for timeline, quiz, thematic paths, and country selection

export interface Source {
  title: string;
  url: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  category: 'origin' | 'colonial' | 'revolution' | 'independence' | 'modern' | 'culture';
  icon: string;
  sources: Source[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  theme: string;
  sources: Source[];
}

export interface ThematicPath {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  modules: string[];
  sources: Source[];
}

export interface CountryConnection {
  code: string;
  name: string;
  nameFr: string;
  connection: string;
  icon: string;
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 't1',
    year: '~4000 av. J.-C.',
    title: 'Les premiers habitants',
    description: 'Les Taïnos, peuple amérindien, arrivent sur l\'île d\'Hispaniola et établissent une civilisation prospère. Ils appellent l\'île "Ayiti" (terre de montagnes).',
    category: 'origin',
    icon: '🏔️',
    sources: [
      { title: 'Wikipedia – Taïnos', url: 'https://fr.wikipedia.org/wiki/Ta%C3%ADnos' },
      { title: 'Arte Documentaire – Les Taïnos', url: 'https://www.youtube.com/watch?v=YpN8mPmMGBg' },
      { title: 'UNESCO – Parc national historique – Citadelle, Sans-Souci, Ramiers', url: 'https://whc.unesco.org/en/list/120' }
    ]
  },
  {
    id: 't2',
    year: '1492',
    title: 'Arrivée de Christophe Colomb',
    description: 'Christophe Colomb débarque sur l\'île et la nomme "La Española". Commence la colonisation européenne et le déclin tragique de la population taïno.',
    category: 'colonial',
    icon: '⚓',
    sources: [
      { title: 'Wikipedia – Hispaniola', url: 'https://fr.wikipedia.org/wiki/Hispaniola' },
      { title: 'Wikipedia – Christophe Colomb', url: 'https://fr.wikipedia.org/wiki/Christophe_Colomb' },
      { title: 'Britannica – Hispaniola', url: 'https://www.britannica.com/place/Hispaniola' }
    ]
  },
  {
    id: 't3',
    year: '1697',
    title: 'Traités de Ryswick',
    description: 'L\'Espagne cède la partie occidentale de l\'île à la France. Saint-Domingue devient la colonie française la plus riche au monde grâce à la production de sucre, de café et d\'indigo.',
    category: 'colonial',
    icon: '🏰',
    sources: [
      { title: 'Wikipedia – Traité de Ryswick', url: 'https://fr.wikipedia.org/wiki/Trait%C3%A9_de_Ryswick' },
      { title: 'Wikipedia – Saint-Domingue (colonie française)', url: 'https://fr.wikipedia.org/wiki/Saint-Domingue_(colonie_fran%C3%A7aise)' },
      { title: 'Britannica – Treaty of Ryswick', url: 'https://www.britannica.com/event/Treaty-of-Ryswick' }
    ]
  },
  {
    id: 't4',
    year: '1758',
    title: 'Mackandal et les premières révoltes',
    description: 'François Mackandal, leader marron, organise une révolte d\'esclaves. Bien qu\'il soit capturé et exécuté, il devient un symbole de résistance et inspire les luttes futures.',
    category: 'revolution',
    icon: '⚔️',
    sources: [
      { title: 'Wikipedia – François Mackandal', url: 'https://fr.wikipedia.org/wiki/Fran%C3%A7ois_Mackandal' },
      { title: 'Britannica – Mackandal', url: 'https://www.britannica.com/biography/Francois-Mackandal' },
      { title: 'Cairn.info – Marronnage et révoltes à Saint-Domingue', url: 'https://www.cairn.info/revue-outre-mers-2011-1-page-29.htm' }
    ]
  },
  {
    id: 't5',
    year: '1791',
    title: 'Début de la Révolution haïtienne',
    description: 'La cérémonie du Bois Caïman, menée par Boukman, marque le début de la plus grande révolte d\'esclaves de l\'histoire. Des milliers d\'esclaves se soulèvent contre leurs maîtres.',
    category: 'revolution',
    icon: '🔥',
    sources: [
      { title: 'Wikipedia – Cérémonie du Bois Caïman', url: 'https://fr.wikipedia.org/wiki/C%C3%A9r%C3%A9monie_du_Bois_Ca%C3%AFman' },
      { title: 'Al Jazeera – Haiti: The Revolution We Are Not Taught', url: 'https://www.youtube.com/watch?v=CmFg4mzGJRM' },
      { title: 'Britannica – Haitian Revolution', url: 'https://www.britannica.com/event/Haitian-Revolution' }
    ]
  },
  {
    id: 't6',
    year: '1794',
    title: 'Toussaint Louverture, le stratège',
    description: 'Toussaint Louverture, ancien esclave devenu général brillant, prend le contrôle de Saint-Domingue. Il abolit l\'esclavage et établit une constitution autonome.',
    category: 'revolution',
    icon: '👑',
    sources: [
      { title: 'Wikipedia – Toussaint Louverture', url: 'https://fr.wikipedia.org/wiki/Toussaint_Louverture' },
      { title: 'Britannica – Toussaint Louverture', url: 'https://www.britannica.com/biography/Toussaint-Louverture' },
      { title: 'JSTOR – Toussaint Louverture and the American Civil War', url: 'https://www.jstor.org/stable/10.1017/9781108635361' }
    ]
  },
  {
    id: 't7',
    year: '1802',
    title: 'Expédition de Leclerc',
    description: 'Napoléon Bonaparte envoie son beau-frère Leclerc pour reprendre Saint-Domingue. Toussaint est trahi, capturé et meurt en prison au Fort-de-Joux en France.',
    category: 'revolution',
    icon: '🗡️',
    sources: [
      { title: 'Wikipedia – Expédition de Saint-Domingue', url: 'https://fr.wikipedia.org/wiki/Exp%C3%A9dition_de_Saint-Domingue' },
      { title: 'Wikipedia – Charles Victor Emmanuel Leclerc', url: 'https://fr.wikipedia.org/wiki/Charles_Victor_Emanuel_Leclerc' },
      { title: 'Britannica – Haitian Revolution – War of Independence', url: 'https://www.britannica.com/event/Haitian-Revolution/War-of-independence' }
    ]
  },
  {
    id: 't8',
    year: '1803',
    title: 'Victoire de Vertières',
    description: 'Jean-Jacques Dessalines remporte la bataille décisive de Vertières contre les troupes françaises. Cette victoire scelle l\'indépendance d\'Haïti.',
    category: 'independence',
    icon: '🏆',
    sources: [
      { title: 'Wikipedia – Bataille de Vertières', url: 'https://fr.wikipedia.org/wiki/Bataille_de_Verti%C3%A8res' },
      { title: 'Haïti Libre – Bataille de Vertières', url: 'https://www.haitilibre.com/articles-18098.html' },
      { title: 'Britannica – Battle of Vertières', url: 'https://www.britannica.com/event/Battle-of-Vertieres' }
    ]
  },
  {
    id: 't9',
    year: '1804',
    title: 'Première République noire',
    description: 'Le 1er janvier 1804, Jean-Jacques Dessalines proclame l\'indépendance. Haïti devient la première nation indépendante dirigée par des personnes d\'origine africaine.',
    category: 'independence',
    icon: '🇭🇹',
    sources: [
      { title: 'Wikipedia – Histoire d\'Haïti : L\'indépendance (1804)', url: 'https://fr.wikipedia.org/wiki/Histoire_d%27Ha%C3%AFti#L%E2%80%99ind%C3%A9pendance_(1804)' },
      { title: 'Britannica – Haiti: History', url: 'https://www.britannica.com/place/Haiti/History' },
      { title: 'JSTOR – The Haitian Revolution and the Notion of Human Rights', url: 'https://www.jstor.org/stable/10.7560/9780226923811' }
    ]
  },
  {
    id: 't10',
    year: '1825',
    title: 'Indemnité de l\'indépendance',
    description: 'La France impose à Haïti une dette colossale de 150 millions de francs en échange de la reconnaissance diplomatique. Cette dette affectera l\'économie haïtienne pendant plus d\'un siècle.',
    category: 'independence',
    icon: '💰',
    sources: [
      { title: 'The Guardian – France debt Haiti slavery reparations', url: 'https://www.theguardian.com/world/2022/may/12/france-debt-haiti-slavery-reparations' },
      { title: 'Wikipedia – Dette de l\'indépendance d\'Haïti', url: 'https://fr.wikipedia.org/wiki/Dette_de_l%27ind%C3%A9pendance_d%27Ha%C3%AFti' },
      { title: 'The New York Times – The Ransom (Podcast)', url: 'https://www.nytimes.com/2022/05/30/podcasts/the-daily/haiti-france-reparations.html' }
    ]
  },
  {
    id: 't11',
    year: '1915-1934',
    title: 'Occupation américaine',
    description: 'Les États-Unis occupent Haïti pendant 19 ans, contrôlant les finances et le gouvernement. Cette période laisse des traces profondes dans la politique et l\'économie haïtiennes.',
    category: 'modern',
    icon: '🏛️',
    sources: [
      { title: 'Wikipedia – Occupation américaine d\'Haïti', url: 'https://fr.wikipedia.org/wiki/Occupation_am%C3%A9ricaine_d%27Ha%C3%AFti' },
      { title: 'U.S. Department of State – Office of the Historian – Haiti', url: 'https://history.state.gov/countries/haiti' },
      { title: 'Britannica – Haiti: U.S. occupation', url: 'https://www.britannica.com/place/Haiti/The-U-S-occupation' }
    ]
  },
  {
    id: 't12',
    year: '1957-1986',
    title: 'La dictature Duvalier',
    description: 'François "Papa Doc" Duvalier puis son fils Jean-Claude "Baby Doc" dirigent Haïti d\'une main de fer pendant près de 30 ans, avec les tristement célèbres Tontons Macoutes.',
    category: 'modern',
    icon: '🔒',
    sources: [
      { title: 'Wikipedia – François Duvalier', url: 'https://fr.wikipedia.org/wiki/Fran%C3%A7ois_Duvalier' },
      { title: 'Human Rights Watch – Impunity in Haiti', url: 'https://www.hrw.org/reports/1996/haiti.htm' },
      { title: 'Britannica – François Duvalier', url: 'https://www.britannica.com/biography/Francois-Duvalier' }
    ]
  },
  {
    id: 't13',
    year: '2010',
    title: 'Tremblement de terre dévastateur',
    description: 'Un séisme de magnitude 7.0 dévaste Port-au-Prince et ses environs, causant plus de 200 000 morts. La communauté internationale se mobilise pour venir en aide à Haïti.',
    category: 'modern',
    icon: '🌍',
    sources: [
      { title: 'Wikipedia – Séisme de 2010 en Haïti', url: 'https://fr.wikipedia.org/wiki/S%C3%A9isme_de_2010_en_Ha%C3%AFti' },
      { title: 'France 24 – Haiti 10 ans après le séisme', url: 'https://www.youtube.com/watch?v=1f2bXnMRGaY' },
      { title: 'Britannica – 2010 Haiti earthquake', url: 'https://www.britannica.com/event/2010-Haiti-earthquake' }
    ]
  },
  {
    id: 't14',
    year: 'Aujourd\'hui',
    title: 'Résilience et culture vibrante',
    description: 'Malgré les défis, Haïti rayonne par sa culture : peinture naïve, musique kompa et rara, sculpture en fer recyclé, gastronomie créole. Le peuple haïtien incarne la résilience.',
    category: 'culture',
    icon: '🎨',
    sources: [
      { title: 'Wikipedia – Culture d\'Haïti', url: 'https://fr.wikipedia.org/wiki/Culture_d%27Ha%C3%AFti' },
      { title: 'UNESCO – Patrimoine culturel immatériel – Gwo Ka', url: 'https://ich.unesco.org/en/lists' },
      { title: 'Britannica – Haiti: Cultural life', url: 'https://www.britannica.com/place/Haiti/Cultural-life' }
    ]
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Quel était le nom original d\'Haïti donné par les Taïnos ?',
    options: ['Borikén', 'Ayiti', 'Quisqueya', 'Xaragua'],
    correctIndex: 1,
    explanation: 'Les Taïnos appelaient l\'île "Ayiti", qui signifie "terre de montagnes". Quisqueya désignait également l\'île dans une autre langue taïno.',
    difficulty: 'easy',
    theme: 'origins',
    sources: [
      { title: 'Wikipedia – Taïnos', url: 'https://fr.wikipedia.org/wiki/Ta%C3%ADnos' },
      { title: 'UNESCO – Parc national historique – Citadelle, Sans-Souci, Ramiers', url: 'https://whc.unesco.org/en/list/120' }
    ]
  },
  {
    id: 'q2',
    question: 'En quelle année Christophe Colomb a-t-il débarqué sur Hispaniola ?',
    options: ['1488', '1492', '1500', '1510'],
    correctIndex: 1,
    explanation: 'Christophe Colomb a débarqué le 5 décembre 1492, lors de son premier voyage. Il a nommé l\'île "La Española".',
    difficulty: 'easy',
    theme: 'colonial',
    sources: [
      { title: 'Wikipedia – Hispaniola', url: 'https://fr.wikipedia.org/wiki/Hispaniola' },
      { title: 'Britannica – Christopher Columbus', url: 'https://www.britannica.com/biography/Christopher-Columbus' }
    ]
  },
  {
    id: 'q3',
    question: 'Qui a dirigé la cérémonie du Bois Caïman ?',
    options: ['Toussaint Louverture', 'Jean-Jacques Dessalines', 'Boukman', 'Henri Christophe'],
    correctIndex: 2,
    explanation: 'Le prêtre vodou Dutty Boukman a dirigé la cérémonie du Bois Caïman en août 1791, marquant le début de la Révolution haïtienne.',
    difficulty: 'medium',
    theme: 'revolution',
    sources: [
      { title: 'Wikipedia – Cérémonie du Bois Caïman', url: 'https://fr.wikipedia.org/wiki/C%C3%A9r%C3%A9monie_du_Bois_Ca%C3%AFman' },
      { title: 'Britannica – Haitian Revolution', url: 'https://www.britannica.com/event/Haitian-Revolution' }
    ]
  },
  {
    id: 'q4',
    question: 'Quelle bataille a scellé l\'indépendance d\'Haïti ?',
    options: ['Bataille de Waterloo', 'Bataille de Vertières', 'Bataille de Savannah', 'Bataille de Saint-Domingue'],
    correctIndex: 1,
    explanation: 'La bataille de Vertières, le 18 novembre 1803, fut la dernière grande bataille de la Révolution haïtienne. La victoire de Dessalines força les Français à capituler.',
    difficulty: 'medium',
    theme: 'independence',
    sources: [
      { title: 'Wikipedia – Bataille de Vertières', url: 'https://fr.wikipedia.org/wiki/Bataille_de_Verti%C3%A8res' },
      { title: 'Britannica – Battle of Vertières', url: 'https://www.britannica.com/event/Battle-of-Vertieres' }
    ]
  },
  {
    id: 'q5',
    question: 'Quelle nation a été la première à reconnaître l\'indépendance d\'Haïti ?',
    options: ['France', 'États-Unis', 'Grande-Bretagne', 'Aucune, Haïti l\'a gagnée par les armes'],
    correctIndex: 3,
    explanation: 'Haïti n\'a pas été reconnue immédiatement. La France n\'a reconnu son indépendance qu\'en 1825 en échange d\'une indemnité de 150 millions de francs.',
    difficulty: 'hard',
    theme: 'independence',
    sources: [
      { title: 'Wikipedia – Dette de l\'indépendance d\'Haïti', url: 'https://fr.wikipedia.org/wiki/Dette_de_l%27ind%C3%A9pendance_d%27Ha%C3%AFti' },
      { title: 'Britannica – Haiti: Independence', url: 'https://www.britannica.com/place/Haiti/Independence' }
    ]
  },
  {
    id: 'q6',
    question: 'Combien de temps a duré l\'occupation américaine d\'Haïti ?',
    options: ['5 ans', '10 ans', '15 ans', '19 ans'],
    correctIndex: 3,
    explanation: 'Les États-Unis ont occupé Haïti de 1915 à 1934, soit 19 ans. Cette occupation a profondément marqué la société haïtienne.',
    difficulty: 'medium',
    theme: 'modern',
    sources: [
      { title: 'Wikipedia – Occupation américaine d\'Haïti', url: 'https://fr.wikipedia.org/wiki/Occupation_am%C3%A9ricaine_d%27Ha%C3%AFti' },
      { title: 'U.S. Department of State – Office of the Historian – Haiti', url: 'https://history.state.gov/countries/haiti' }
    ]
  },
  {
    id: 'q7',
    question: 'Quel est le nom de la milice privée sous la dictature Duvalier ?',
    options: ['Les Gorilles', 'Les Tontons Macoutes', 'Les Chimères', 'Les Zenglendo'],
    correctIndex: 1,
    explanation: 'Les Tontons Macoutes étaient la milice secrète de François "Papa Doc" Duvalier, responsable de nombreuses exactions et disparitions.',
    difficulty: 'medium',
    theme: 'modern',
    sources: [
      { title: 'Wikipedia – François Duvalier', url: 'https://fr.wikipedia.org/wiki/Fran%C3%A7ois_Duvalier' },
      { title: 'Human Rights Watch – Impunity in Haiti', url: 'https://www.hrw.org/reports/1996/haiti.htm' }
    ]
  },
  {
    id: 'q8',
    question: 'Quel produit rendait Saint-Domingue extrêmement riche ?',
    options: ['L\'or', 'Le sucre', 'Les épices', 'Le tabac'],
    correctIndex: 1,
    explanation: 'Saint-Domingue était le plus grand producteur de sucre au monde, représentant environ 40% de la production mondiale. Le café, l\'indigo et le coton étaient aussi cultivés.',
    difficulty: 'easy',
    theme: 'colonial',
    sources: [
      { title: 'Wikipedia – Saint-Domingue (colonie française)', url: 'https://fr.wikipedia.org/wiki/Saint-Domingue_(colonie_fran%C3%A7aise)' },
      { title: 'Britannica – Saint-Domingue', url: 'https://www.britannica.com/place/Saint-Domingue' }
    ]
  },
  {
    id: 'q9',
    question: 'Où Toussaint Louverture est-il mort ?',
    options: ['En Haïti', 'En France', 'En Angleterre', 'Aux États-Unis'],
    correctIndex: 1,
    explanation: 'Toussaint Louverture est mort de froid et de maladie au Fort-de-Joux dans le Jura, en France, en 1803, après avoir été trahi et capturé.',
    difficulty: 'hard',
    theme: 'revolution',
    sources: [
      { title: 'Wikipedia – Toussaint Louverture', url: 'https://fr.wikipedia.org/wiki/Toussaint_Louverture' },
      { title: 'Britannica – Toussaint Louverture', url: 'https://www.britannica.com/biography/Toussaint-Louverture' }
    ]
  },
  {
    id: 'q10',
    question: 'Quelle est la signification du drapeau haïtien ?',
    options: ['Bleu pour la mer, rouge pour le sang', 'Bleu et rouge retirés du drapeau français', 'Les deux couleurs n\'ont pas de signification', 'Bleu pour la paix, rouge pour le courage'],
    correctIndex: 1,
    explanation: 'La légende raconte que Jean-Jacques Dessalines a arraché le blanc du drapeau tricolore français, laissant le bleu et le rouge comme symboles de la nouvelle nation.',
    difficulty: 'medium',
    theme: 'culture',
    sources: [
      { title: 'Wikipedia – Drapeau d\'Haïti', url: 'https://fr.wikipedia.org/wiki/Drapeau_d%27Ha%C3%AFti' },
      { title: 'Britannica – Flag of Haiti', url: 'https://www.britannica.com/topic/flag-of-Haiti' }
    ]
  },
  {
    id: 'q11',
    question: 'En quelle année a eu lieu le tremblement de terre dévastateur à Port-au-Prince ?',
    options: ['2008', '2009', '2010', '2012'],
    correctIndex: 2,
    explanation: 'Le séisme du 12 janvier 2010 a dévasté Port-au-Prince et la région environnante, causant la mort de plus de 200 000 personnes et la destruction massive d\'infrastructures.',
    difficulty: 'easy',
    theme: 'modern',
    sources: [
      { title: 'Wikipedia – Séisme de 2010 en Haïti', url: 'https://fr.wikipedia.org/wiki/S%C3%A9isme_de_2010_en_Ha%C3%AFti' },
      { title: 'Britannica – 2010 Haiti earthquake', url: 'https://www.britannica.com/event/2010-Haiti-earthquake' }
    ]
  },
  {
    id: 'q12',
    question: 'Quel chef révolutionnaire s\'est proclamé empereur sous le nom d\'Henri Ier ?',
    options: ['Toussaint Louverture', 'Jean-Jacques Dessalines', 'Henri Christophe', 'Alexandre Pétion'],
    correctIndex: 2,
    explanation: 'Henri Christophe, ancien compagnon de Dessalines, a créé le royaume du Nord et s\'est proclamé Henri Ier. Il a construit la spectaculaire Citadelle Laferrière.',
    difficulty: 'hard',
    theme: 'independence',
    sources: [
      { title: 'Wikipedia – Henri Christophe', url: 'https://fr.wikipedia.org/wiki/Henri_Christophe' },
      { title: 'UNESCO – Citadelle Laferrière', url: 'https://whc.unesco.org/en/list/120' }
    ]
  },
  {
    id: 'q13',
    question: 'Quel est le rôle d\'Haïti dans l\'histoire des droits humains ?',
    options: ['Premier pays à abolir l\'esclavage', 'Première république noire au monde', 'Les deux réponses', 'Aucune de ces réponses'],
    correctIndex: 2,
    explanation: 'Haïti est à la fois la première république noire au monde (1804) et un pionnier dans l\'abolition de l\'esclavage, ayant émancipé ses esclaves dès 1794 sous Toussaint Louverture.',
    difficulty: 'medium',
    theme: 'revolution',
    sources: [
      { title: 'Britannica – Haiti: History', url: 'https://www.britannica.com/place/Haiti/History' },
      { title: 'JSTOR – The Haitian Revolution and the Notion of Human Rights', url: 'https://www.jstor.org/stable/10.7560/9780226923811' }
    ]
  },
  {
    id: 'q14',
    question: 'Quelle est la Citadelle Laferrière ?',
    options: ['Un palais présidentiel', 'Une forteresse monumentale', 'Un musée d\'art', 'Une cathédrale historique'],
    correctIndex: 1,
    explanation: 'La Citadelle Laferrière est une immense forteresse construite par Henri Christophe au sommet d\'une montagne. C\'est le plus grand fort des Amériques et un site du patrimoine mondial de l\'UNESCO.',
    difficulty: 'easy',
    theme: 'culture',
    sources: [
      { title: 'UNESCO – Citadelle Laferrière', url: 'https://whc.unesco.org/en/list/120' },
      { title: 'Wikipedia – Citadelle Laferrière', url: 'https://fr.wikipedia.org/wiki/Citadelle_Laferri%C3%A8re' }
    ]
  },
  {
    id: 'q15',
    question: 'Combien de francs la France a-t-elle exigés d\'Haïti pour reconnaître son indépendance ?',
    options: ['50 millions', '100 millions', '150 millions', '200 millions'],
    correctIndex: 2,
    explanation: 'En 1825, la France a exigé 150 millions de francs (réduits à 90 millions en 1838). Cette "dette de l\'indépendance" a pesé lourdement sur l\'économie haïtienne pendant plus d\'un siècle.',
    difficulty: 'hard',
    theme: 'independence',
    sources: [
      { title: 'The Guardian – France debt Haiti slavery reparations', url: 'https://www.theguardian.com/world/2022/may/12/france-debt-haiti-slavery-reparations' },
      { title: 'Wikipedia – Dette de l\'indépendance d\'Haïti', url: 'https://fr.wikipedia.org/wiki/Dette_de_l%27ind%C3%A9pendance_d%27Ha%C3%AFti' }
    ]
  }
];

export const THEMATIC_PATHS: ThematicPath[] = [
  {
    id: 'path1',
    title: 'Les Racines',
    description: 'Découvrez les origines de l\'île, du peuple taïno aux premières colonisations. Un voyage aux sources de l\'identité haïtienne.',
    icon: '🌱',
    color: '#059669',
    modules: ['Les Taïnos et Ayiti', 'Christophe Colomb', 'La colonisation espagnole', 'Le passage à la France'],
    sources: [
      { title: 'Wikipedia – Taïnos', url: 'https://fr.wikipedia.org/wiki/Ta%C3%ADnos' },
      { title: 'Wikipedia – Hispaniola', url: 'https://fr.wikipedia.org/wiki/Hispaniola' },
      { title: 'Britannica – Hispaniola', url: 'https://www.britannica.com/place/Hispaniola' }
    ]
  },
  {
    id: 'path2',
    title: 'La Richesse et l\'Oppression',
    description: 'Saint-Domingue, la perle des Antilles. Explorez l\'âge d\'or de la colonie française et la tragédie de l\'esclavage.',
    icon: '💎',
    color: '#D97706',
    modules: ['L\'économie de plantation', 'Le Code Noir', 'La société esclavagiste', 'Les premiers marrons'],
    sources: [
      { title: 'Wikipedia – Saint-Domingue (colonie française)', url: 'https://fr.wikipedia.org/wiki/Saint-Domingue_(colonie_fran%C3%A7aise)' },
      { title: 'Wikipedia – Code Noir', url: 'https://fr.wikipedia.org/wiki/Code_noir' },
      { title: 'Britannica – Saint-Domingue', url: 'https://www.britannica.com/place/Saint-Domingue' }
    ]
  },
  {
    id: 'path3',
    title: 'La Révolution',
    description: 'La lutte héroïque pour la liberté. De la cérémonie du Bois Caïman à la victoire de Vertières.',
    icon: '🔥',
    color: '#DC2626',
    modules: ['Bois Caïman', 'Toussaint Louverture', 'La trahison', 'Dessalines et Vertières'],
    sources: [
      { title: 'Britannica – Haitian Revolution', url: 'https://www.britannica.com/event/Haitian-Revolution' },
      { title: 'Wikipedia – Cérémonie du Bois Caïman', url: 'https://fr.wikipedia.org/wiki/C%C3%A9r%C3%A9monie_du_Bois_Ca%C3%AFman' },
      { title: 'Wikipedia – Bataille de Vertières', url: 'https://fr.wikipedia.org/wiki/Bataille_de_Verti%C3%A8res' }
    ]
  },
  {
    id: 'path4',
    title: 'L\'Indépendance',
    description: 'La naissance de la première République noire. Les défis de la construction d\'une nation libre.',
    icon: '🆓',
    color: '#7C3AED',
    modules: ['Le 1er janvier 1804', 'La dette de l\'indépendance', 'La division du pays', 'Les influences régionales'],
    sources: [
      { title: 'Wikipedia – Histoire d\'Haïti : L\'indépendance (1804)', url: 'https://fr.wikipedia.org/wiki/Histoire_d%27Ha%C3%AFti#L%E2%80%99ind%C3%A9pendance_(1804)' },
      { title: 'The Guardian – France debt Haiti slavery reparations', url: 'https://www.theguardian.com/world/2022/may/12/france-debt-haiti-slavery-reparations' },
      { title: 'Britannica – Haiti: Independence', url: 'https://www.britannica.com/place/Haiti/Independence' }
    ]
  },
  {
    id: 'path5',
    title: 'Haïti et le Monde',
    description: 'Les liens historiques entre Haïti et les autres nations. Découvrez les connexions qui vous relient à l\'île.',
    icon: '🌐',
    color: '#0891B2',
    modules: ['Haïti et l\'Amérique latine', 'Haïti et l\'Afrique', 'Haïti et l\'Europe', 'Haïti et les États-Unis'],
    sources: [
      { title: 'Wikipedia – Occupation américaine d\'Haïti', url: 'https://fr.wikipedia.org/wiki/Occupation_am%C3%A9ricaine_d%27Ha%C3%AFti' },
      { title: 'U.S. Department of State – Office of the Historian – Haiti', url: 'https://history.state.gov/countries/haiti' },
      { title: 'Britannica – Haiti: History', url: 'https://www.britannica.com/place/Haiti/History' }
    ]
  },
  {
    id: 'path6',
    title: 'Culture et Identité',
    description: 'Art, musique, gastronomie, vodou... Plongez dans la culture vibrante et unique d\'Haïti.',
    icon: '🎨',
    color: '#EC4899',
    modules: ['La peinture haïtienne', 'Le vodou', 'Musique et danse', 'Gastronomie créole'],
    sources: [
      { title: 'Wikipedia – Culture d\'Haïti', url: 'https://fr.wikipedia.org/wiki/Culture_d%27Ha%C3%AFti' },
      { title: 'UNESCO – Patrimoine mondial – Citadelle Laferrière', url: 'https://whc.unesco.org/en/list/120' },
      { title: 'Britannica – Haiti: Cultural life', url: 'https://www.britannica.com/place/Haiti/Cultural-life' }
    ]
  }
];

export const COUNTRY_CONNECTIONS: CountryConnection[] = [
  { code: 'FR', name: 'France', nameFr: 'France', connection: 'Colonisation, dette d\'indépendance, liens culturels et linguistiques profonds', icon: '🇫🇷' },
  { code: 'SN', name: 'Sénégal', nameFr: 'Sénégal', connection: 'Racines africaines communes, diaspora, liens culturels via Gorée et la traite', icon: '🇸🇳' },
  { code: 'CI', name: "Côte d'Ivoire", nameFr: "Côte d'Ivoire", connection: 'Héritage africain partagé, influences culturelles ouest-africaines', icon: '🇨🇮' },
  { code: 'CM', name: 'Cameroun', nameFr: 'Cameroun', connection: 'Racines bantoues communes, traditions orales et musicales partagées', icon: '🇨🇲' },
  { code: 'GN', name: 'Guinée', nameFr: 'Guinée', connection: 'La Guinée fut un point de départ de la traite. Liens historiques profonds', icon: '🇬🇳' },
  { code: 'ML', name: 'Mali', nameFr: 'Mali', connection: 'Héritage des grands empires africains, liens à travers la diaspora mandingue', icon: '🇲🇱' },
  { code: 'US', name: 'États-Unis', nameFr: 'États-Unis', connection: 'Occupation 1915-1934, soutien à l\'indépendance grecque, influence sur l\'esclavage américain', icon: '🇺🇸' },
  { code: 'CU', name: 'Cuba', nameFr: 'Cuba', connection: 'Voisin caribéen, liens révolutionnaires, influence musicale mutuelle', icon: '🇨🇺' },
  { code: 'DO', name: 'République Dominicaine', nameFr: 'Rép. Dominicaine', connection: 'Partage de l\'île d\'Hispaniola, histoire commune et conflits, relations complexes', icon: '🇩🇴' },
  { code: 'VE', name: 'Venezuela', nameFr: 'Venezuela', connection: 'Haïti a soutenu Simón Bolívar avec des navires et des troupes pour l\'indépendance sud-américaine', icon: '🇻🇪' },
  { code: 'BR', name: 'Brésil', nameFr: 'Brésil', connection: 'Lien par l\'esclavage et la culture afro-descendante, vodou et candomblé partagent des racines', icon: '🇧🇷' },
  { code: 'GB', name: 'Royaume-Uni', nameFr: 'Royaume-Uni', connection: 'Abolition de l\'esclavage, commerce colonial, relations diplomatiques', icon: '🇬🇧' },
  { code: 'ES', name: 'Espagne', nameFr: 'Espagne', connection: 'Première colonisation, traité de Ryswick, partage historique d\'Hispaniola', icon: '🇪🇸' },
  { code: 'CA', name: 'Canada', nameFr: 'Canada', connection: 'Importante diaspora haïtienne au Québec, liens francophones et culturels', icon: '🇨🇦' },
  { code: 'HT', name: 'Haïti', nameFr: 'Haïti', connection: 'L\'histoire d\'Haïti vue de l\'intérieur : fierté, résilience et culture', icon: '🇭🇹' },
  { code: 'JM', name: 'Jamaïque', nameFr: 'Jamaïque', connection: 'Révoltes d\'esclaves communes, musique et culture caribéenne partagées', icon: '🇯🇲' },
];

export const BADGES = [
  { key: 'first_narration', title: 'Première Découverte', description: 'Générez votre première narration IA', icon: '🔮', color: '#D97706' },
  { key: 'quiz_3_correct', title: 'Apprenti Historien', description: 'Répondez correctement à 3 questions', icon: '📚', color: '#059669' },
  { key: 'quiz_perfect', title: 'Érudit d\'Haïti', description: 'Obtenez un score parfait à un quiz', icon: '🎓', color: '#7C3AED' },
  { key: '5_countries', title: 'Citoyen du Monde', description: 'Explorez 5 pays différents', icon: '🌍', color: '#0891B2' },
  { key: 'path_complete', title: 'Explorateur Complet', description: 'Terminez un parcours thématique', icon: '🗺️', color: '#DC2626' },
  { key: 'all_paths', title: 'Maître de l\'Histoire', description: 'Explorez tous les parcours thématiques', icon: '👑', color: '#D97706' },
  { key: 'revolution_expert', title: 'Héros de la Liberté', description: 'Maîtrisez le parcours de la Révolution', icon: '⚔️', color: '#DC2626' },
  { key: 'culture_lover', title: 'Amateur de Culture', description: 'Explorez le parcours Culture et Identité', icon: '🎨', color: '#EC4899' },
];

export const CATEGORIES = [
  { id: 'origin', label: 'Origines', color: '#059669', icon: '🏔️' },
  { id: 'colonial', label: 'Colonial', color: '#D97706', icon: '🏰' },
  { id: 'revolution', label: 'Révolution', color: '#DC2626', icon: '🔥' },
  { id: 'independence', label: 'Indépendance', color: '#7C3AED', icon: '🆓' },
  { id: 'modern', label: 'Moderne', color: '#0891B2', icon: '🏛️' },
  { id: 'culture', label: 'Culture', color: '#EC4899', icon: '🎨' },
];

export function getXPForLevel(level: number): number {
  return level * 100;
}

export function getLevelFromXP(xp: number): number {
  return Math.floor(xp / 100) + 1;
}
