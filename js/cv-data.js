/* Default academic CV content for the CV builder.
   Section types:
     paragraph – free text
     entries   – title / date / organisation / location + bullet points
     list      – one item per line (**bold** and *italic* allowed)
*/
window.CV_DEFAULT = {
  header: {
    name: "Abrar Hayat Nadim",
    contact1: "Petaling Jaya, Selangor, Malaysia | +60 14-327 5794",
    contact2: "abrarnadim247@gmail.com | abrarhayatnadim.github.io | linkedin.com/in/abrarhayatnadim"
  },
  sections: [
    { id: "interests", title: "Research Interests", type: "paragraph", include: true,
      text: "Computational pathology and AI \"virtual markers\" for immunohistochemistry; speech recognition for low-resource languages and narrow-band telephone audio; conversational AI and agentic automation; graph-based link analysis and time-series analysis of social and call data; anomaly and fraud detection in imbalanced financial data; robotic and intelligent process automation, process mining and intelligent document processing." },

    { id: "education", title: "Education", type: "entries", include: true, items: [
      { title: "B.Sc. in Engineering, Computer Science and Engineering", date: "2018",
        org: "University of Chittagong", location: "Chattogram, Bangladesh",
        bullets: ["CGPA: 3.24 / 4.00"] }
    ]},

    { id: "publications", title: "Publications", type: "list", include: true, lines: [
      "[1] **A. H. Nadim**, I. M. Sayem, A. Mutsuddy, and M. S. Chowdhury, \"Analysis of Machine Learning Techniques for Credit Card Fraud Detection,\" in *Proc. 2019 International Conference on Machine Learning and Data Engineering (iCMLDE)*, Taipei, Taiwan, Dec. 2019, pp. 42–47. IEEE. DOI: 10.1109/iCMLDE49015.2019.00019"
    ]},

    { id: "research", title: "Research Experience", type: "entries", include: true, items: [
      { title: "Research Assistant: CHL vs. NLPHL using GATA3", date: "Ongoing",
        org: "Department of Pathology, Bangladesh Medical University (BMU)", location: "Dhaka, Bangladesh",
        bullets: [
          "*An AI \"virtual marker\" for Hodgkin lymphoma subtyping.*",
          "Led the quantitative analysis of an MD thesis study separating classical Hodgkin lymphoma from NLPHL by GATA3 immunohistochemistry (53 cases), and built an ML classifier on GATA3 and clinicopathologic features.",
          "Extending it into an AI virtual marker that aims to reach the same distinction from slide images."
        ] },
      { title: "Bangla Speech Recognition for Low-Bandwidth Phone Calls", date: "2021 – 2023",
        org: "Technometrics (applied research in industry)", location: "Dhaka, Bangladesh",
        bullets: [
          "*Speech recognition where both the language and the channel are low-resource.*",
          "Built a Bangla ASR system for 8 kHz telephone audio, on a dataset I recorded on keypad phones (.wav).",
          "Fed its transcripts into keyword flagging and link analysis, so phone calls became searchable evidence."
        ] },
      { title: "Speech-Driven IVR with Agentic Ticket Automation", date: "2021 – 2023",
        org: "Technometrics, for an internet service provider", location: "Dhaka, Bangladesh",
        bullets: [
          "*From keypad menus to an IVR that listens and acts.*",
          "Callers describe their problem by voice instead of pressing keys; an agent transcribes FreePBX call recordings (.wav) and opens support tickets automatically."
        ] },
      { title: "Link and Time-Series Analysis for Law Enforcement", date: "2021 – 2023",
        org: "Technometrics", location: "Dhaka, Bangladesh",
        bullets: [
          "*From a viral post to the person of interest behind it.*",
          "Linked people across Facebook comments, call records and ID records in IBM i2 Analyst's Notebook, and built Kibana dashboards to find who made a post go viral.",
          "2026 open rebuild on synthetic data (6 sources, 1,131 records): finds the viral trigger (36 replies in an hour) and a hidden handler, with 0 false flags among 430 comments and a median alert time of 4 minutes."
        ] },
      { title: "Machine Learning for Credit Card Fraud Detection", date: "2019",
        org: "Dept. of Computer Science and Engineering, University of Chittagong", location: "Chattogram, Bangladesh",
        bullets: [
          "*Why accuracy misleads on imbalanced data.*",
          "Compared LR, RF, DT and SVM with sampling on 284,807 transactions (0.17% fraud); first-author IEEE paper.",
          "2026 re-evaluation on time-ordered data: a model 97% precise on balanced data is 8% precise on real traffic; a random forest trained on the real imbalance catches 57 of 75 frauds with 11 false alarms."
        ] }
    ]},

    { id: "professional", title: "Professional Experience", type: "entries", include: true, items: [
      { title: "Senior RPA Developer", date: "Sep 2023 – Present",
        org: "Reliable Business Technologies Sdn Bhd", location: "Kuala Lumpur, Malaysia",
        bullets: [
          "Automated Order-to-Cash and B2B billing pipelines, integrating UiPath with Microsoft Dynamics 365 for invoice extraction, payment execution, and general-ledger entries.",
          "Built bots for competitor price retrieval to support price-match decisions, purchase-order creation, and voucher tracking.",
          "Developed HR automation that matches leave documents to employee records and streamlines onboarding; built internal ticketing, ERP error-tracking, and internal audit tools."
        ] },
      { title: "Senior RPA Developer and Business Analyst", date: "Oct 2020 – Aug 2023",
        org: "Technometrics", location: "Dhaka, Bangladesh",
        bullets: [
          "Implemented automated End-of-Day and Beginning-of-Day processing for Mutual Trust Bank IT operations across all branches, cutting processing time by over 80%.",
          "Automated extraction and mapping of patient invoice data into PACS diagnostic imaging systems for hospital clients.",
          "Led reconciliation automation for insurance claims and premium audits (70% less manual effort) and ERP invoice and order processing for garment manufacturers.",
          "Built interactive ELK (Kibana) dashboards from scraped data for link analysis to uncover connections between parties, alongside IBM i2.",
          "Translated business requirements into technical designs as the liaison between business teams and developers."
        ] },
      { title: "Web Developer", date: "Apr 2018 – Oct 2020",
        org: "Ranx (Startup)", location: "Dhaka, Bangladesh",
        bullets: [
          "Built dynamic websites and internal dashboards with PHP, JavaScript, and SQL.",
          "Developed web-scraping bots (PHP/XPath, Selenium, Python) to collect publicly available data, deployed as distributed workers across multiple virtual machines."
        ] }
    ]},

    { id: "projects", title: "Selected Automation Projects (RPA and Intelligent Automation)", type: "list", include: true, lines: [
      "*Enterprise processes as research data: what is worth automating, and how to measure it.*",
      "**End-to-End Invoice Automation.** Extracted, validated, and processed over 64,000 trade and non-trade invoices per month with UiPath and Dynamics 365, reducing manual effort by about 95%.",
      "**Financial Reconciliation Automation (Retail).** Integrated bank statements, POS data, card-processor data, and ERP records into an automated reconciliation pipeline (UiPath, SQL, PDF extraction), reducing reconciliation from hours to minutes.",
      "**Purchase Order and Approval Automation.** Automated PO creation from SharePoint to Dynamics 365 with real-time inventory updates, reducing overstock and stockout issues by 30–40%; cut non-trade invoice approval cycle time by 60–70%.",
      "**Internal Audit and Compliance Portal.** Built a portal with UiPath, Node.js, Express.js, MySQL, and REST APIs to automate audit remediation and customer-service workflows across 55 outlets.",
      "**CapEx and Asset Approval Workflow.** Designed multi-level approval routing with validation and audit logging, reducing approval cycle time by 50%.",
      "**Banking and Insurance Reconciliation.** Automated End-of-Day and Beginning-of-Day processing across all branches of Mutual Trust Bank (over 80% faster) and insurance claims and premium reconciliation (70% less manual effort)."
    ]},

    { id: "teaching", title: "Teaching and Mentoring", type: "list", include: true, lines: [
      "**Private Tutor**, Bangladesh. Provided one-on-one private tuition to students."
    ]},

    { id: "skills", title: "Skills", type: "list", include: true, lines: [
      "**Programming:** Python, C#, VB.NET, JavaScript (Node.js, Express.js), PHP, SQL",
      "**Machine Learning:** Logistic Regression, Random Forest, Decision Trees, SVM, imbalanced-data sampling, model evaluation",
      "**Speech and Conversational AI:** Bangla ASR, narrow-band (8 kHz) telephone audio, speech-to-text pipelines, voice IVR, FreePBX call recordings, agentic ticket automation",
      "**Graph and Data Engineering:** link analysis, entity resolution, time-series burst detection, data ingestion pipelines, CI/CD (GitHub Actions)",
      "**Automation and Document AI:** UiPath (Orchestrator, Document Understanding), Power Automate, OCR, Excel VBA, REST APIs, Selenium",
      "**Data and Visualization:** MySQL, Microsoft SQL Server, Power BI, Power Query, ELK Stack (Kibana), IBM i2",
      "**Enterprise Systems:** Microsoft Dynamics 365, Oracle ERP, SAP",
      "**Practices:** Agile, JIRA, requirements analysis, process documentation (PDD, SDD)"
    ]},

    { id: "languages", title: "Languages and Test Scores", type: "list", include: true, lines: [
      "**English:** Fluent. IELTS Academic (Dec 2026): Overall 7.0 (CEFR C1); Listening 6.5, Reading 7.5, Writing 6.5, Speaking 8.0",
      "**Bengali:** Native"
    ]},

    { id: "references", title: "References", type: "paragraph", include: true,
      text: "Available upon request." }
  ]
};

/* Presets: research-interest wording, section order and which sections are on. */
window.CV_PRESETS = {
  standard: {
    label: "Standard",
    file: "Abrar_Hayat_Nadim_Academic_CV",
    interests: null,
    order: ["interests", "education", "publications", "research", "professional", "projects", "teaching", "skills", "languages", "references"],
    off: []
  },
  biomedical: {
    label: "Biomedical",
    file: "Abrar_Hayat_Nadim_CV_Biomedical",
    interests: "Computational pathology and medical image analysis; AI virtual markers that predict immunohistochemistry from slide images; machine learning on small, expert-labelled clinical datasets; quantitative immunohistochemistry; reliable and explainable clinical AI and its integration into hospital workflows; learning from imbalanced data.",
    order: ["interests", "education", "research", "publications", "professional", "skills", "projects", "teaching", "languages", "references"],
    off: ["projects"]
  },
  cs: {
    label: "Computer Science",
    file: "Abrar_Hayat_Nadim_CV_Computer_Science",
    interests: "Speech recognition for low-resource languages and narrow-band telephone audio; conversational AI and agentic automation; graph-based link analysis and time-series analysis; learning from imbalanced and limited labels; anomaly and fraud detection; medical image analysis and AI virtual markers as an application domain.",
    order: ["interests", "education", "publications", "research", "professional", "projects", "skills", "teaching", "languages", "references"],
    off: []
  },
  is: {
    label: "IS / Business",
    file: "Abrar_Hayat_Nadim_CV_Information_Systems",
    interests: "Robotic process automation (RPA) and intelligent process automation; business process mining on ERP event logs; finance process automation (Order-to-Cash, Procure-to-Pay, reconciliation); operational efficiency and controls in accounting and audit; anomaly and fraud detection in financial process data.",
    order: ["interests", "education", "professional", "projects", "research", "publications", "skills", "teaching", "languages", "references"],
    off: []
  }
};
