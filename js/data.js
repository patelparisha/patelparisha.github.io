// One source of truth for the SQL console and "Ask my portfolio".
// Every fact here is from Parisha's resume / profile. Edit here, not in the page scripts.
window.PP = {
  projects: [
    { id: 1, name: "Peas of Mind", topic: "RAG nutrition chatbot", course: "BA840 Data Ethics", team: 4,
      skills: "Python, RAG, FAISS, Hugging Face, LLM evaluation", result: "Answer correctness 33.3% -> 69.2%; hallucinations 66.7% -> 30.8%" },
    { id: 2, name: "RiskMonitor", topic: "Company financial-distress prediction app", course: "BA870 Financial Analytics", team: 3,
      skills: "Python, Streamlit, scikit-learn, WRDS, APIs", result: "Distress probability for any public company, explained with 8 indicators" },
    { id: 3, name: "Hospital length of stay", topic: "Supervised ML on 2.2M inpatient discharges", course: "BA810 Supervised ML", team: 4,
      skills: "Python, scikit-learn, LightGBM, Ensembles", result: "MAE 2.89 days, R2 0.50" },
    { id: 4, name: "Choice overload", topic: "Randomized restaurant-menu experiment", course: "BA830 Business Experimentation", team: 5,
      skills: "Experiment design, OLS, statsmodels", result: "12-option menu: +2.05 decision difficulty (p < 0.001), +30 pp indecision" },
    { id: 5, name: "Hollywood age gaps", topic: "Clustering 1,155 couples in 830 films", course: "BA820 Unsupervised ML", team: 4,
      skills: "KMeans, PCA, Hierarchical clustering, EDA", result: "Age gaps follow era, film and director patterns" },
    { id: 6, name: "Retail sales projection", topic: "Amazon e-commerce demand and stocking", course: "BA775 Analytics Toolbox", team: 6,
      skills: "SQL, BigQuery, Tableau", result: "~1.7x higher cancellation risk for expedited shipping" },
    { id: 7, name: "Semiconductor supply chains", topic: "Global trade-flow network analysis", course: "BA780 Data Analytics", team: 5,
      skills: "Python, pandas, NetworkX, Prophet", result: "Mapped dependencies and chokepoints with HHI" },
    { id: 8, name: "Campaign Management System", topic: "13-table relational database", course: "Database project", team: 1,
      skills: "MySQL, SQL", result: "5,000+ creator and campaign records; ROI reports" }
  ],
  skills: [
    ["Python", "programming"], ["SQL", "programming"], ["MySQL", "programming"], ["R", "programming"],
    ["BigQuery", "data"], ["Tableau", "bi"], ["Power BI", "bi"], ["DAX", "bi"], ["Excel", "bi"],
    ["Looker", "bi"], ["scikit-learn", "ml"], ["LightGBM", "ml"], ["pandas", "ml"], ["OpenCV", "ml"],
    ["RAG", "genai"], ["LLM evaluation", "genai"], ["Azure Databricks", "cloud"], ["Streamlit", "bi"],
    ["Git", "tools"], ["Zoho CRM", "tools"]
  ],
  experience: [
    { company: "Brightstar Lottery", role: "AI and Innovation Intern", city: "Providence, RI", start: "2026-06", finish: "2026-12" },
    { company: "RaptorXAI", role: "Freelance Web & Market Research Consultant", city: "Remote", start: "2025-12", finish: "2026-02" },
    { company: "WageIndicator Foundation", role: "Living Wages and Business Analytics Intern", city: "Amsterdam (Remote)", start: "2023-05", finish: "2023-07" },
    { company: "CultureX Entertainment", role: "Marketing and Distribution Intern", city: "Ahmedabad", start: "2022-12", finish: "2023-02" },
    { company: "CultureX Entertainment", role: "Business Development Intern", city: "Ahmedabad", start: "2022-07", finish: "2022-12" },
    { company: "Younity.In", role: "Business Development and Research Intern", city: "Delhi (Remote)", start: "2021-12", finish: "2022-01" }
  ],
  // "Ask my portfolio": answers only from here. No match -> it says it doesn't know.
  qa: [
    { k: ["power bi", "powerbi", "dax", "tableau", "dashboard", "bi"], a: "Yes. She built Tableau and Power BI (DAX) dashboards and regional salary guides across 15 countries for 10,000+ users at the WageIndicator Foundation, and two Tableau dashboards on Amazon e-commerce orders at BU." },
    { k: ["sql", "mysql", "database", "query", "bigquery"], a: "Yes, daily. She designed a 13-table MySQL database (5,000+ records) with joins, stored functions and ROI reports, and used BigQuery SQL for e-commerce demand analysis. Try the SQL console on this page." },
    { k: ["python", "pandas", "scikit", "sklearn", "lightgbm", "machine learning", "ml", "model"], a: "Yes. Python is her main language: a stacking ensemble predicting hospital length of stay (MAE 2.89 days on 2.2M discharges), clustering, forecasting with Prophet, and computer vision with OpenCV." },
    { k: ["rag", "llm", "genai", "generative", "chatbot", "hallucination", "ai"], a: "She built Peas of Mind, a RAG nutrition chatbot with abstention rules. RAG raised answer correctness from 33.3% to 69.2% and cut hallucinations from 66.7% to 30.8% versus an LLM-only baseline. At Brightstar she prototyped agentic AI workflows with human-in-the-loop review." },
    { k: ["computer vision", "opencv", "cnn", "image", "brightstar", "intern", "internship"], a: "As an AI and Innovation Intern at Brightstar Lottery (Jun–Dec 2026) she built computer vision pipelines with Python, OpenCV, OCR and homography, trained a CNN, and helped move processing to Azure Databricks, cutting latency from 30+ seconds to 3–4 seconds." },
    { k: ["experiment", "a/b", "ab test", "causal", "regression", "statistics", "stats"], a: "Yes. In a randomized experiment (n = 61), a 12-option menu raised decision difficulty by 2.05 points on a 7-point scale (p < 0.001), analysed with OLS and robust standard errors." },
    { k: ["degree", "education", "school", "university", "gpa", "masters", "graduate", "graduated"], a: "MS in Business Analytics, Boston University Questrom (December 2026, GPA 3.86). Before that: BBA (Honours) in Business Analytics, Ahmedabad University, and an Erasmus+ exchange semester at the University of Valladolid, Spain." },
    { k: ["looking", "role", "roles", "job", "open", "hire", "hiring", "available", "start"], a: "She's looking for full-time roles in data/BI analytics, business analytics and AI-focused analyst work, anywhere in the US, and can start in January 2027." },
    { k: ["contact", "email", "reach", "linkedin", "resume", "cv"], a: "Email pparisha456@gmail.com or connect on LinkedIn (linkedin.com/in/patelparisha). The résumé is one click away in the top bar." },
    { k: ["language", "languages", "spanish", "hindi", "gujarati"], a: "English, Hindi, Gujarati and Spanish." },
    { k: ["leadership", "lead", "led", "festival", "ambassador", "tutor"], a: "She led SICAFA, Ahmedabad University's international arts festival (~$120K budget, 60 volunteers, 15,000+ attendees), served as a Questrom Admissions Ambassador, and peer-tutored 60+ students." },
    { k: ["marketing", "crm", "campaign", "influencer", "roi"], a: "Before analytics she worked in marketing: campaign KPI dashboards that cut reporting errors by 25%, ROI monitoring, and an influencer CRM of 10,000+ contacts moved from Excel to Zoho CRM." },
    { k: ["oracle", "summit", "conference"], a: "She attended the Oracle Analytics and Data Summit 2026 on a student sponsorship and wrote about enterprise AI, model explainability and data architecture." }
  ]
};
