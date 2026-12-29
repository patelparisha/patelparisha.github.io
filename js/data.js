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
    { k: ["degree", "education", "school", "university", "gpa", "masters", "graduate", "graduated", "study", "studied", "college", "qualification"], a: "MS in Business Analytics, Boston University Questrom (December 2026, GPA 3.86). Before that: BBA (Honours) in Business Analytics, Ahmedabad University, and an Erasmus+ exchange semester at the University of Valladolid, Spain." },
    { k: ["looking", "role", "roles", "job", "open", "hire", "hiring", "available", "start"], a: "She's looking for full-time roles in data/BI analytics, business analytics and AI-focused analyst work, anywhere in the US, and can start in January 2027." },
    { k: ["contact", "email", "reach", "linkedin", "resume", "cv"], a: "Email pparisha456@gmail.com or connect on LinkedIn (linkedin.com/in/patelparisha). The résumé is one click away in the top bar." },
    { k: ["language", "languages", "spanish", "hindi", "gujarati"], a: "English, Hindi, Gujarati and Spanish." },
    { k: ["leadership", "leader", "lead", "led", "initiative", "festival", "ambassador", "tutor"], a: "She led SICAFA, Ahmedabad University's international arts festival (~$120K budget, 60 volunteers, 15,000+ attendees), served as a Questrom Admissions Ambassador, and peer-tutored 60+ students." },
    { k: ["marketing", "crm", "campaign", "influencer", "roi"], a: "Before analytics she worked in marketing: campaign KPI dashboards that cut reporting errors by 25%, ROI monitoring, and an influencer CRM of 10,000+ contacts moved from Excel to Zoho CRM." },
    { k: ["oracle", "summit", "conference"], a: "She attended the Oracle Analytics and Data Summit 2026 on a student sponsorship and wrote about enterprise AI, model explainability and data architecture." }
    ,
    // How she works (every answer points to something real)
    { k: ["hardworking", "hard working", "hard worker", "work ethic", "dedicated", "diligent", "committed", "motivated", "driven", "reliable", "dependable", "consistent", "work hard"], a: "Yes, and the record shows it. She earned a 3.86 GPA in BU's MS in Business Analytics while working as an AI and Innovation Intern at Brightstar Lottery. Before that she balanced her BBA with internships, peer-tutoring 60+ students and leading a festival for 15,000+ attendees." },
    { k: ["social", "friendly", "outgoing", "extrovert", "people person", "personality", "team player", "teamwork", "team work", "collaborate", "collaborative", "work with others", "get along", "colleague", "coworker", "nice", "fun to work"], a: "Very much so. Almost every project here was built in a team of 3 to 6. She represents the MSBA program to prospective students as an Admissions Ambassador, led 60 volunteers for SICAFA, and has worked with teams in India, the Netherlands and the US. She also speaks four languages, which helps." },
    { k: ["communicat", "present", "presentation", "explain", "storytell", "story", "stakeholder", "non technical", "nontechnical", "writing", "public speak", "articulate"], a: "Strong. She turns analysis into decisions people can act on. Every project here ends in a presentation or paper. Her salary guides at WageIndicator reached 10,000+ users, and she wrote onboarding recommendations for leadership at Younity.In." },
    { k: ["adaptable", "flexible", "international", "abroad", "culture", "cultural", "diverse", "diversity", "new environment", "relocate", "relocation", "move", "travel"], a: "She has lived and studied in three countries (India, Spain on an Erasmus+ scholarship, and the US), so new places and new teams are familiar ground. She's open to roles anywhere in the US." },
    { k: ["problem solv", "problem solver", "analytical", "critical think", "creative", "creativity", "innovative", "innovation", "smart", "think", "logical"], a: "Her projects are about finding the real question. One example: the chatbot didn't just need better answers, it needed to know when not to answer. Another: the Brightstar pipeline only became usable after the move to Azure Databricks cut latency from 30+ seconds to 3–4 seconds." },
    { k: ["fast learner", "quick learner", "learn", "learner", "curious", "curiosity", "self taught", "pick up", "upskill", "grow"], a: "She learns by building. She earned the Google Analytics certification, did DataCamp courses in Python and Git, and applied computer vision (OpenCV, OCR, homography) in a live internship. Right now she's studying how to evaluate agentic AI systems." },
    { k: ["pressure", "deadline", "deadlines", "stress", "multitask", "multitasking", "organized", "organised", "time management", "busy", "juggle", "prioritize"], a: "She has handled a lot at once: running SICAFA (~$120K budget, 60 volunteers, 15,000+ attendees) while studying, and finishing her MS alongside a six-month AI internship." },
    { k: ["detail", "detail oriented", "accuracy", "accurate", "quality", "careful", "thorough", "precise", "meticulous"], a: "She cares about getting it right. Her campaign KPI dashboards cut reporting errors by 25%. At Brightstar she benchmarked the pipeline on 50K+ real-world captures. And she tests AI on adversarial (red-team) prompts, not just easy ones." },
    { k: ["why hire", "hire her", "why should", "strength", "strengths", "good fit", "fit", "stand out", "unique", "different", "best", "value", "bring", "offer"], a: "She bridges business and tech. She has a BBA and an MS in Business Analytics, hands-on machine learning and generative-AI work, and the SQL, dashboards and storytelling to make the results usable. She's also honest about uncertainty, which matters when AI is involved." },
    { k: ["hobby", "hobbies", "fun", "free time", "spare time", "interest", "interests", "outside work", "weekend", "passion", "enjoy", "like to do"], a: "Outside work you'll find her at a game with friends, dressed up for a festive night, or exploring Boston. She also led an international arts festival back home and once built a digital exhibition on Lionel Messi. The Life section has photos." },
    { k: ["where", "located", "location", "based", "live", "city", "remote", "hybrid", "onsite", "on site"], a: "She's based in Boston, MA and open to roles anywhere in the US." },
    { k: ["visa", "sponsor", "sponsorship", "salary", "pay", "compensation", "expect", "age", "old", "married", "religion"], a: "That's a conversation Parisha is happy to have directly. Email her at pparisha456@gmail.com." },
    { k: ["who", "about", "tell me", "introduce", "summary", "overview", "background", "herself", "parisha"], a: "Parisha Patel is a Boston University MS in Business Analytics graduate (Dec 2026, GPA 3.86). She works where business, data and AI meet: SQL and dashboards, machine-learning models, and RAG systems built to be trustworthy. Most recently she was an AI and Innovation Intern at Brightstar Lottery." },
    { k: ["experience", "years", "worked", "work history", "previous", "past", "background", "career"], a: "She has held six internships and roles since 2021, at Brightstar Lottery (AI and Innovation, Jun–Dec 2026), RaptorXAI, the WageIndicator Foundation, CultureX Entertainment (twice) and Younity.In. The Path section has the full timeline." },
    { k: ["excel", "vba", "spreadsheet", "pivot"], a: "Yes: Excel and VBA, including an Excel CRM of 10,000+ influencers that she later moved to Zoho CRM." },
    { k: ["cloud", "azure", "databricks", "aws", "gcp", "google cloud", "etl", "pipeline"], a: "She has hands-on Azure Databricks work from Brightstar (an Android-to-cloud pipeline that cut latency from 30+ seconds to 3–4 seconds), plus Google Cloud and AWS foundations and ETL pipelines." },
    { k: ["forecast", "forecasting", "prophet", "time series", "predict", "prediction"], a: "Yes: Prophet forecasting in the semiconductor trade project, demand and stocking analysis for retail, and supervised prediction of hospital length of stay (MAE 2.89 days)." }
  ]
};
