export const profile = {
  email: "mazakir.tech@gmail.com",
  github: "https://github.com/malik-mazakirtech",
  linkedin: "https://www.linkedin.com/in/muhammad-abdullah-zakir-969123427/",
};

export const projects = [
  {
    name: "AutoDeployOps",
    field: "Software & DevOps",
    color: "#eea24f",
    art: "orbit",
    intro:
      "Making a local deployment pipeline visible to a first-time developer.",
    summary:
      "For my final-year project I am building a dashboard that takes a repository or ZIP and lets a learner follow the build, test and deployment stages. The stack runs locally on Windows with WSL2 and Docker Compose.",
    detail:
      "I worked on deployment status, worker recovery and webhook validation. End-to-end Jenkins execution and Kubernetes deployment are still being tested.",
    tools: ["React", "Docker", "PostgreSQL", "Jenkins"],
  },
  {
    name: "Order Patterns",
    field: "Data analytics",
    color: "#b8cedb",
    art: "wave",
    intro:
      "An exploration of 1,200 orders, from messy records to buying patterns.",
    summary:
      "During my DecodeLabs internship I cleaned the order data, handled missing coupon codes and removed duplicates. I then compared products, payment methods and referral sources.",
    detail:
      "The average order value was 1,053.97. Printers led unit sales and Instagram was the leading referral source. An interquartile-range check flagged eight outliers for review.",
    tools: ["Python", "pandas", "Matplotlib", "Excel"],
  },
  {
    name: "Passenger Signals",
    field: "Machine learning",
    color: "#be9be8",
    art: "signal",
    intro: "Comparing the signals behind airline passenger satisfaction.",
    summary:
      "I explored a passenger satisfaction dataset, compared classification models and used SHAP to examine the features behind predictions.",
    detail:
      "The workflow brought together imbalance handling with SMOTE, gradient boosting and a feed-forward neural network. I also explored voting and stacking to compare ensemble approaches.",
    tools: ["scikit-learn", "XGBoost", "CatBoost", "SHAP"],
  },
  {
    name: "Sales in SQL",
    field: "Data analytics",
    color: "#a6c6a2",
    art: "columns",
    intro: "Turning order records into repeatable sales reports.",
    summary:
      "I loaded e-commerce order records into SQLite and used Python to run queries for monthly revenue, product totals and customer rankings.",
    detail:
      "Filtering by payment method and order status let me answer narrower questions without rebuilding the report from scratch.",
    tools: ["SQL", "SQLite", "Python"],
  },
];

export const education = [
  {
    title: "BS Computer Science",
    place: "KITAAS College · Affiliated with GCU Faisalabad",
    when: "In progress",
    logos: ["kitaas", "gcuf"],
  },
  {
    title: "Intermediate in Computer Science",
    place: "Aspire College, Phoolnagar",
    when: "2023",
    logos: ["aspire"],
  },
  {
    title: "Matriculation",
    place: "Allama Iqbal High School, Phoolnagar",
    when: "2021",
    logos: ["iqbal"],
  },
];
export const skills = [
  ["Development", "React, JavaScript, HTML, CSS, Bootstrap, Python, C and C++"],
  ["Data & AI", "SQL, pandas, NumPy, Matplotlib, scikit-learn and SHAP"],
  ["DevOps", "Docker, Git, Jenkins, PostgreSQL, Prometheus and Grafana"],
];
