/**
 * Central content file for the portfolio.
 * Update the values below to personalise the site — no component changes needed.
 * Text wrapped in [square brackets] is a placeholder that should be replaced.
 */

export const profile = {
  name: 'Ankur Gupta',
  firstName: 'Ankur',
  designation: 'QA Automation Engineer | Java | Playwright | AI',
  roles: ['QA Automation Engineer', 'Java Developer', 'AI Test Automation', 'MCP Server Developer'],
  intro:
    'Results-driven Software Engineer with 5+ years of experience across Java development, DevOps and Quality Engineering. ' +
    'I design scalable test automation frameworks with Selenium, Playwright and AI-powered testing platforms, ' +
    'and build Model Context Protocol (MCP) servers for intelligent, AI-driven automation.',
  // To change the photo, drop a new image in /public and update this path.
  avatar: '/profile.jpg',
  avatarAlt: 'Photo of Ankur Gupta',
  // Place your resume PDF in /public with this file name (or update the path).
  resumeUrl: '/Ankur_Gupta_Resume.pdf',
  resumeFileName: 'Ankur_Gupta_Resume.pdf',
  location: 'Noida, India',
};

export const socialLinks = {
  github: 'https://github.com/ApproachableAnkur',
  linkedin: 'https://www.linkedin.com/in/ankur-gupta-6a170a1a2',
  email: 'ankur.p.gupta1989@gmail.com',
  phone: '+91-9719033449',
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
    'I am a results-driven Software Engineer with 5+ years of experience across Java development, DevOps and Quality Engineering. My journey started in Java and DevOps \u2014 building backend services with Spring Boot, containerising applications with Docker and Kubernetes, and setting up CI/CD pipelines with Jenkins \u2014 which gives me an engineer\u2019s view of where software is likely to break.',
    'Today I work as an Automation Quality Engineer, designing scalable test automation frameworks using Selenium WebDriver with Java and AI-powered testing platforms such as Mabl and Katalon Studio. I support CI/CD pipelines for automated test execution and have hands-on experience in UI automation, API validation, defect analysis and Agile testing practices.',
    'I also develop and maintain Model Context Protocol (MCP) servers to enable AI integrations and intelligent automation workflows. I am passionate about cloud-native technologies, intelligent test automation and building reliable, high-quality software through modern engineering practices.',
  ],
  highlights: [
    { label: 'Experience', value: '5+ Years' },
    { label: 'Core Stack', value: 'Java + Selenium' },
    { label: 'AI Testing', value: 'Mabl, Katalon & MCP' },
    { label: 'Certified', value: 'AWS Cloud Practitioner' },
  ],
};

export const education = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Hari Institute of Management, Saharanpur',
    duration: '08/2017 \u2013 12/2020',
  },
];

export const certifications = [
  {
    name: 'AWS Certified Cloud Practitioner (CLF-C02)',
    issuer: 'Amazon Web Services',
    duration: '06/2025 \u2013 Present',
  },
];

export const languages = ['English (Fluent)', 'Hindi (Fluent)'];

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
      { name: 'Mabl AI', icon: 'agent' },
      { name: 'Katalon Studio', icon: 'vial' },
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
      { name: 'Kubernetes', icon: 'kubernetes' },
      { name: 'Jenkins', icon: 'jenkins' },
      { name: 'CI/CD', icon: 'cogs' },
    ],
  },
  {
    title: 'Cloud',
    icon: 'cloud',
    skills: [{ name: 'AWS', icon: 'aws' }],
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
 * Professional experience (most recent first).
 * Replace any [placeholder] with your real details.
 */
export const experience = [
  {
    company: 'Cognizant',
    role: '[Your Job Title]',
    duration: '[Start Month Year] \u2013 [End Month Year / Present]',
    location: '[Location]',
    project: '',
    tech: [],
    responsibilities: [
      '[Add a key responsibility or project you worked on]',
      '[Add a key achievement, tool or technology you used]',
    ],
  },
  {
    company: 'FutureSoft India Pvt. Ltd.',
    role: 'Testing & Quality Executive',
    duration: 'Sep 2025 \u2013 Present',
    location: '',
    project: 'AI-Driven Test Automation Platform',
    tech: ['Java', 'Selenium WebDriver', 'Mabl AI', 'Katalon Studio', 'Git', 'Jenkins', 'SQL', 'MCP Servers'],
    responsibilities: [
      'Developed and maintained automated test scripts using Selenium WebDriver with Java for web application testing.',
      'Designed AI-powered automation workflows using Mabl and Katalon Studio to improve regression testing efficiency.',
      'Supported CI/CD pipelines for automated test execution and collaborated with development teams to ensure software quality.',
      'Developed and maintained Model Context Protocol (MCP) servers to enable AI integrations and intelligent automation workflows.',
      'Gained hands-on experience in UI automation, API validation, defect analysis and Agile testing practices.',
    ],
  },
  {
    company: 'CCG Solutions Pvt. Ltd.',
    role: 'Software Engineer',
    duration: 'Apr 2025 \u2013 Sep 2025',
    location: '',
    project: 'Containerized Web Application Deployment (Role: DevOps Engineer)',
    tech: ['Docker', 'Kubernetes', 'Git'],
    responsibilities: [
      'Deployed a web application using Docker and Kubernetes, creating Dockerfiles and Kubernetes manifests for scalable orchestration.',
      'Supported CI/CD setup to automate builds and deployments.',
      'Gained hands-on experience in container lifecycle management and performance monitoring.',
    ],
  },
  {
    company: 'HCL Technologies Ltd.',
    role: 'Software Engineer',
    duration: 'May 2022 \u2013 Apr 2024',
    location: '',
    project: 'Online Task Manager (Role: Java & DevOps Engineer)',
    tech: ['Java', 'Spring Boot', 'Docker', 'Kubernetes', 'Git', 'Jenkins'],
    responsibilities: [
      'Developed backend services using Java and Spring Boot.',
      'Containerized the application with Docker for deployment on Kubernetes.',
      'Assisted in setting up CI/CD pipelines using Jenkins and managed source control with Git.',
      'Collaborated across teams to ensure smooth integration and scalable deployment.',
    ],
  },
  {
    company: 'Interra Systems Pvt. Ltd.',
    role: 'Trainee \u2013 Java & DevOps Engineer',
    duration: 'Mar 2021 \u2013 Mar 2022',
    location: '',
    project: 'Baton OrionOTT Quality Control System',
    tech: ['Java', 'Bootstrap', 'SQL', 'Shell Scripts', 'Docker'],
    responsibilities: [
      'Assisted in developing a media quality control system for OTT platforms using Java and SQL.',
      'Supported report generation for video/audio streaming quality.',
      'Wrote basic shell scripts for automation and helped containerize the application using Docker for streamlined deployment and testing.',
    ],
  },
];

/**
 * Projects — `github` points to the GitHub profile; replace with each repository URL once published.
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
    github: 'https://github.com/ApproachableAnkur',
    demo: '',
  },
  {
    title: 'Playwright Automation Framework',
    icon: 'playwright',
    description:
      'A modern end-to-end test automation framework using Playwright for Java, designed for fast, reliable cross-browser testing of web applications.',
    features: ['Playwright for Java', 'Cross-browser test execution', 'Reusable, maintainable test structure'],
    tech: ['Java', 'Playwright', 'Maven', 'TestNG'],
    github: 'https://github.com/ApproachableAnkur',
    demo: '',
  },
  {
    title: 'Spring Boot AI Agent',
    icon: 'agent',
    description:
      'An AI agent application built with Spring Boot and LangChain4j, powered by locally hosted large language models through Ollama.',
    features: ['LangChain4j integration', 'Local LLMs via Ollama', 'Spring Boot REST APIs'],
    tech: ['Java', 'Spring Boot', 'LangChain4j', 'Ollama', 'AI'],
    github: 'https://github.com/ApproachableAnkur',
    demo: '',
  },
  {
    title: 'Selenium to Playwright Code Converter',
    icon: 'convert',
    description:
      'A tool that helps teams migrate existing Selenium test code to Playwright, reducing the manual effort involved in modernising automation suites.',
    features: ['Selenium \u2192 Playwright migration', 'Speeds up framework modernisation', 'Reduces manual rewrite effort'],
    tech: ['Java', 'Selenium', 'Playwright', 'AI'],
    github: 'https://github.com/ApproachableAnkur',
    demo: '',
  },
];
