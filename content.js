// YOUR CONTENT LIVES HERE. Edit this file, save, and refresh the website.
// Add a project by copying an existing object. Use a unique lowercase id.
// featured: true puts it in the project gallery. All projects appear in the list.
// Private/local projects use repository: null; no inaccessible source link is shown.
window.PORTFOLIO = {
  name: "Edward Lai",
  location: "Montréal, QC · Pine Brook, NJ",
  email: "edward.lai324@gmail.com",
  github: "https://github.com/EdwardLai32",
  linkedin: "https://www.linkedin.com/in/edward-c-lai/",
  resume: "assets/Edward-Lai-Resume.pdf",
  role: "Statistics at McGill University",
  intro: "At TD Insurance, I built a model that reduced manual claims reviews by 20%. At Dragonfly, I used SQL to analyze over 1.7 million delivery records and help managers plan routes and staffing.",
  about: [
    "I split my time between Montréal and Pine Brook, New Jersey. I’m completing a B.A. in Statistics with a Computer Science minor at McGill and expect to graduate in 2027.",
    "Games and music give me questions to work on. I’ve studied Steam reviews, tried to predict Rocket League match outcomes and built a playlist recommender. I like giving people a way to explore the results for themselves.",
    "I’ve also worked as a data analyst intern at TD Insurance and Dragonfly, using SQL, predictive models, and dashboards to answer questions about claims and delivery operations."
  ],
  education: {
    school: "McGill University",
    degree: "B.A. in Statistics",
    minor: "Minor in Computer Science",
    graduation: "Expected 2027",
    courses: "Probability · Statistics · Analysis · Statistical Computing"
  },
  skills: [
    { label: "Languages", items: ["Python", "SQL", "R", "Java", "C/C++"] },
    { label: "Modeling & analysis", items: ["PyTorch", "CUDA", "scikit-learn", "XGBoost", "Optuna", "pandas", "NumPy", "SHAP", "MLflow"] },
    { label: "Data & cloud", items: ["Databricks", "PySpark", "Spark SQL", "AWS S3", "Azure", "GCP"] },
    { label: "Visualization", items: ["Power BI", "Tableau", "Excel", "Streamlit"] }
  ],
  experience: [
    {
      company: "TD Insurance", role: "Data Analyst Intern", period: "May — Aug 2026", mark: "TD",
      summary: "Predictive modeling, automated data workflows, and insights for insurance teams.",
      points: ["Developed a predictive model to score and auto-adjust low-risk claims, reducing manual reviews by 20%.", "Automated Databricks jobs with Spark SQL across 2.2M+ records, saving 8+ hours of manual work each week.", "Built Power BI dashboards and delivered 15+ analytical insights to support business decisions."]
    },
    {
      company: "Dragonfly", role: "Data Analyst Intern", period: "Jan — Apr 2026", mark: "D",
      summary: "Operational analytics and statistical modeling for delivery performance.",
      points: ["Analyzed more than 1.7 million delivery records with SQL to support operational optimization.", "Applied statistical and AI modeling techniques to understand patterns and forecast delivery trends.", "Presented weekly findings to operations managers to inform routing and staffing decisions."]
    }
  ],
  projects: [
    {
      id: "game-sentiment", title: "Game Sentiment Intelligence", category: "AI & ML", featured: true,
      label: "Steam review sentiment and forecasting", visual: "sentiment", status: "Interactive study", access: "Public demo",
      description: "I analyzed 3,840 Steam reviews to see whether complaints in the text could improve next week’s recommendation forecast.",
      tags: ["Python", "PyTorch", "CUDA", "FastAPI"], repository: null,
      demo: "sentiment/", guide: "assets/Game-Sentiment-Guide.pdf",
      question: "When players recommend a game but complain about it, is that an early warning about future ratings?",
      approach: "I used RoBERTa to score whole reviews and individual phrases about nine topics. Each game has its own regression model that learns from past forecast errors. I compared it with a simple prediction based on the previous four weeks of ratings.",
      highlights: ["The model flagged negative language in 142 of 1,000 thumbs-up reviews for Counter-Strike 2.", "In that sample, reviewers with under 10 hours of play recommended the game 15.76 percentage points more often than those with at least 50 hours.", "Across 27 historical predictions, the text model showed small gains for two games and higher error for Dota 2. All three final predictions kept the ratings baseline."],
      note: "The public dashboard uses the three-game pilot and example reviews I scored on my GPU. The desktop version supports new Steam searches, GPU inference and weekly updates. These results describe sampled English reviews."
    },
    {
      id: "ai-data-modeler", title: "AI Data Modeler", category: "AI & ML", featured: true,
      label: "Automated tabular machine learning", visual: "modeler", status: "Active project", access: "Public source",
      description: "An agent-driven workspace that profiles datasets, builds ML pipelines, and explains the decisions along the way.",
      tags: ["Python", "scikit-learn", "Next.js"],
      repository: "https://github.com/EdwardLai32/AI-Data-Modeler",
      question: "How can we automate tabular modeling while keeping the decisions inspectable?",
      approach: "Specialist agents propose typed decisions while Python handles the measurements and model training. The pipeline covers data profiling, preparation, model comparison, optional tuning, evaluation, and reports. A Next.js dashboard exposes progress and recorded rationales; an offline rule engine also supports local analyses.",
      highlights: ["Fold-local preprocessing and group-aware validation help prevent data leakage.", "Run histories, bounded execution, and recoverable checkpoints make the analysis inspectable.", "Exportable reports connect recommendations to measured results."],
      note: "Tabular supervised learning is the main use case. Other task types depend on installed libraries and have different levels of support."
    },
    {
      id: "spotify-analyzer", title: "Spotify Playlist Analyzer", category: "AI & ML", featured: true,
      label: "Playlist recommendations and model evaluation", visual: "spotify", status: "Active project", access: "Public source",
      description: "Learning a listener’s music taste with calibrated predictions, recommendations, and a simulated A/B experiment.",
      tags: ["Python", "Streamlit", "Statistics"],
      repository: "https://github.com/EdwardLai32/spotify-playlist-analyzer",
      question: "Can a personalized model recommend songs better than a popularity baseline?",
      approach: "I framed playlist curation as binary classification, compared models with cross-validation, and calibrated the resulting probabilities. The project combines a reproducible synthetic benchmark with a real-playlist workflow and a Streamlit dashboard.",
      highlights: ["Synthetic benchmark ROC AUC of 0.759, with a 95% confidence interval of [0.733, 0.784].", "A simulated A/B test across 8,000 sessions showed an 87% relative improvement in add-rate over the popularity baseline.", "Bootstrap intervals, probability calibration, and ranking metrics make uncertainty visible."],
      image: "assets/spotify-roc.png", imageAlt: "ROC curve from the Spotify Playlist Analyzer synthetic benchmark",
      note: "Benchmark and A/B results are synthetic experiments, not measured production uplift. Real Spotify access and audio-feature coverage are limited by the connected services."
    },
    {
      id: "game-intelligence", title: "Game Intelligence", category: "AI & ML", featured: false,
      label: "Rocket League match analysis", visual: "game", status: "In development", access: "Local project",
      description: "Studying Rocket League match outcomes through behavioral features, explainable models, and temporal deep learning.",
      tags: ["PyTorch", "XGBoost", "SHAP"], repository: null,
      question: "How early can gameplay patterns help predict who wins?",
      approach: "The pipeline converts RLCS replay timeseries into game-, player-, and frame-level tables. Behavioral features capture movement, positioning, and boost usage. I compare feature-based models with MLP and LSTM models trained on sequences.",
      highlights: ["Analyzed 2,089 retained games from RLCS season 2025.", "On the held-out split, XGBoost reached 0.937 ROC AUC using the first 180 seconds plus the score at that cutoff.", "The LSTM reached 0.979 ROC AUC in the same first-180-seconds setting."],
      note: "Results describe the documented season split, not live match forecasting. Player embeddings, coaching, replay uploads, and cross-season studies remain planned."
    },
    {
      id: "margin", title: "Margin", category: "Software", featured: false,
      label: "Lecture recording and study notes", visual: "modeler", status: "Prototype", access: "Private source",
      description: "A local lecture companion for recording, transcription, study notes, and class materials.",
      tags: ["React", "Node.js", "Audio"], repository: null,
      question: "How can lecture recordings become useful study material without losing the original context?",
      approach: "Margin records audio in recoverable sections, combines transcripts with optional class materials, and produces structured study notes. Searchable transcripts, marked moments, and Markdown export support revisiting the material.",
      highlights: ["Local storage and retryable transcription preserve completed audio sections when requests fail.", "A built-in example makes the workflow explorable without an API key.", "Review questions and source-aware notes connect the summary back to lecture material."],
      note: "Private prototype. Real microphone and live AI verification are still required before relying on it for an entire class."
    },
    {
      id: "project-architect", title: "AI Project Architect", category: "AI & ML", featured: false,
      label: "Planning and running ML experiments", visual: "modeler", status: "Local v0.1", access: "Local project",
      description: "A multi-agent ML workflow that plans, trains, critiques, and explains model recommendations.",
      tags: ["LangGraph", "MLflow", "React"], repository: null,
      question: "Can a system turn a modeling objective into an auditable experiment loop?",
      approach: "An eight-agent workflow frames the problem, plans data preparation, trains models, tracks experiments, and critiques results through a bounded improvement loop. The local single-process version streams decisions to a React dashboard.",
      highlights: ["Trains real scikit-learn, XGBoost, and LightGBM models.", "Records experiments in an MLflow file store.", "Supports a mock provider for repeatable offline runs."],
      note: "The local v0.1 is implemented. The distributed architecture and isolated runner are roadmap items."
    },
    {
      id: "gpu-benchmark", title: "CPU / GPU Benchmark Lab", category: "Data", featured: false,
      label: "CPU and GPU performance comparisons", visual: "game", status: "Local project", access: "Local project",
      description: "A reproducible comparison of CPU and GPU performance across the machine learning workflow.",
      tags: ["CUDA", "PyTorch", "Python"], repository: null,
      question: "Where does a GPU actually make a machine learning workflow faster?",
      approach: "The benchmark generates a synthetic tabular dataset and times data loading, preprocessing, feature engineering, training, search, inference, and deep learning. It measures repeated runs and distinguishes device-resident inference from inference that includes transfer costs.",
      highlights: ["Uses the same workflow on both processors with configurable row counts and stages.", "Reports median timings after warmup.", "Marks unavailable GPU stages explicitly rather than substituting incomparable measurements."],
      note: "Performance depends on hardware, installed libraries, and dataset size; no universal speedup is claimed."
    },
    {
      id: "leetcode-companion", title: "LeetCode Companion", category: "Software", featured: false,
      label: "Coding practice and spaced review", visual: "modeler", status: "Active project", access: "Private source",
      description: "An offline coding practice workspace with subject guides, a scratchpad, and scheduled revisits.",
      tags: ["JavaScript", "Local storage", "Learning tools"], repository: null,
      question: "How can interview practice become a repeatable learning process?",
      approach: "The app guides practice through understanding, planning, coding, checking, and reflection. Saved attempts and a revisit queue make it easier to return to difficult concepts, while portable backups preserve notes and progress.",
      highlights: ["Includes 150 problem playbooks and 30 subject guides.", "Supports guided practice, mock sessions, and progressive hints.", "Works offline without a server; the scratchpad stores code but does not execute or judge it."],
      note: "The source repository is private. Optional online lookup and browser integrations require separate setup."
    },
    {
      id: "layoffs-analysis", title: "Global Layoffs Analysis", category: "Data", featured: false,
      label: "Data cleaning and analysis in SQL", visual: "game", status: "Portfolio project", access: "Public source",
      description: "A SQL project focused on cleaning and exploring global layoff data.",
      tags: ["SQL", "Data cleaning", "Analysis"],
      repository: "https://github.com/EdwardLai32/Global-Layoff-Data-Cleaning-and-Analysis",
      question: "How can a raw dataset be prepared for clearer, more reliable exploration?",
      approach: "This project brings data cleaning and exploratory analysis together in SQL. The repository contains the query work behind the analysis.",
      highlights: ["SQL-based preparation and exploration.", "A focused example of analytical work directly in the database."],
      note: "See the source repository for the analysis scripts."
    },
    {
      id: "amazon-scraper", title: "Amazon Price Tracker", category: "Data", featured: false,
      label: "Price history and email alerts", visual: "game", status: "Portfolio project", access: "Public source",
      description: "An automated price-tracking pipeline with historical datasets and email alerts.",
      tags: ["Python", "pandas", "BeautifulSoup"],
      repository: "https://github.com/EdwardLai32/Amazon-Web-Scraper",
      question: "Can a repeatable pipeline replace manual price monitoring?",
      approach: "The project extracts product prices, cleans and appends observations to CSV datasets, and uses email alerts to flag price drops. Modular processing supports monitoring multiple product categories.",
      highlights: ["Built time series with more than 300 price observations.", "Used pandas to clean and append historical records.", "Added email notifications for detected price drops."],
      note: "This is a portfolio project, not a publicly hosted monitoring service."
    }
  ]
};
