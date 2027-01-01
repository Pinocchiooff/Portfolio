export type Lang = 'fr' | 'en'
export type T = { fr: string; en: string }
const t = (fr: string, en = fr): T => ({ fr, en })

export const LINKS = {
  cv: 'cv.pdf', video: 'videos/video_1.mp4', qr: 'assets/qr-linkedin.jpg', logo: 'assets/esiee-logo.png',
  school: 'athenakis.laurent@edu.esiee.fr', personal: 'lrtathenakis@gmail.com',
  linkedin: 'https://www.linkedin.com/in/athenakis-laurent-348567244',
  github: 'https://github.com/VOTRE-PSEUDO', // à modifier
}

export const UI = {
  name: t('Athénakis Laurent'),
  home: t('Accueil', 'Home'), path: t('Parcours', 'Background'), projects: t('Projets', 'Projects'), contact: t('Contact'),
  kicker: t('Systèmes embarqués, drones, aéronautique', 'Embedded systems, drones, aerospace'),
  sub: t("Élève-ingénieur à l'ESIEE Paris. Conception de systèmes drones, électronique embarquée et pilotage de projets techniques.", 'Engineering student at ESIEE Paris. Drone systems design, embedded electronics and technical project management.'),
  badge: t('Recherche apprentissage 24 mois (M1/M2) à partir de septembre 2027 · Creil / Île-de-France', 'Seeking a 24-month apprenticeship (M1/M2) from September 2027 · Creil / Paris region'),
  enter: t('Entrer dans le hangar', 'Enter the hangar'), see: t('Accéder aux projets', 'View projects'), cv: t('CV (PDF)', 'Resume (PDF)'),
  scroll: t('Scrollez pour entrer dans le hangar', 'Scroll to enter the hangar'),
  noVideo: t('Importez public/videos/video_1.mp4 pour activer la séquence.', 'Add public/videos/video_1.mp4 to enable the sequence.'),
  storyA: t('Derrière les projets, un parcours de', 'Behind the projects, a'), storyB: t('terrain', 'hands-on journey'),
  marks: t('Parcours et repères', 'Background and milestones'),
  all: t('Tous', 'All'), explore: t('Explorer le projet', 'Explore project'), close: t('Fermer', 'Close'),
  b1: t('Contexte et objectif', 'Context and goal'), b2: t('Mon rôle et ma démarche', 'My role and approach'),
  b3: t('Architecture technique et outils', 'Architecture and tools'), b4: t('Résultats, livrables et médias', 'Results, deliverables and media'),
  media: t('Images, plans, courbes et vidéos à venir', 'Images, drawings, plots and videos coming soon'),
  avail: t('Apprentissage 24 mois (M1/M2, Niveau 7) à partir du 1er septembre 2027 · Mobilité : Creil / Île-de-France', '24-month apprenticeship (M1/M2, EQF 7) from 1 September 2027 · Location: Creil / Paris region'),
  copy: t("Copier l'email", 'Copy email'), copied: t('Email copié', 'Email copied'),
  school: t('Email académique', 'School email'), perso: t('Email personnel', 'Personal email'),
  dl: t('Télécharger mon CV (PDF)', 'Download my resume (PDF)'),
}

export const STORY: T[] = [
  t("Mon lien avec l'aéronautique a commencé très tôt, bien avant l'école d'ingénieurs. Il y a eu le Brevet d'Initiation Aéronautique en 2018, le challenge BIA-Aérobatix, un premier stage d'immersion dans les ateliers moteurs d'Air France Industries à Roissy-CDG, puis mes 25 heures de vol en instruction avion. Très vite, j'ai voulu comprendre ce qui fait réellement voler et décider un système, de la mécanique jusqu'au code bas niveau.",
    'My link with aviation started long before engineering school: the French aeronautics initiation certificate (BIA) in 2018, the BIA-Aérobatix challenge, a first internship in the engine workshops of Air France Industries at Roissy-CDG, then 25 hours of flight instruction. I soon wanted to understand what makes a system fly and decide, from mechanics down to low-level code.'),
  t("Ce qui m'a structuré ensuite, c'est l'exigence du collectif et du terrain : la CPES à l'École des Pupilles de l'Air et de l'Espace, les classes préparatoires scientifiques au Lycée Militaire d'Autun puis au Lycée Gay-Lussac de Limoges, et mon engagement depuis 2023 dans la Réserve opérationnelle de l'Armée de l'Air et de l'Espace (BA 107 puis BA 921, complété par la PMS Armée de Terre à Valdahon). J'y ai appris la rigueur, le calme dans l'exécution sous contrainte et le sens des responsabilités.",
    'What shaped me next was teamwork and field demands: a preparatory year at the Air and Space Force school (EPAE), scientific preparatory classes in Autun then Limoges, and since 2023 the Air and Space Force operational reserve (BA 107 then BA 921, plus Army training at Valdahon). There I learned rigour, staying calm under pressure and responsibility.'),
  t("Aujourd'hui élève-ingénieur en systèmes embarqués à l'ESIEE Paris, je mets cette culture au service de projets concrets : je préside AéroESIEE, l'association aéronautique que j'ai fondée à l'école, et je conçois des systèmes drones multi-capteurs avec mes équipes. En dehors de l'ingénierie, on me retrouve derrière une batterie, dans une chorale au pupitre basse, ou en course à pied et CrossFit, avec le même goût pour le travail d'équipe hérité de mes années de scoutisme.",
    'Now studying embedded systems at ESIEE Paris, I apply this to concrete projects: I chair AéroESIEE, the aviation society I founded at school, and design multi-sensor drone systems with my teams. Outside engineering I play drums, sing bass in a choir, run and do CrossFit, with the same love of teamwork I got from scouting.'),
]

export const TABS: { label: T; columns?: boolean; items: [string, string][] }[] = [
  { label: t('Formation', 'Education'), items: [
    ['2026 - 2029 (en cours)', 'ESIEE Paris (Université Gustave Eiffel), 1re année du cycle ingénieur, Systèmes embarqués, Électronique et Informatique.'],
    ['2023 - 2026', 'CPGE scientifiques : MPSI / MP au Lycée Militaire d’Autun (2023-2025), puis MP 5/2 au Lycée Gay-Lussac de Limoges (2025-2026).'],
    ['2022 - 2023', 'École des Pupilles de l’Air et de l’Espace (EPAE 749), CPES scientifique.'],
    ['2022', 'Lycée Saint-Joseph (Château-Thierry), Baccalauréat général (Maths, Physique-Chimie, Maths Expertes).']] },
  { label: t('Engagements & Aéronautique', 'Service & Aviation'), items: [
    ['Réserve opérationnelle, depuis 2023', 'Armée de l’Air et de l’Espace : contrat de 3 ans sur la BA 921 (depuis sept. 2026), FMIR (2023) et 1er contrat sur la BA 107 Vélizy-Villacoublay (cabinet de commandement), PMS Armée de Terre au camp de Valdahon (2024), PMIP-DN BA 110 Creil (2022).'],
    ['AéroESIEE, depuis 2026', 'Président-fondateur. Association étudiante loi 1901 (« Ingenio caelum aperimus ») : projets drones, conférences, liens avec l’industrie.'],
    ['Aéronautique et affiliations', 'Télépilote A1/A3 DGAC, BIA et lauréat national du Challenge BIA-Aérobatix (2018, parrainé par Thomas Pesquet), 25 h de vol PPL, stage Air France Industries Roissy-CDG (2018), membre AET (Corniche Mac-Mahon) et ESIEESpace.'],
    ['Langues et intérêts', 'Anglais opérationnel (TOEIC prévu rentrée 2027), italien (objectif B1), chinois mandarin (débutant). Batterie, chorale (basse), ancien Scout de France, course à pied, CrossFit.']] },
  { label: t('Compétences', 'Skills'), columns: true, items: [
    ['Drones, capteurs et architectures', 'Architectures UAV (multirotors et voilure fixe)|ArduPilot (SITL, EKF)|ROS 2|MAVLink|IA embarquée (YOLO)|BME688|Télémètre laser|Gazebo|OpenFOAM|FreeCAD|DGAC / AlphaTango'],
    ['Systèmes embarqués et analyse', 'Python (NumPy, Matplotlib)|C|Assembleur ARM|VHDL|MATLAB|Java|Linux|Docker|Git|I2C / UART|Électronique et microcontrôleurs'],
    ['Méthode et pilotage', 'Dossiers techniques (LaTeX, Word, PowerPoint)|Capitalisation et RETEX|Veille technologique|Gantt, budget, qualité|Prototypage assisté par IA|SWOT|Sensibilisation RGPD']] },
]

export const CATS = { drone: t('Drones & UAV'), code: t('Embarqué & Logiciel', 'Embedded & Software'), data: t('Modélisation & Data', 'Modelling & Data') }
export type Project = { id: string; cat: keyof typeof CATS; year: string; featured?: boolean; image: string; pdf?: string
  title: T; summary: T; tags: string[]; context: string; role: string[]; tech: string[]; results: string[] }

export const PROJECTS: Project[] = [
  { id: 'sfikai', cat: 'drone', year: '2026 - 2027', featured: true, image: 'assets/sfikai-iso.jpg',
    title: t('SfikAI : système coopératif bi-drones multi-capteurs', 'SfikAI: cooperative two-drone multi-sensor system'),
    summary: t('Deux quadricoptères, un de reconnaissance visuelle et un de caractérisation olfactive.', 'Two quadcopters, one for visual reconnaissance and one for odour characterisation.'),
    tags: ['2 × 7", 1,18 kg', '22,8 min calculées', '± 2,5 m', '969,29 € TTC'],
    context: 'Développement technique annuel mené par 6 étudiants de l’ESIEE Paris sur le cahier des charges du Dassault UAV Challenge 2026-2027.',
    role: ['Secrétaire général, pôle Coordination et Hardware.', 'Coordination multi-pôles, planning Gantt de 187 tâches, budget maîtrisé à 969,29 € TTC (plafond 1 000 €), co-rédaction du dossier préliminaire de conception.'],
    tech: ['Base commune Sfika 7 pouces, 1,18 kg par drone, Li-ion 6S 4 Ah. Autonomie calculée : 22,8 min en nominal, 15,7 min au pire cas.', 'RECO : caméra OV5647, YOLO26n sur Raspberry Pi 5 avec AI HAT+ 13 TOPS, télémètre laser TOFSense F2P.', 'OLFA : capteur COV Bosch BME688 sur I2C, modélisation CFD de panache sous OpenFOAM, mesure drone posé moteurs coupés pour éviter le downwash.', 'MicoAir H743, ArduPilot (EKF, SITL), ROS 2 Humble, MAVLink, Docker, Gazebo Harmonic, FreeCAD.'],
    results: ['Géolocalisation cible à ± 2,5 m.', 'Pilote Python du BME688 vérifié au bit près face au pilote C constructeur sur 1 800 mesures.', 'Double arrêt d’urgence (< 1 s), failsafes RTL, conformité DGAC / AlphaTango.'] },
  { id: 'teknofest', cat: 'drone', year: '2026 - 2027', image: 'assets/tekno-dessus.jpg',
    title: t('TEKNOFEST 2027 : drone à voilure fixe (Fighting UAV)', 'TEKNOFEST 2027: fixed-wing Fighting UAV'),
    summary: t('Appui à la conception d’un drone à voilure fixe pour la compétition en Turquie (sous réserve de sélection).', 'Support to the design of a fixed-wing drone for the competition in Turkey (subject to selection).'),
    tags: ['Envergure 1 200 mm', 'Longueur 967 mm', 'Bimoteur, empennage en V'],
    context: 'Conception d’un drone à voilure fixe dans le cadre de la compétition internationale TEKNOFEST 2027 en Turquie (sous réserve de sélection).',
    role: ['Appui qualité et performance, veille technique sur les architectures tactiques, capitalisation du retour d’expérience issu de SfikAI.'],
    tech: ['Premières études : configuration bimoteur à empennage en V, envergure 1 200 mm, longueur 967 mm, entraxe moteurs 300 mm, CG X = 289.'],
    results: ['Plans 3 vues et maquette M1 à hélice propulsive.'] },
  { id: 'tipe', cat: 'data', year: '2025 - 2026', image: 'assets/tipe-modele2.png',
    title: t('TIPE : boucles d’attention sur les réseaux sociaux', 'TIPE: attention loops on social networks'),
    summary: t('Modélisation d’un utilisateur face à un flux infini de recommandations.', 'Modelling a user facing an endless recommendation feed.'),
    tags: ['Python', 'Hypergraphe', 'Entropie 7,1 → 4,0'],
    context: 'Observer et quantifier les boucles d’attention chez un utilisateur soumis à un algorithme de recommandation à flux infini.',
    role: ['Travail individuel (CPGE MP, Lycée Gay-Lussac).'],
    tech: ['Python (NumPy, Matplotlib), hypergraphe : les vidéos sont des hyper-arêtes reliant des hashtags.', 'Système pseudo-dynamique discret en boucle fermée : score d’adéquation, probabilité d’arrêt par sigmoïde, mise à jour asymptotique normalisée du profil.', 'Modèle 1 sans mémoire d’exclusion (15 hashtags, 120 vidéos) et Modèle 2 avec filtre d’exclusion (5 000 hashtags, 2 000 vidéos).'],
    results: ['Modèle 1 : oscillations chaotiques et boucle redondante.', 'Entropie de Shannon de 7,1 à 4,0 : bulle sémantique stable avec diversité résiduelle.', 'Distance de Kendall-Tau en cloche, au-delà de 500 000 inversions à t = 150, puis redescente par épuisement du catalogue.'] },
  { id: 'evalbot', cat: 'code', year: '2026', image: 'assets/evalbot-carte.jpg',
    title: t('Evalbot : exploration d’un labyrinthe en assembleur ARM', 'Evalbot: maze exploration in ARM assembly'),
    summary: t('Traversée autonome d’un labyrinthe simple par détection de contacts.', 'Autonomous crossing of a simple maze using contact detection.'),
    tags: ['ARM Cortex-M3', 'LM3S9B92', 'GPIO'],
    context: 'Projet IGI-3001 à l’ESIEE Paris : traversée autonome d’un labyrinthe simple sur carte Stellaris EVALBOT.',
    role: ['Binôme (Groupe 1).', 'Analyse critique : les rotations temporisées en boucle ouverte sont sensibles à la batterie et au sol.'],
    tech: ['Registres SYSCTL_RCGC2, GPIODIR, GPIOPUR, GPIODEN, GPIODATA.', 'Bumpers PE0/PE1 (pull-up, actifs à l’état bas), LEDs PF4/PF5, SW1 sur PD6 pour pause et reprise, moteurs pilotés par sous-programmes.'],
    results: ['Double lecture anti-rebond après arrêt, évitement latéral (~45°).', 'Machine à états sur choc frontal (r9 : 90°, 180°, dégagement d’impasse).', 'Routine COIN (~135°, alternance gauche/droite dès 3 chocs rapprochés) et pause propre (URGENCE).'] },
  { id: 'zuul', cat: 'code', year: '2026', image: '',
    title: t('ZuulAirport : conception orientée objet en Java', 'ZuulAirport: object-oriented design in Java'),
    summary: t('Application interactive à thème aéroportuaire, moteur et interface séparés.', 'Interactive airport-themed application with separate engine and interface.'),
    tags: ['Java', 'HashMap', 'Stack', 'Javadoc'],
    context: 'Projet académique de développement logiciel à l’ESIEE Paris.',
    role: ['Développement de l’application et de sa documentation.'],
    tech: ['Séparation GameEngine / UserInterface.', 'Zones et objets gérés par HashMap, historique de navigation par Stack.'],
    results: ['Scénarios de tests automatisés et documentation Javadoc complète.'] },
]
