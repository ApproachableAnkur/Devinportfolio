/**
 * Central content file for the portfolio.
 * Update the values below to personalise the site — no component changes needed.
 * Text wrapped in [square brackets] is a placeholder that should be replaced.
 */

export const profile = {
  name: 'Ankur Gupta',
  firstName: 'Ankur',
  designation: 'QA Automation Engineer | Java | Playwright | AI',
  roles: ['QA Automation Engineer', 'Java Developer', 'Playwright Specialist', 'AI Automation Enthusiast'],
  intro:
    'I design and build reliable, scalable test automation that helps teams ship quality software with confidence. ' +
    'With a background in software development and QA automation, I combine Java, Selenium, Playwright and API testing ' +
    'with modern AI tooling such as LangChain4j, AI agents and MCP servers to make testing faster and smarter.',
  // Replace with your own photo by dropping it in /public (e.g. /profile.jpg) and updating this path.
  avatar: '/avatar.svg',
  avatarAlt: 'Illustrated avatar of Ankur Gupta',
  // Place your resume PDF in /public with this file name (or update the path).
  resumeUrl: '/Ankur_Gupta_Resume.pdf',
  resumeFileName: 'Ankur_Gupta_Resume.pdf',
  location: '[Your City, Country]',
};

export const socialLinks = {
  github: 'https://github.com/your-github-username',
  linkedin: 'https://www.linkedin.com/in/your-linkedin-username',
  email: 'your.email@example.com',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  paragraphs: [
    'I am a QA Automation Engineer with a strong foundation in software development. My development background helps me look at quality from an engineer\u2019s point of view \u2014 understanding how applications are built, where they are likely to break, and how automation can catch issues early in the delivery cycle.',
    'My core expertise is building maintainable UI and API automation frameworks using Java, Selenium, Playwright, TestNG and Maven, following design patterns such as the Page Object Model. I work with REST APIs, Postman, SQL databases and CI/CD tooling like Jenkins and Docker to integrate automated tests into the development pipeline.',
    'I am passionate about the intersection of AI and testing. I build AI-powered applications with Spring Boot and LangChain4j, experiment with AI agents and MCP servers, and create tools that help teams modernise their automation, such as converting Selenium code to Playwright.',
  ],
  highlights: [
    { label: 'Focus', value: 'Test Automation' },
    { label: 'Core Stack', value: 'Java + Playwright' },
    { label: 'Exploring', value: 'AI Agents & MCP' },
    { label: 'Experience', value: '[X]+ Years' },
  ],
};

/**
 * Icon keys map to icons in src/components/Skills.jsx (see `iconMap`).
 */
export const skillCategories = [
  {
    title: 'Programming',
    icon: 'code',
    skills: [
      { name: 'Java', icon: 'java' },
      { name: 'JavaScript', icon: 'javascript' },
    ],
  },
  {
    title: 'Automation',
    icon: 'robot',
    skills: [
      { name: 'Selenium', icon: 'selenium' },
      { name: 'Playwright', icon: 'playwright' },
    ],
  },
  {
    title: 'Backend',
    icon: 'server',
    skills: [
      { name: 'Spring Boot', icon: 'springboot' },
      { name: 'REST API', icon: 'api' },
    ],
  },
  {
    title: 'AI',
    icon: 'brain',
    skills: [
      { name: 'LangChain4j', icon: 'langchain' },
      { name: 'AI Agents', icon: 'agent' },
      { name: 'MCP Servers', icon: 'mcp' },
    ],
  },
  {
    title: 'Database',
    icon: 'database',
    skills: [
      { name: 'SQL', icon: 'sql' },
      { name: 'MySQL', icon: 'mysql' },
    ],
  },
  {
    title: 'Testing',
    icon: 'vial',
    skills: [
      { name: 'TestNG', icon: 'testng' },
      { name: 'API Testing', icon: 'apitesting' },
      { name: 'Postman', icon: 'postman' },
    ],
  },
  {
    title: 'Build Tools',
    icon: 'tools',
    skills: [{ name: 'Maven', icon: 'maven' }],
  },
  {
    title: 'DevOps',
    icon: 'cogs',
    skills: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Jenkins', icon: 'jenkins' },
    ],
  },
  {
    title: 'Version Control',
    icon: 'branch',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
    ],
  },
];

/**
 * Professional experience — replace every [placeholder] with your real details.
 * Add or remove items from `responsibilities` as needed.
 */
export const experience = [
  {
    company: 'Cognizant',
    role: '[Your Job Title]',
    duration: '[Start Month Year] \u2013 [End Month Year / Present]',
    location: '[Location]',
    responsibilities: [
      '[Add a key responsibility or project you worked on]',
      '[Add a key achievement, tool or technology you used]',
    ],
  },
  {
    company: 'FutureSoft India Pvt. Ltd.',
    role: '[Your Job Title]',
    duration: '[Start Month Year] \u2013 [End Month Year]',
    location: '[Location]',
    responsibilities: [
      '[Add a key responsibility or project you worked on]',
      '[Add a key achievement, tool or technology you used]',
    ],
  },
  {
    company: 'CCG Solutions Pvt. Ltd.',
    role: '[Your Job Title]',
    duration: '[Start Month Year] \u2013 [End Month Year]',
    location: '[Location]',
    responsibilities: [
      '[Add a key responsibility or project you worked on]',
      '[Add a key achievement, tool or technology you used]',
    ],
  },
  {
    company: 'HCL Technologies Ltd.',
    role: '[Your Job Title]',
    duration: '[Start Month Year] \u2013 [End Month Year]',
    location: '[Location]',
    responsibilities: [
      '[Add a key responsibility or project you worked on]',
      '[Add a key achievement, tool or technology you used]',
    ],
  },
  {
    company: 'Interra Systems Pvt. Ltd.',
    role: '[Your Job Title]',
    duration: '[Start Month Year] \u2013 [End Month Year]',
    location: '[Location]',
    responsibilities: [
      '[Add a key responsibility or project you worked on]',
      '[Add a key achievement, tool or technology you used]',
    ],
  },
];

/**
 * Projects — update `github` with your repository URLs.
 * Set `demo` to a live URL to show a "Live Demo" button (leave empty to hide it).
 */
export const projects = [
  {
    title: 'Selenium Automation Framework',
    icon: 'selenium',
    description:
      'A scalable UI test automation framework built with Java, Maven and TestNG following the Page Object Model design pattern for clean separation of test logic and page interactions.',
    features: ['Page Object Model design', 'TestNG test suites & assertions', 'Maven build & dependency management'],
    tech: ['Java', 'Selenium', 'TestNG', 'Maven', 'POM'],
    github: 'https://github.com/your-github-username/selenium-automation-framework',
    demo: '',
  },
  {
    title: 'Playwright Automation Framework',
    icon: 'playwright',
    description:
      'A modern end-to-end test automation framework using Playwright for Java, designed for fast, reliable cross-browser testing of web applications.',
    features: ['Playwright for Java', 'Cross-browser test execution', 'Reusable, maintainable test structure'],
    tech: ['Java', 'Playwright', 'Maven', 'TestNG'],
    github: 'https://github.com/your-github-username/playwright-automation-framework',
    demo: '',
  },
  {
    title: 'Spring Boot AI Agent',
    icon: 'agent',
    description:
      'An AI agent application built with Spring Boot and LangChain4j, powered by locally hosted large language models through Ollama.',
    features: ['LangChain4j integration', 'Local LLMs via Ollama', 'Spring Boot REST APIs'],
    tech: ['Java', 'Spring Boot', 'LangChain4j', 'Ollama', 'AI'],
    github: 'https://github.com/your-github-username/spring-boot-ai-agent',
    demo: '',
  },
  {
    title: 'Selenium to Playwright Code Converter',
    icon: 'convert',
    description:
      'A tool that helps teams migrate existing Selenium test code to Playwright, reducing the manual effort involved in modernising automation suites.',
    features: ['Selenium \u2192 Playwright migration', 'Speeds up framework modernisation', 'Reduces manual rewrite effort'],
    tech: ['Java', 'Selenium', 'Playwright', 'AI'],
    github: 'https://github.com/your-github-username/selenium-to-playwright-converter',
    demo: '',
  },
];
