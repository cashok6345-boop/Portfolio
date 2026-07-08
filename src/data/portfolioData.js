export const kpis = [
  { value: 3, label: 'End-to-end projects' },
  { value: 10, label: 'Pages in flagship dashboard' },
  { value: '17000+', label: 'Records analyzed' },
]

export const stations = [
  { title: 'Source', caption: 'Raw operational data — PostgreSQL & Excel' },
  { title: 'Clean', caption: 'Scripted, validated, typed correctly — Python' },
  { title: 'Model', caption: 'Relationships & time intelligence — DAX, Date_Dim' },
  { title: 'Visualize', caption: 'Ten report pages — Power BI' },
  { title: 'Decide', caption: 'Predictive models & AI-generated insight' },
]

export const flagshipProject = {
  title: 'Indian Railways Analytics Suite',
  description:
    "A ten-page Power BI dashboard built on a realistic, fully-relational Indian Railways dataset: ten linked tables — Station, Train, Route, Passenger, Booking, Ticket, Revenue, Delay, Complaint, and Weather — each with 1,000 rows, plus a dedicated Date_Dim table for clean time intelligence. The dataset ships two ways: a multi-sheet Excel workbook for quick review, and a PostgreSQL script for the production data model, with incremental update logic so reloading data never overwrites what's already live.",
  tags: ['PostgreSQL', 'Python', 'Power BI', 'DAX', 'Power Query', 'Excel'],
  pages: [
    'Executive Overview',
    'Passenger Analytics',
    'Train Operations',
    'Revenue',
    'Delay Analysis',
    'Station Performance',
    'Booking Analytics',
    'Customer Satisfaction',
    'Predictive Analytics',
    'AI Insights',
  ],
  reportLink: '#',
  githubLink: '#',
}

export const otherProjects = [
  {
    title: 'Real Estate Market Trends Dashboard',
    tags: ['PostgreSQL', 'Power BI', 'DAX'],
    overview:
      'A multi-page dashboard tracking real estate performance across cities, property types, and agents — built on a Direct Query model so pricing and demand data stay current.',
    highlights: [
      'Direct Query data model with defined relationships for real-time reporting',
      'KPIs for Total Revenue, Avg. Property Price, Properties Sold, Price Growth %',
      'Validated every Power BI measure against SQL outputs before shipping',
    ],
    reportLink: '#',
    githubLink: '#',
  },
  {
    title: 'Cricket Performance Analysis',
    tags: ['Python', 'SQL', 'Power BI'],
    overview:
      'An end-to-end ranking system for 700+ international players across 6,700+ records, from Python feature engineering to a 5-page Power BI dashboard.',
    highlights: [
      'Weighted ranking model using custom metrics like Boundary Run % and Performance Tier',
      'Advanced SQL with CTEs, window functions, and subqueries',
      'Refresh-ready pipeline via Power Query, with drill-through and cross-filtering',
    ],
    reportLink: '#',
    githubLink: '#',
  },
]

export const skillCategories = [
  { label: 'Languages', items: ['Python', 'SQL'] },
  { label: 'Databases', items: ['MySQL', 'PostgreSQL'] },
  { label: 'Analytical & Visualization', items: ['Power BI', 'Tableau', 'Excel'] },
  { label: 'Data Governance & Quality', items: ['Data Analysis', 'ETL', 'Data Validation'] },
  { label: 'Libraries', items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn'] },
  { label: 'Tools & Platforms', items: ['Jupyter Notebook', 'Google Colab', 'GitHub'] },
]

export const experience = {
  date: 'Sept 2023 – Mar 2024 · Bengaluru, India',
  role: 'Software Developer Intern — OpenText',
  summary:
    'Worked as a Java developer for 6 months on enterprise content management software — building and testing features, debugging for reliability, and collaborating cross-functionally with MySQL and Git.',
}

export const education = {
  date: '2019 – 2023',
  degree: 'B.E., Computer Science — Jain University',
  detail: 'GPA: 7.9 / 10',
}

export const contact = {
  email: 'cashok6345@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ashok-chippe',
  linkedinLabel: 'linkedin.com/in/ashok-chippe',
  github: 'https://github.com/cashok6345-boop',
  githubLabel: 'https://github.com/cashok6345-boop',
  location: 'Bengaluru, India',
  languages: 'English · Telugu · Kannada · Hindi',
}
