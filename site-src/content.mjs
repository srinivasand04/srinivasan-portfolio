// All text of srinivasand.com. Edit here, then run:  node site-src/build.mjs
// t(en, fr) = text in both languages. A plain string is shown in both.

export const t = (en, fr) => ({ en, fr: fr ?? en });

export const site = {
  url: 'https://srinivasand.com',
  name: 'Srinivasan Dhakshanamoorthy',
  title: t('Srinivasan Dhakshanamoorthy — Senior .NET Engineer building AI and computer vision systems',
           'Srinivasan Dhakshanamoorthy — Ingénieur .NET senior, systèmes d’IA et de vision par ordinateur'),
  description: t('Senior .NET engineer (8+ years at Bank of America, Cognizant, LTI Mindtree) building computer vision, LLM, agentic and ML systems. M.Sc. Data Engineering & AI, ESILV Paris. Open to CDI, internship and freelance in Paris and remote.',
                 'Ingénieur .NET senior (8+ ans chez Bank of America, Cognizant, LTI Mindtree) qui construit des systèmes de vision par ordinateur, LLM, agents IA et ML. Master Data Engineering & IA, ESILV Paris. Ouvert au CDI, stage et freelance à Paris et à distance.'),
  email: 'Srinivasand.fr@gmail.com',
  emailAlt: 'Srinivasand04@gmail.com',
  phone: '+33 7 59 84 11 29',
  linkedin: 'https://linkedin.com/in/srinivasand04',
  github: 'https://github.com/srinivasand04',
};

export const openTo = [
  t('Full-time (CDI)', 'CDI'), t('Part-time', 'Temps partiel'), t('Internship (stage)', 'Stage'),
  t('Freelance / contract', 'Freelance / mission'), t('Paris & remote', 'Paris & à distance'),
  t('Available immediately', 'Disponible immédiatement'),
];

export const nav = [
  ['home', t('Home', 'Accueil')], ['vision', t('Vision', 'Vision')], ['projects', t('Projects', 'Projets')],
  ['professional', t('Professional', 'Entreprise')], ['experience', t('Experience', 'Parcours')],
  ['services', t('Services', 'Services')], ['contact', t('Contact', 'Contact')],
];

export const cvs = [
  { name: t('.NET / Backend', '.NET / Backend'), en: '/CV/CV_Srinivasan_NET_EN.pdf', fr: '/CV/CV_Srinivasan_FR.pdf' },
  { name: t('Data & AI', 'Data & IA'), en: '/CV/Intern_Srinivasan_Data_EN.pdf', fr: '/CV/CV_Srinivasan_Data.pdf' },
  { name: t('Full Stack', 'Full Stack'), en: '/CV/Intern_Srinivasan_FullStack_EN.pdf', fr: '/CV/Intern_Srinivasan_FullStack_FR.pdf' },
];

export const hero = {
  kicker: t('Senior .NET engineer · AI & computer vision · Paris', 'Ingénieur .NET senior · IA & vision par ordinateur · Paris'),
  h1: t('Senior .NET Engineer building AI & computer vision systems', 'Ingénieur .NET senior · systèmes d’IA et de vision par ordinateur'),
  lead: t('Eight years of enterprise backend. Now building computer vision tools (detection, tracking and video understanding) alongside LLM, agentic and ML systems.',
          'Huit ans de backend en entreprise. Je construis aujourd’hui des outils de vision par ordinateur (détection, suivi, compréhension vidéo) ainsi que des systèmes LLM, agents IA et ML.'),
  facts: [
    [t('Status', 'Statut'), t('Available now', 'Disponible maintenant'), true],
    [t('Now', 'Actuellement'), t('Computer vision research · DVRC Paris', 'Recherche en vision par ordinateur · DVRC Paris')],
    [t('Location', 'Localisation'), t('Paris / Remote', 'Paris / à distance')],
    [t('Roles', 'Postes'), t('.NET backend · AI / computer vision engineer', 'Backend .NET · ingénieur IA / vision')],
    [t('Modes', 'Contrats'), t('CDI · stage · freelance', 'CDI · stage · freelance')],
    [t('Languages', 'Langues'), t('English C1 · French A2 · Tamil native', 'Anglais C1 · français A2 · tamoul natif')],
  ],
};

export const stats = [
  ['8+', t('years enterprise', 'ans en entreprise')],
  ['100K+', t('users served', 'utilisateurs servis')],
  ['500K+', t('transactions/day', 'transactions/jour')],
  ['40+', t('secured API endpoints', 'endpoints API sécurisés')],
  ['3M+', t('records/day ETL', 'enregistrements/jour (ETL)')],
];

export const skills = ['C#', 'ASP.NET Core', 'SQL Server', 'Azure DevOps', 'Python', 'FastAPI', 'PostgreSQL',
  'OpenCV', 'RF-DETR', 'YOLO', 'Claude API', 'LangGraph', 'MCP', 'RAG', 'PyTorch', 'PyTorch Geometric', 'MLflow', 'Docker'];

export const orgs = ['Bank of America', 'Cognizant', 'LTI Mindtree', 'ESILV Paris', 'DVRC'];

const GH = 'https://github.com/srinivasand04/';
const S = {
  progress: ['progress', t('In progress', 'En cours')],
  complete: ['complete', t('Complete', 'Terminé')],
  live: ['live', t('Live', 'En ligne')],
};

// cat: ai | web | enterprise  (used by the project filter)
export const projects = [
  {
    id: 'tactical', cat: 'ai', status: S.progress, tags: [t('Research', 'Recherche'), 'GNN'],
    title: 'Dynamic Tactical AI',
    sub: t('DVRC AI research internship · Jun–Dec 2026', 'Stage de recherche IA au DVRC · juin–déc. 2026'),
    note: t('Supervised by Prof. Ahmed Azough', 'Encadré par le Prof. Ahmed Azough'),
    problem: t('Predict where a pass will arrive and who will receive it, then let coaches test what-if changes on a real match moment.',
               'Prédire où une passe arrivera et qui la recevra, puis laisser un entraîneur tester des changements « et si » sur un vrai moment de match.'),
    approach: t('GNN + GRU models trained on 91 real matches (DFL, PFF World Cup 2022, SkillCorner). Coach Lab replays the moment in a football simulator with and without the change, shown in a 3-D coach viewer.',
                'Modèles GNN + GRU entraînés sur 91 vrais matchs (DFL, PFF Coupe du monde 2022, SkillCorner). Le Coach Lab rejoue le moment dans un simulateur avec et sans le changement, affiché dans une vue 3-D pour l’entraîneur.'),
    stack: ['PyTorch', 'PyTorch Geometric', 'RF-DETR', 'Google Research Football', 'Three.js'],
    outcome: [
      [t('Pass-arrival AUC', 'AUC arrivée de la passe'), '0.84 vs 0.62'],
      [t('Real receiver ranked first', 'Vrai receveur classé 1er'), '45% vs 27%'],
      [t('Tactics tournament', 'Tournoi tactique'), t('6,048 simulated runs', '6 048 simulations')],
    ],
    links: [[t('Showcase', 'Présentation'), GH + 'tactical-ai-football-showcase'],
            [t('Demo videos', 'Vidéos de démo'), GH + 'tactical-ai-football-showcase#demo-videos-in-order']],
  },
  {
    id: 'bankops', cat: 'ai', status: S.live, tags: [t('Agentic', 'Agents'), 'ML'],
    title: 'BankOps AI',
    sub: t('Banking IT incident intelligence', 'Analyse d’incidents IT bancaires'),
    problem: t('Banking IT incidents need a root cause that is traceable to evidence and signed off by a person.',
               'Les incidents IT bancaires exigent une cause racine traçable jusqu’aux preuves et validée par une personne.'),
    approach: t('LangGraph triage, supervisor and specialist agents reach a root cause using 10 read-only tools. Guardrails separate cited facts from hypotheses, and a human review gate signs off. 8 ML tasks; 300 real Rabobank BPI 2014 incidents.',
                'Des agents LangGraph (tri, superviseur, spécialistes) trouvent la cause racine avec 10 outils en lecture seule. Des garde-fous séparent faits cités et hypothèses, et une validation humaine approuve. 8 tâches ML ; 300 vrais incidents Rabobank BPI 2014.'),
    stack: ['FastAPI', 'PostgreSQL 17', 'pgvector', 'LangGraph', 'Claude API', 'React'],
    outcome: [
      [t('Phases complete', 'Phases terminées'), '8 of 8'],
      [t('Automated tests', 'Tests automatisés'), '231'],
      [t('LLM providers', 'Fournisseurs LLM'), t('Claude / local Ollama', 'Claude / Ollama local')],
    ],
    links: [[t('Live demo', 'Démo en ligne'), 'https://bankops-ai-murex.vercel.app'],
            [t('Showcase', 'Présentation'), GH + 'bankops-ai-showcase']],
  },
  {
    id: 'finguard', cat: 'ai', status: S.complete, tags: [t('Agentic', 'Agents'), 'RAG', 'ML'],
    title: 'FinGuard AI',
    sub: t('Financial-crime investigation platform', 'Plateforme d’enquête sur la criminalité financière'),
    problem: t('Investigators need risk scores they can explain and a second person to approve every case.',
               'Les enquêteurs ont besoin de scores de risque explicables et d’une seconde personne pour approuver chaque dossier.'),
    approach: t('XGBoost and Isolation Forest scoring explained with SHAP, money-flow graph analytics, and hybrid RAG (BM25, vectors and a reranker). 8 LangGraph agents use 9 MCP tools, with four-eyes human approval on every case.',
                'Scores XGBoost et Isolation Forest expliqués par SHAP, analyse de graphes de flux financiers et RAG hybride (BM25, vecteurs, reranker). 8 agents LangGraph utilisent 9 outils MCP, avec double validation humaine sur chaque dossier.'),
    stack: ['Python', 'FastAPI', 'Qdrant', 'LangGraph', 'MCP', 'React'],
    outcome: [
      [t('Laundering-customer recall with graph indicators', 'Rappel des clients blanchisseurs avec indicateurs de graphe'), '17% → 83%'],
      [t('RAG top-1 accuracy', 'Précision top-1 du RAG'), '0.87'],
      [t('Automated tests', 'Tests automatisés'), '73'],
    ],
    links: [['GitHub', GH + 'finguard-ai']],
  },
  {
    id: 'voiceops', cat: 'ai', status: S.progress, tags: [t('Speech AI', 'IA vocale')],
    title: 'VoiceOps AI',
    sub: t('Call intelligence · v0.9', 'Analyse d’appels · v0.9'),
    problem: t('Support calls hold intent, sentiment and follow-ups that are slow to write up by hand.',
               'Les appels au support contiennent intentions, sentiment et suivis, longs à résumer à la main.'),
    approach: t('Faster-Whisper transcription and pyannote speaker separation, then sentiment, intent, summary and action items (Claude or rules), all reviewed in one dashboard.',
                'Transcription Faster-Whisper et séparation des locuteurs pyannote, puis sentiment, intention, résumé et actions (Claude ou règles), le tout dans un tableau de bord.'),
    stack: ['FastAPI', 'PostgreSQL 17', 'Faster-Whisper', 'pyannote', 'React', 'Docker'],
    outcome: [
      [t('Pipeline', 'Chaîne'), t('Audio → speakers → insights', 'Audio → locuteurs → analyses')],
      [t('Release', 'Version'), 'v0.9 · CI'],
    ],
    links: [['GitHub', GH + 'voiceops-ai']],
  },
  {
    id: 'clipsense', cat: 'ai', status: S.progress, tags: [t('Multimodal', 'Multimodal'), 'RAG', t('Agentic', 'Agents')],
    title: 'ClipSense',
    sub: t('Ask questions about a video in plain language', 'Poser des questions sur une vidéo en langage naturel'),
    problem: t('Finding the right moment in a long video means scrubbing through it by hand.',
               'Retrouver le bon moment dans une longue vidéo oblige à la parcourir à la main.'),
    approach: t('FFmpeg and PyAV ingest each video into scenes, frames, transcripts and captions. Hybrid search combines Qdrant vectors with Postgres full-text through RRF, and a LangGraph agent answers with citation cards that seek the player to the moment.',
                'FFmpeg et PyAV découpent chaque vidéo en scènes, images, transcriptions et légendes. La recherche hybride combine vecteurs Qdrant et plein texte Postgres (RRF), et un agent LangGraph répond avec des citations qui positionnent le lecteur au bon moment.'),
    stack: ['FastAPI', 'arq + Redis', 'PostgreSQL', 'Qdrant', 'SigLIP', 'bge-m3', 'LangGraph', 'React 19'],
    outcome: [
      [t('Phases complete', 'Phases terminées'), t('0–6 done', '0–6 terminées')],
      [t('Automated tests', 'Tests automatisés'), '80'],
      [t('Evidence-only answer with LLM offline', 'Réponse sur preuves sans LLM'), '1.7 s'],
    ],
    links: [], note: t('Repo coming soon', 'Dépôt bientôt public'),
  },
  {
    id: 'careerpilot', cat: 'web', status: S.complete, tags: [t('Workflow', 'Workflow')],
    title: 'CareerPilot',
    sub: t('Job-search workspace', 'Espace de recherche d’emploi'),
    problem: t('Job listings are spread across Greenhouse, Lever and Ashby boards, and applications are easy to lose.',
               'Les offres sont dispersées sur Greenhouse, Lever et Ashby, et les candidatures se perdent facilement.'),
    approach: t('Syncs the three job-board APIs into PostgreSQL with search and filters, plus a 7-stage application tracker with notes and follow-up dates.',
                'Synchronise les trois API d’offres dans PostgreSQL avec recherche et filtres, plus un suivi de candidatures en 7 étapes avec notes et relances.'),
    stack: ['FastAPI', 'PostgreSQL', 'React 19', 'TypeScript', 'Cloudflare Workers'],
    outcome: [
      [t('Job boards synced', 'Sources synchronisées'), '3'],
      [t('Application stages', 'Étapes de candidature'), '7'],
    ],
    links: [['GitHub', GH + 'CareerPilot_AI']],
  },
  {
    id: 'email', cat: 'ai', status: S.live, tags: [t('Local LLM', 'LLM local')],
    title: 'Email Tracker',
    sub: t('Job email first, across three inboxes', 'Les e-mails d’emploi en premier, sur trois boîtes'),
    problem: t('Job-related email gets buried across three Gmail accounts.',
               'Les e-mails liés à l’emploi se perdent dans trois comptes Gmail.'),
    approach: t('Syncs 3 Gmail accounts read-only every 3 hours, classifies mail with rules plus a local Ollama model, and shows job email first in a Next.js PWA behind Google sign-in.',
                'Synchronise 3 comptes Gmail en lecture seule toutes les 3 heures, classe les e-mails avec des règles et un modèle Ollama local, et affiche d’abord les e-mails d’emploi dans une PWA Next.js avec connexion Google.'),
    stack: ['Python', 'PostgreSQL (Neon)', 'Next.js', 'Ollama', 'GitHub Actions'],
    outcome: [
      [t('Accounts synced', 'Comptes synchronisés'), t('3 · read-only', '3 · lecture seule')],
      [t('Sync interval', 'Fréquence'), t('every 3 h', 'toutes les 3 h')],
    ],
    links: [[t('Live', 'En ligne'), 'https://email-tracker-zeta-seven.vercel.app'], ['GitHub', GH + 'email-tracker']],
  },
  {
    id: 'restaurant', cat: 'web', status: S.live, tags: [t('Automation', 'Automatisation')],
    title: 'Restaurant Growth Intelligence',
    sub: t('Live bilingual FR/EN dashboard for a Paris 18e restaurant', 'Tableau de bord FR/EN en ligne pour un restaurant du 18e'),
    problem: t('A Paris 18e restaurant wants to reach the local top 3 and see its reputation in one place.',
               'Un restaurant du 18e veut entrer dans le top 3 local et voir sa réputation en un seul endroit.'),
    approach: t('A 30-day plan, reputation across 6 platforms with a source for every number, and an automated daily website check that runs on GitHub Actions and redeploys on Vercel.',
                'Un plan sur 30 jours, la réputation sur 6 plateformes avec une source pour chaque chiffre, et un contrôle quotidien automatique du site via GitHub Actions et Vercel.'),
    stack: ['React', 'TypeScript', 'FastAPI', 'GitHub Actions', 'Vercel'],
    outcome: [
      [t('Review platforms tracked', 'Plateformes d’avis suivies'), '6'],
      [t('Website check', 'Contrôle du site'), t('daily · automated', 'quotidien · automatique')],
    ],
    links: [[t('Live', 'En ligne'), 'https://restaurant-growth-intelligence.vercel.app'], ['GitHub', GH + 'restaurant-growth-intelligence']],
  },
];

// Computer vision: shown right after the hero.
export const vision = {
  lead: t('What I am building now: tools that turn images and video into data a person can act on, with honest numbers on held-out clips.',
          'Ce que je construis aujourd’hui : des outils qui transforment images et vidéos en données exploitables, avec des résultats honnêtes sur des clips de test.'),
  feature: {
    id: 'vision', cat: 'vision', status: S.progress, tags: [t('Computer vision', 'Vision par ordinateur'), t('Research', 'Recherche')],
    title: t('Football video → tactics board', 'Vidéo de football → tableau tactique'),
    sub: t('DVRC AI research internship · Jun–Dec 2026', 'Stage de recherche IA au DVRC · juin–déc. 2026'),
    note: t('Supervised by Prof. Ahmed Azough', 'Encadré par le Prof. Ahmed Azough'),
    problem: t('TV footage shows only part of the pitch, but tactics models need the position of all 22 players and the ball.',
               'Les images TV ne montrent qu’une partie du terrain, alors que les modèles tactiques ont besoin de la position des 22 joueurs et du ballon.'),
    approach: t('RF-DETR (fine-tuned on SoccerNet) detects players and the ball in every frame, YOLO + ByteTrack tracking keeps identities, positions are mapped to a 105 × 68 m board, and a learned model places players who are off camera. Tested on 49 SoccerNet broadcast clips.',
                'RF-DETR (affiné sur SoccerNet) détecte joueurs et ballon à chaque image, le suivi YOLO + ByteTrack conserve les identités, les positions sont projetées sur un terrain de 105 × 68 m, et un modèle appris place les joueurs hors champ. Testé sur 49 clips TV SoccerNet.'),
    stack: ['PyTorch', 'RF-DETR', 'YOLO', 'ByteTrack', 'OpenCV', 'Hugging Face', 'Three.js'],
    outcome: [
      [t('Player coverage', 'Couverture des joueurs'), '0.85–0.92 → 0.93–0.95'],
      [t('Ball tracked', 'Ballon suivi'), t('34–78% of frames', '34–78 % des images')],
      [t('Players on the board', 'Joueurs sur le tableau'), '3–12 → 16–20'],
      [t('Off-camera player error (median)', 'Erreur joueurs hors champ (médiane)'), '9.1 m → 3.3 m'],
    ],
    links: [[t('Showcase', 'Présentation'), GH + 'tactical-ai-football-showcase'],
            [t('Demo videos', 'Vidéos de démo'), GH + 'tactical-ai-football-showcase#demo-videos-in-order']],
  },
  cards: [
    { title: 'ClipSense', tag: t('Video understanding', 'Compréhension vidéo'),
      text: t('Splits each video into scenes and frames, embeds frames with SigLIP, and finds the moment a question is about. Answers cite the frame and jump the player to it.',
              'Découpe chaque vidéo en scènes et images, encode les images avec SigLIP et retrouve le moment visé par une question. Les réponses citent l’image et y positionnent le lecteur.'),
      stack: ['SigLIP', 'FFmpeg', 'PyAV', 'Qdrant'], result: t('80 tests · 1.7 s evidence-only answer', '80 tests · réponse sur preuves en 1,7 s'),
      link: ['#p-clipsense', t('See project', 'Voir le projet')] },
    { title: t('Brain tumour detection (MRI)', 'Détection de tumeurs cérébrales (IRM)'), tag: t('Medical imaging', 'Imagerie médicale'),
      text: t('Compared a CNN built from scratch with ResNet50 and EfficientNetB0 transfer learning on Kaggle brain MRI scans, and reported the class-imbalance limits openly.',
              'Comparaison d’un CNN conçu de zéro avec ResNet50 et EfficientNetB0 (transfer learning) sur des IRM cérébrales Kaggle, avec les limites liées au déséquilibre des classes.'),
      stack: ['TensorFlow / Keras', 'OpenCV', 'ResNet50', 'EfficientNet'], result: t('100% tumour recall', 'Rappel tumeur 100 %'),
      link: [GH + 'ComputerVision', 'GitHub'] },
  ],
};

export const moreWork = {
  ml: [
    [t('SQL → NoSQL migration with GNNs (M.Sc. thesis)', 'Migration SQL → NoSQL par GNN (mémoire de Master)'), 'GCN / GAT · XGBoost · MLflow', t('GAT 98.0% val. accuracy · cost R² 0.973 on 4 clouds', 'GAT 98,0 % en validation · coût R² 0,973 sur 4 clouds'), GH + 'sql-to-nosql-migration-framework'],
    [t('TacticAI-Lite: GNN for corner kicks', 'TacticAI-Lite : GNN pour les corners'), 'PyTorch Geometric · StatsBomb', t('GAT ~38–44% vs 9% random', 'GAT ~38–44 % vs 9 % au hasard'), GH + 'tacticai-lite'],
    [t('Employee attrition MLOps', 'MLOps attrition des employés'), 'scikit-learn · MLflow · FastAPI · Docker', t('~89% accuracy · ≥70% test coverage', '~89 % de précision · ≥70 % de couverture'), GH + 'employee-attrition-MLOPS'],
    [t('Yelp review sentiment', 'Sentiment des avis Yelp'), t('Fine-tuned RoBERTa', 'RoBERTa affiné'), t('5 classes · weighted F1 ~0.62', '5 classes · F1 pondéré ~0,62'), GH + 'NLP_Project'],
    [t('Stock prediction: ML vs LSTM', 'Prédiction boursière : ML vs LSTM'), 'scikit-learn · LSTM · SHAP', t('Honest finding: direction ≈ 50%', 'Constat honnête : direction ≈ 50 %'), GH + 'Stock-Market-ML-DL-Prediction_Deep_Learning'],
    [t('Air-quality big data pipeline', 'Pipeline big data qualité de l’air'), 'Kafka · Spark · HDFS · Grafana', t('Streaming + batch, 5 French cities', 'Streaming + batch, 5 villes françaises'), GH + 'BigData_Project'],
  ],
  web: [
    [t('Arunthy Studio: photo & video studio site', 'Arunthy Studio : site de studio photo & vidéo'), 'Next.js 14 · Tailwind · EN/FR', t('Freelance · delivered', 'Freelance · livré'), GH + 'Website-studio'],  // Vercel URL returned 404 on 2026-12-18
    [t('Ashwika Alimentation: local shop site', 'Ashwika Alimentation : site de commerce local'), 'HTML · CSS · JS · EN/FR/TA', t('Freelance · delivered', 'Freelance · livré'), GH + 'Website-alimentation'],
  ],
};

export const professional = [
  {
    employer: 'Bank of America', client: t('Bank of America (in-house, global banking operations)', 'Bank of America (interne, opérations bancaires mondiales)'),
    period: t('Feb 2022 – Sep 2025', 'févr. 2022 – sept. 2025'), role: t('Senior Technical Lead', 'Tech Lead senior'),
    title: t('Banking Task Allocation Engine (Work Allocator)', 'Moteur d’allocation des tâches bancaires (Work Allocator)'),
    built: t('Rule-based work-allocation platform on ASP.NET Core 7 (N-Tier, Repository, CQRS) with a React front end.',
             'Plateforme d’allocation du travail à base de règles sur ASP.NET Core 7 (N-Tier, Repository, CQRS) avec un front React.'),
    results: [
      t('500K+ daily banking transactions', '500K+ transactions bancaires par jour'), t('100K+ users', '100K+ utilisateurs'),
      t('40+ secured REST endpoints (OAuth 2.0/JWT, RBAC)', '40+ endpoints REST sécurisés (OAuth 2.0/JWT, RBAC)'), t('SQL query time −60%', 'Temps des requêtes SQL −60 %'),
      t('Manual allocation −30–40%', 'Allocation manuelle −30–40 %'), t('Releases 40% faster (Azure DevOps, Jenkins, SonarQube, blue/green IIS)', 'Mises en production 40 % plus rapides (Azure DevOps, Jenkins, SonarQube, blue/green IIS)'),
      t('Zero major production incidents in 3 years', 'Zéro incident majeur en production en 3 ans'), t('Splunk dashboards cut incident response 50%', 'Tableaux Splunk : temps de réponse aux incidents −50 %'),
    ],
    stack: ['C#', '.NET 7', 'ASP.NET Core', 'EF Core', 'SQL Server', 'React', 'Azure DevOps', 'Docker'],
  },
  {
    employer: 'Cognizant', client: t('Global banking / financial-operations client', 'Client mondial banque / opérations financières'),
    period: t('Jul 2019 – Feb 2022', 'juil. 2019 – févr. 2022'), role: t('Senior Associate', 'Senior Associate'),
    title: t('Vesta Trading & Financial Operations Platform', 'Plateforme Vesta de trading et d’opérations financières'),
    built: t('Trade-proposal management, daily trade-badge processing and multi-system BOL price downloads, with SSIS daily batch loads and L2/L3 support.',
             'Gestion des propositions de trading, traitement quotidien des trade badges et téléchargement des prix BOL multi-systèmes, avec chargements batch SSIS et support N2/N3.'),
    results: [t('WCF/REST integration of 6+ ERP/WMS platforms', 'Intégration WCF/REST de 6+ plateformes ERP/WMS'), t('Data errors −45%', 'Erreurs de données −45 %'), t('Reports 35% faster', 'Rapports 35 % plus rapides')],
    stack: ['C#', 'ASP.NET Web API', 'WCF', 'SQL Server', 'SSIS'],
  },
  {
    employer: 'Cognizant', client: t('Global logistics client', 'Client mondial de la logistique'),
    period: t('Jul 2019 – Feb 2022', 'juil. 2019 – févr. 2022'), role: t('Senior Associate', 'Senior Associate'),
    title: t('Global Logistics Management Platform', 'Plateforme mondiale de gestion logistique'),
    built: t('SSIS batch pipelines and a cross-system integration layer.', 'Pipelines batch SSIS et couche d’intégration entre systèmes.'),
    results: [t('3M+ records/day', '3M+ enregistrements/jour'), t('SSRS KPI dashboards saving 10+ manual hours/week', 'Tableaux KPI SSRS : 10+ heures manuelles gagnées par semaine'), t('Led a team of 6', 'Encadrement d’une équipe de 6')],
    stack: ['C#', 'ASP.NET MVC', 'Web API', 'SQL Server', 'SSIS', 'SSRS'],
  },
  {
    employer: 'LTI Mindtree', client: t('Construction-sector client', 'Client du secteur de la construction'),
    period: t('Jul 2017 – Jul 2019', 'juil. 2017 – juil. 2019'), role: t('Senior Software Engineer', 'Ingénieur logiciel senior'),
    title: t('Procube construction ERP', 'ERP de construction Procube'),
    built: t('Project milestones, budgets, resources and KPI dashboards, with SSIS ETL from 4+ sources (MS Project, ERP, billing).',
             'Jalons, budgets, ressources et tableaux KPI des projets, avec ETL SSIS depuis 4+ sources (MS Project, ERP, facturation).'),
    results: [t('99.5% platform availability', 'Disponibilité de 99,5 %'), t('Multi-environment IIS deployments', 'Déploiements IIS multi-environnements')],
    stack: ['C#', 'ASP.NET MVC', 'SQL Server', 'SSIS', 'SSRS'],
  },
  {
    employer: 'Cognizant', client: t('Banking and logistics clients', 'Clients banque et logistique'),
    period: t('May 2014 – Jul 2017', 'mai 2014 – juil. 2017'), role: t('Associate .NET Developer', 'Développeur .NET (Associate)'),
    title: t('Enterprise ASP.NET / C# applications', 'Applications d’entreprise ASP.NET / C#'),
    built: t('Enterprise ASP.NET and C# applications in Agile/Scrum teams, with production support, deployments and performance tuning.',
             'Applications d’entreprise ASP.NET et C# en équipes Agile/Scrum, avec support de production, déploiements et optimisation.'),
    results: [],
    stack: ['C#', 'ASP.NET', 'SQL Server', 'IIS'],
  },
];

// type: words used by the experience filter (work, edu, net, data)
export const experience = [
  { type: 'work data research', period: t('Jun – Dec 2026', 'juin – déc. 2026'), role: t('AI Research Intern · Computer vision & tactics AI', 'Stagiaire de recherche IA · vision par ordinateur & IA tactique'),
    org: t('De Vinci Research Center (DVRC), Paris La Défense', 'De Vinci Research Center (DVRC), Paris La Défense'),
    text: t('Research internship. Built a video-to-board pipeline (RF-DETR detection, YOLO + ByteTrack tracking, learned filling of off-camera players) tested on 49 SoccerNet clips, and GNN + GRU tactical models on 91 real matches feeding a Coach Lab what-if simulator and 3-D viewer. Results presented in research reviews. Supervised by Prof. Ahmed Azough.',
            'Stage de recherche. Chaîne vidéo → tableau (détection RF-DETR, suivi YOLO + ByteTrack, placement appris des joueurs hors champ) testée sur 49 clips SoccerNet, et modèles tactiques GNN + GRU sur 91 vrais matchs alimentant le simulateur « et si » Coach Lab et une vue 3-D. Résultats présentés en revues de recherche. Encadré par le Prof. Ahmed Azough.') },
  { type: 'work net', period: t('Feb 2022 – Sep 2025', 'févr. 2022 – sept. 2025'), role: t('Senior Technical Lead, .NET & Cloud', 'Tech Lead senior, .NET & Cloud'),
    org: t('Bank of America, Chennai', 'Bank of America, Chennai'),
    text: t('C# and ASP.NET Core for 100K+ users. 40+ REST endpoints with OAuth 2.0, JWT and RBAC. Azure DevOps and Jenkins CI/CD cut the release cycle by 40%. Splunk dashboards cut incident response by 50%. Mentored 5+ engineers.',
            'C# et ASP.NET Core pour 100K+ utilisateurs. 40+ endpoints REST avec OAuth 2.0, JWT et RBAC. CI/CD Azure DevOps et Jenkins : cycle de livraison −40 %. Tableaux Splunk : réponse aux incidents −50 %. Mentorat de 5+ ingénieurs.') },
  { type: 'work net data', period: t('Jul 2019 – Feb 2022', 'juil. 2019 – févr. 2022'), role: t('Senior Associate, .NET & Data Engineering', 'Senior Associate, .NET & Data Engineering'),
    org: t('Cognizant, Chennai', 'Cognizant, Chennai'),
    text: t('ASP.NET MVC / Web API for banking and logistics clients. SSIS and SSRS ETL processing millions of records daily. Led a team of 6.',
            'ASP.NET MVC / Web API pour des clients banque et logistique. ETL SSIS et SSRS traitant des millions d’enregistrements par jour. Équipe de 6.') },
  { type: 'work net', period: t('Jul 2017 – Jul 2019', 'juil. 2017 – juil. 2019'), role: t('Senior Software Engineer, .NET & Data Integration', 'Ingénieur logiciel senior, .NET & intégration de données'),
    org: t('LTI Mindtree, Bangalore', 'LTI Mindtree, Bangalore'),
    text: t('Procube construction ERP (ASP.NET MVC, SQL Server) and SSIS ETL from 4+ sources.', 'ERP de construction Procube (ASP.NET MVC, SQL Server) et ETL SSIS depuis 4+ sources.') },
  { type: 'work net', period: t('May 2014 – Jul 2017', 'mai 2014 – juil. 2017'), role: t('Associate, .NET Developer', 'Associate, développeur .NET'),
    org: t('Cognizant, Chennai', 'Cognizant, Chennai'),
    text: t('Enterprise .NET applications (C#, ASP.NET MVC, Entity Framework) for banking and logistics clients.', 'Applications .NET d’entreprise (C#, ASP.NET MVC, Entity Framework) pour des clients banque et logistique.') },
];

export const education = [
  { type: 'edu data research', degree: t('M.Sc. Data Engineering & AI', 'Master Data Engineering & IA'), school: 'ESILV Paris', years: '2025–2026',
    text: t('Big data, machine learning, computer vision and applied AI. Thesis: SQL → NoSQL migration with GNNs.', 'Big data, machine learning, vision par ordinateur et IA appliquée. Mémoire : migration SQL → NoSQL par GNN.') },
  { type: 'edu', degree: t('MBA, International Business', 'MBA, commerce international'), school: 'Loyola College, Chennai', years: '2017–2019',
    text: t('Part-time, alongside engineering work.', 'À temps partiel, en parallèle du travail d’ingénieur.') },
  { type: 'edu', degree: t('B.Tech, Computer Science', 'B.Tech, informatique'), school: 'Dr. MGR University, Chennai', years: '2006–2010',
    text: t('8.3 CGPA.', 'Moyenne 8,3 / 10.') },
];

// Timeline bar (years 2014–2027)
export const timeline = [
  ['Cognizant', 2014.37, 2017.5], ['LTI Mindtree', 2017.5, 2019.5], ['Cognizant', 2019.5, 2022.1],
  ['Bank of America', 2022.1, 2025.7], ['ESILV', 2025.7, 2026.45], ['DVRC', 2026.45, 2027.0],
];

export const services = [
  ['server', t('.NET & API development', 'Développement .NET & API'), t('C#, ASP.NET Core, EF Core and SQL Server APIs secured with OAuth 2.0, JWT and RBAC.', 'API C#, ASP.NET Core, EF Core et SQL Server sécurisées par OAuth 2.0, JWT et RBAC.')],
  ['eye', t('Computer vision', 'Vision par ordinateur'), t('Object detection and tracking (RF-DETR, YOLO, ByteTrack), image classification and video search, served behind tested APIs.', 'Détection et suivi d’objets (RF-DETR, YOLO, ByteTrack), classification d’images et recherche vidéo, exposés via des API testées.')],
  ['flask', t('Applied AI research', 'Recherche appliquée en IA'), t('From a research question to experiments with held-out data, honest baselines and confidence ranges, then to a working prototype.', 'D’une question de recherche à des expériences sur données de test, avec références honnêtes et intervalles de confiance, puis à un prototype fonctionnel.')],
  ['cpu', t('AI backend', 'Backend IA'), t('FastAPI and PostgreSQL services that put models behind tested, traceable endpoints.', 'Services FastAPI et PostgreSQL qui exposent des modèles via des endpoints testés et traçables.')],
  ['bot', t('LLM & agentic apps', 'Applications LLM & agents'), t('Claude API, LangGraph, MCP and RAG, with cited facts and a human review step.', 'Claude API, LangGraph, MCP et RAG, avec faits cités et validation humaine.')],
  ['db', t('Data engineering', 'Ingénierie des données'), t('SSIS, SSRS, Spark and Kafka pipelines moving millions of records a day.', 'Pipelines SSIS, SSRS, Spark et Kafka traitant des millions d’enregistrements par jour.')],
  ['cloud', t('Cloud deployment', 'Déploiement cloud'), t('Azure, Docker and Vercel deployments across multiple environments.', 'Déploiements Azure, Docker et Vercel sur plusieurs environnements.')],
  ['branch', t('DevOps / CI/CD', 'DevOps / CI/CD'), t('Azure DevOps, Jenkins, SonarQube and GitHub Actions with blue/green releases.', 'Azure DevOps, Jenkins, SonarQube et GitHub Actions avec livraisons blue/green.')],
];

export const about = {
  p1: t('Banking taught me that software has to be traceable, tested and safe. I spent eight years building .NET backends at Bank of America, Cognizant and LTI Mindtree, where a wrong answer reaches real customers.',
        'La banque m’a appris qu’un logiciel doit être traçable, testé et sûr. J’ai passé huit ans à construire des backends .NET chez Bank of America, Cognizant et LTI Mindtree, où une erreur touche de vrais clients.'),
  p2: t('I bring the same standards to AI. My systems cite their facts, keep a person in the review loop, and report results against honest baselines. I am completing an M.Sc. in Data Engineering & AI at ESILV Paris and a research internship at DVRC on computer vision and GNNs for football tactics.',
        'J’applique les mêmes exigences à l’IA. Mes systèmes citent leurs sources, gardent une personne dans la boucle de validation et comparent leurs résultats à des références honnêtes. Je termine un Master Data Engineering & IA à l’ESILV Paris et un stage de recherche au DVRC sur la vision par ordinateur et les GNN appliqués à la tactique du football.'),
  languages: [[t('Tamil', 'Tamoul'), t('Native', 'Langue maternelle')], [t('English', 'Anglais'), 'C1'], [t('French', 'Français'), 'A2']],
  trust: [
    t('Led enterprise .NET delivery in high-pressure banking environments with ownership across APIs, SQL, CI/CD and production support.',
      'A piloté des livraisons .NET en environnement bancaire exigeant, avec la responsabilité des API, du SQL, de la CI/CD et du support de production.'),
    t('Combines backend discipline with data engineering and applied AI.', 'Allie la rigueur du backend à l’ingénierie des données et à l’IA appliquée.'),
    t('Understands legacy systems, modernises safely, and communicates across business and technical teams.', 'Comprend les systèmes existants, les modernise sans risque et communique avec les équipes métier comme techniques.'),
  ],
};

export const subjects = [
  t('Job opportunity — .NET engineer', 'Offre d’emploi — ingénieur .NET'),
  t('Job opportunity — AI / computer vision / data', 'Offre d’emploi — IA / vision / data'),
  t('Internship (stage)', 'Stage'),
  t('Freelance project', 'Projet freelance'),
  t('Other', 'Autre'),
];
