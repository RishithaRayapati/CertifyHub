/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Course, Roadmap, Category, Testimonial } from './types';

export const CATEGORIES: Category[] = [
  { id: 'web-dev', name: 'Web Development', icon: 'Globe', description: 'HTML, CSS, JavaScript, React, Node.js, and Full-Stack development.' },
  { id: 'ai-ml', name: 'Artificial Intelligence & ML', icon: 'Brain', description: 'Neural networks, Deep learning, Python, TensorFlow, and Data Science.' },
  { id: 'cloud', name: 'Cloud Computing', icon: 'Cloud', description: 'AWS, Azure, Google Cloud Platform, and DevOps infrastructure.' },
  { id: 'cyber', name: 'Cyber Security', icon: 'Shield', description: 'Ethical hacking, network security, penetration testing, and digital forensics.' },
  { id: 'dsa', name: 'Data Structures & Algorithms', icon: 'Binary', description: 'Core computer science principles, problem-solving, and interview prep.' },
  { id: 'prog-langs', name: 'Programming Languages', icon: 'Code2', description: 'Python, Java, C++, and database queries with SQL.' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Siddharth Sharma',
    role: 'Computer Science Student, IIT Delhi',
    text: 'CertifyHub helped me find Google\'s Cloud Certification for absolutely free. The roadmap for DevOps was a game-changer for my placements!',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 't2',
    name: 'Aanya Iyer',
    role: 'Information Technology, VIT Chennai',
    text: 'The interactive Web Dev roadmap guided me from HTML to building a full-stack SaaS. Tracking my progress made it so much fun!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 't3',
    name: 'Rohit Verma',
    role: 'ECE Student, BITS Pilani',
    text: 'I loved the AI Learning Assistant! It solved my React debugging questions instantly and even generated customized study planners for me.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  },
];

export const COMPANY_PATHS = [
  {
    id: 'cp-google',
    company: 'Google',
    logo: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png',
    description: 'Pathways for Cloud Engineering, Android Dev, and AI Foundations.',
    courses: ['c2', 'c8', 'c14'],
  },
  {
    id: 'cp-microsoft',
    company: 'Microsoft',
    logo: 'https://cdn-icons-png.flaticon.com/512/732/732221.png',
    description: 'Pathways for Azure Fundamentals, C#/.NET, and Data Analysis.',
    courses: ['c3', 'c9'],
  },
  {
    id: 'cp-amazon',
    company: 'Amazon Web Services',
    logo: 'https://cdn-icons-png.flaticon.com/512/5968/5968771.png',
    description: 'Pathways for AWS Solutions Architect, Serverless, and Cloud Practitioner.',
    courses: ['c4', 'c10'],
  },
  {
    id: 'cp-ibm',
    company: 'IBM',
    logo: 'https://cdn-icons-png.flaticon.com/512/5968/5968812.png',
    description: 'Pathways for Cyber Security, Data Science, and Enterprise Design.',
    courses: ['c6', 'c12'],
  },
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Google Data Analytics Professional Certificate',
    platform: 'Coursera',
    platformLogo: 'https://img.icons8.com/color/48/coursera.png',
    category: 'ai-ml',
    level: 'Beginner',
    duration: '120 Hours',
    description: 'Gain in-demand skills that can lead to an entry-level job. Learn data cleaning, problem-solving, critical thinking, data ethics, and data visualization.',
    certificateAvailable: true,
    officialCourseURL: 'https://www.coursera.org/professional-certificates/google-data-analytics',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
    tags: ['Data Science', 'Python', 'SQL', 'Google'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c2',
    title: 'Google Cloud Computing Foundations',
    platform: 'Google',
    platformLogo: 'https://img.icons8.com/color/48/google-logo.png',
    category: 'cloud',
    level: 'Beginner',
    duration: '40 Hours',
    description: 'Learn Google Cloud infrastructure, compute services, security, network systems, database management, and serverless hosting options.',
    certificateAvailable: true,
    officialCourseURL: 'https://cloud.google.com/training',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80',
    tags: ['Cloud Computing', 'Google', 'DevOps'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c3',
    title: 'Microsoft Azure Fundamentals (AZ-900)',
    platform: 'Microsoft Learn',
    platformLogo: 'https://img.icons8.com/color/48/microsoft.png',
    category: 'cloud',
    level: 'Beginner',
    duration: '15 Hours',
    description: 'Prepare for Azure fundamentals exam. Learn basic concepts of cloud computing, Azure core services, security, governance, and SLA rules.',
    certificateAvailable: true,
    officialCourseURL: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    tags: ['Cloud Computing', 'Microsoft', 'SQL'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c4',
    title: 'AWS Cloud Practitioner Essentials',
    platform: 'AWS Skill Builder',
    platformLogo: 'https://img.icons8.com/color/48/amazon.png',
    category: 'cloud',
    level: 'Beginner',
    duration: '6 Hours',
    description: 'A detailed overview of cloud concepts, AWS services, security, architecture, pricing, and support. Highly recommended for cloud beginners.',
    certificateAvailable: true,
    officialCourseURL: 'https://aws.amazon.com/training/digital/aws-cloud-practitioner-essentials/',
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80',
    tags: ['Cloud Computing', 'AWS'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c5',
    title: 'Oracle Cloud Infrastructure Foundations Associate',
    platform: 'Oracle University',
    platformLogo: 'https://img.icons8.com/color/48/oracle.png',
    category: 'cloud',
    level: 'Beginner',
    duration: '12 Hours',
    description: 'Learn the foundational concepts of Cloud Infrastructure such as networking, computing, security, and storage on Oracle Cloud platform with free certification exam.',
    certificateAvailable: true,
    officialCourseURL: 'https://education.oracle.com/oracle-cloud-infrastructure-foundations-associate/',
    thumbnail: 'https://images.unsplash.com/photo-1484417894907-623942c8ea29?w=600&auto=format&fit=crop&q=80',
    tags: ['Cloud Computing', 'Oracle'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c6',
    title: 'IBM Cybersecurity Analyst Professional Certificate',
    platform: 'IBM SkillsBuild',
    platformLogo: 'https://img.icons8.com/color/48/ibm.png',
    category: 'cyber',
    level: 'Intermediate',
    duration: '90 Hours',
    description: 'Develop technical expertise in threat intelligence, incident response, network scanning, compliance, system vulnerabilities, and penetration testing.',
    certificateAvailable: true,
    officialCourseURL: 'https://skillsbuild.org/',
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&auto=format&fit=crop&q=80',
    tags: ['Cyber Security', 'IBM', 'Network'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c7',
    title: 'Introduction to Cybersecurity by Cisco',
    platform: 'Cisco Skills for All',
    platformLogo: 'https://img.icons8.com/color/48/cisco.png',
    category: 'cyber',
    level: 'Beginner',
    duration: '15 Hours',
    description: 'Learn the basics of computer security, exploring ways to secure network infrastructure, protect online privacy, and defend digital transactions.',
    certificateAvailable: true,
    officialCourseURL: 'https://skillsforall.com/course/introduction-to-cybersecurity',
    thumbnail: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80',
    tags: ['Cyber Security', 'Cisco'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c8',
    title: 'Google Android Basics in Kotlin',
    platform: 'Google',
    platformLogo: 'https://img.icons8.com/color/48/google-logo.png',
    category: 'web-dev',
    level: 'Beginner',
    duration: '35 Hours',
    description: 'Build simple Android apps in Kotlin. Design screen layouts, connect button clicks, store structured data, and display list items.',
    certificateAvailable: true,
    officialCourseURL: 'https://developer.android.com/courses/android-basics-kotlin/course',
    thumbnail: 'https://images.unsplash.com/photo-1610433572201-110753c6cff9?w=600&auto=format&fit=crop&q=80',
    tags: ['Android Development', 'Google', 'Kotlin'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c9',
    title: 'Foundational C# with freeCodeCamp',
    platform: 'freeCodeCamp',
    platformLogo: 'https://img.icons8.com/ios-filled/50/000000/freecodecamp.png',
    category: 'prog-langs',
    level: 'Beginner',
    duration: '35 Hours',
    description: 'A completely free C# certification path created in collaboration with Microsoft. Gain deep insights into writing C# syntax, loops, and objects.',
    certificateAvailable: true,
    officialCourseURL: 'https://www.freecodecamp.org/learn/foundational-c-sharp-with-microsoft/',
    thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=80',
    tags: ['C++', 'Microsoft', 'freeCodeCamp'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c10',
    title: 'Scientific Computing with Python',
    platform: 'freeCodeCamp',
    platformLogo: 'https://img.icons8.com/ios-filled/50/000000/freecodecamp.png',
    category: 'prog-langs',
    level: 'Beginner',
    duration: '300 Hours',
    description: 'Learn Python fundamentals, data structures, algorithms, network operations, web scraping, object-oriented concepts, and complete 5 projects.',
    certificateAvailable: true,
    officialCourseURL: 'https://www.freecodecamp.org/learn/scientific-computing-with-python/',
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80',
    tags: ['Python', 'DSA', 'freeCodeCamp'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c11',
    title: 'Intro to Machine Learning by Kaggle',
    platform: 'Kaggle Learn',
    platformLogo: 'https://img.icons8.com/external-tal-revivo-color-tal-revivo/24/000000/external-kaggle-an-online-community-of-data-scientists-and-machine-learning-practitioners-logo-color-tal-revivo.png',
    category: 'ai-ml',
    level: 'Beginner',
    duration: '3 Hours',
    description: 'Learn the core ideas of machine learning. Implement your first random forest, decision trees, and model optimization metrics in Python.',
    certificateAvailable: true,
    officialCourseURL: 'https://www.kaggle.com/learn/intro-to-machine-learning',
    thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&auto=format&fit=crop&q=80',
    tags: ['Machine Learning', 'Python', 'Data Science', 'AI'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c12',
    title: 'NPTEL Programming in Java',
    platform: 'NPTEL',
    platformLogo: 'https://img.icons8.com/color/48/university.png',
    category: 'prog-langs',
    level: 'Intermediate',
    duration: '40 Hours',
    description: 'A comprehensive college-level course covering OOP concepts, exception handling, multithreading, Applets, swing UI, database connectivity in Java.',
    certificateAvailable: true,
    officialCourseURL: 'https://nptel.ac.in/',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
    tags: ['Java', 'SQL', 'DSA'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c13',
    title: 'SQL (Basic) Skills Certification',
    platform: 'HackerRank',
    platformLogo: 'https://img.icons8.com/external-tal-revivo-color-tal-revivo/24/000000/external-hackerrank-is-a-technology-company-that-focuses-on-competitive-programming-logo-color-tal-revivo.png',
    category: 'prog-langs',
    level: 'Beginner',
    duration: '2 Hours',
    description: 'Pass the standardized HackerRank SQL test. Covers database queries, joins, aggregates, subqueries, and table grouping logic.',
    certificateAvailable: true,
    officialCourseURL: 'https://www.hackerrank.com/certificates/sql-basic',
    thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&auto=format&fit=crop&q=80',
    tags: ['SQL', 'HackerRank'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c14',
    title: 'Responsive Web Design Certification',
    platform: 'freeCodeCamp',
    platformLogo: 'https://img.icons8.com/ios-filled/50/000000/freecodecamp.png',
    category: 'web-dev',
    level: 'Beginner',
    duration: '300 Hours',
    description: 'Learn the languages that developers use to build web pages: HTML (Hypertext Markup Language) and CSS (Cascading Style Sheets). Build projects from scratch.',
    certificateAvailable: true,
    officialCourseURL: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=80',
    tags: ['JavaScript', 'React', 'freeCodeCamp'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c15',
    title: 'Coursera Frontend Developer Capstone',
    platform: 'Coursera',
    platformLogo: 'https://img.icons8.com/color/48/coursera.png',
    category: 'web-dev',
    level: 'Advanced',
    duration: '25 Hours',
    description: 'Synthesize HTML, CSS, JavaScript, React, and UX best practices to build a professional, responsive portfolio website with custom assets.',
    certificateAvailable: true,
    officialCourseURL: 'https://www.coursera.org/learn/meta-front-end-developer-capstone',
    thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&auto=format&fit=crop&q=80',
    tags: ['React', 'JavaScript', 'Node.js'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

export const ROADMAPS: Roadmap[] = [
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    description: 'Learn problem-solving, analysis, sorting, trees, and dynamic programming.',
    estimatedDuration: '12 Weeks',
    nodes: [
      { id: 'dsa-1', label: 'Asymptotic Analysis', description: 'Time & Space complexity (Big O, Omega, Theta notations)', type: 'topic' },
      { id: 'dsa-2', label: 'Basic Arrays & Lists', description: 'Vectors, Singly and Doubly Linked Lists and pointers', type: 'topic', parentId: 'dsa-1' },
      { id: 'dsa-3', label: 'Stacks & Queues', description: 'LIFO & FIFO structures, circular buffers, and usage', type: 'topic', parentId: 'dsa-2' },
      { id: 'dsa-4', label: 'Sorting & Searching', description: 'Binary Search, Quick Sort, Merge Sort, and Heap Sort', type: 'topic', parentId: 'dsa-3' },
      { id: 'dsa-5', label: 'Trees & Heaps', description: 'Binary Search Trees (BST), AVL, Heap operations', type: 'topic', parentId: 'dsa-4' },
      { id: 'dsa-6', label: 'Graphs', description: 'Representation, BFS, DFS, Dijkstra, and Minimum Spanning Trees', type: 'topic', parentId: 'dsa-5' },
      { id: 'dsa-7', label: 'Dynamic Programming', description: 'Memoization, tabulation, knapsack, and sequence matching', type: 'topic', parentId: 'dsa-6' },
      { id: 'dsa-cert', label: 'DSA Milestone Check', description: 'Solve 100 questions on HackerRank or LeetCode', type: 'milestone', parentId: 'dsa-7' }
    ]
  },
  {
    id: 'c-prog',
    title: 'C Programming',
    description: 'Master systems programming, pointers, structures, and memory allocation.',
    estimatedDuration: '6 Weeks',
    nodes: [
      { id: 'c-1', label: 'Basic Syntax', description: 'Variables, data types, operators, and loops', type: 'topic' },
      { id: 'c-2', label: 'Functions & Arrays', description: 'Pass by value/reference, array pointers', type: 'topic', parentId: 'c-1' },
      { id: 'c-3', label: 'Pointers & Addresses', description: 'De-referencing, pointer arithmetic, void pointers', type: 'topic', parentId: 'c-2' },
      { id: 'c-4', label: 'Dynamic Memory', description: 'malloc, calloc, realloc, and free', type: 'topic', parentId: 'c-3' },
      { id: 'c-5', label: 'Structures & Unions', description: 'Custom composite data types, padding, bit fields', type: 'topic', parentId: 'c-4' },
      { id: 'c-6', label: 'File Handling', description: 'Standard I/O stream reading and writing binary files', type: 'topic', parentId: 'c-5' }
    ]
  },
  {
    id: 'cpp',
    title: 'C++',
    description: 'OOP concepts, STL, memory management, and modern C++ templates.',
    estimatedDuration: '8 Weeks',
    nodes: [
      { id: 'cpp-1', label: 'OOP Foundations', description: 'Classes, objects, inheritance, and polymorphism', type: 'topic' },
      { id: 'cpp-2', label: 'References & Pointers', description: 'Smart pointers (unique_ptr, shared_ptr) and RAII', type: 'topic', parentId: 'cpp-1' },
      { id: 'cpp-3', label: 'Standard Template Library (STL)', description: 'Vectors, Maps, Sets, Algorithms, and Iterators', type: 'topic', parentId: 'cpp-2' },
      { id: 'cpp-4', label: 'Templates & Generic Programming', description: 'Class and function templates, metaprogramming', type: 'topic', parentId: 'cpp-3' },
      { id: 'cpp-5', label: 'Modern C++ Features', description: 'Move semantics, lambda expressions, auto type inference', type: 'topic', parentId: 'cpp-4' }
    ]
  },
  {
    id: 'java',
    title: 'Java',
    description: 'Learn robust Object Oriented programming, Multithreading, JVM and Streams.',
    estimatedDuration: '8 Weeks',
    nodes: [
      { id: 'jv-1', label: 'Java Basics & OOP', description: 'Classes, interfaces, encapsulation, abstract classes', type: 'topic' },
      { id: 'jv-2', label: 'Collections Framework', description: 'ArrayList, HashMap, LinkedList, and Set APIs', type: 'topic', parentId: 'jv-1' },
      { id: 'jv-3', label: 'Exception Handling', description: 'Try-catch blocks, custom throwables, resources safety', type: 'topic', parentId: 'jv-2' },
      { id: 'jv-4', label: 'Multithreading & Concurrency', description: 'Threads, ExecutorService, locks, and synchronization', type: 'topic', parentId: 'jv-3' },
      { id: 'jv-5', label: 'Java Streams & Lambdas', description: 'Functional interfaces, map-filter-reduce operations', type: 'topic', parentId: 'jv-4' }
    ]
  },
  {
    id: 'python',
    title: 'Python',
    description: 'From scripting basics to data manipulation, notebooks, and automation.',
    estimatedDuration: '6 Weeks',
    nodes: [
      { id: 'py-1', label: 'Python Essentials', description: 'Data structures (tuples, lists, dictionaries), functions', type: 'topic' },
      { id: 'py-2', label: 'File & Web I/O', description: 'JSON handling, APIs, and file streams', type: 'topic', parentId: 'py-1' },
      { id: 'py-3', label: 'Object Oriented Python', description: 'Classes, decorators, dunder methods, generators', type: 'topic', parentId: 'py-2' },
      { id: 'py-4', label: 'Data Libraries', description: 'Introduction to NumPy, Pandas, and Matplotlib', type: 'topic', parentId: 'py-3' }
    ]
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Learn modern HTML5, CSS3, ES6 JavaScript, and responsive layout guidelines.',
    estimatedDuration: '8 Weeks',
    nodes: [
      { id: 'wd-1', label: 'HTML5 & Semantic Web', description: 'Document structures, accessibility, forms', type: 'topic' },
      { id: 'wd-2', label: 'CSS3 & Responsive Design', description: 'Flexbox, Grid, Media Queries, Tailwind CSS rules', type: 'topic', parentId: 'wd-1' },
      { id: 'wd-3', label: 'JavaScript ES6+', description: 'Promises, Async/Await, Dom Manipulation, modules', type: 'topic', parentId: 'wd-2' },
      { id: 'wd-4', label: 'Git & Terminal', description: 'Branching, merging, repository commits', type: 'topic', parentId: 'wd-3' }
    ]
  },
  {
    id: 'react',
    title: 'React',
    description: 'Modern hooks, state management, router setup, and motion designs.',
    estimatedDuration: '6 Weeks',
    nodes: [
      { id: 're-1', label: 'JSX & Component State', description: 'Props, useState, and component styling', type: 'topic' },
      { id: 're-2', label: 'Side Effects & useEffect', description: 'Component lifecycle, fetching, dependency arrays', type: 'topic', parentId: 're-1' },
      { id: 're-3', label: 'State Managers', description: 'Context API, Redux Toolkit, or Zustand', type: 'topic', parentId: 're-2' },
      { id: 're-4', label: 'React Routing', description: 'SPA Client routing with React Router DOM', type: 'topic', parentId: 're-3' }
    ]
  },
  {
    id: 'node-js',
    title: 'Node.js',
    description: 'Asynchronous event loops, REST APIs, modules, and express routing.',
    estimatedDuration: '6 Weeks',
    nodes: [
      { id: 'nd-1', label: 'Event Loop & Node Architecture', description: 'Non-blocking I/O, event emitters, file systems', type: 'topic' },
      { id: 'nd-2', label: 'Express.js Core', description: 'Middlewares, request routing, responses, and static file serving', type: 'topic', parentId: 'nd-1' },
      { id: 'nd-3', label: 'REST API Design', description: 'HTTP verbs, status codes, request validations', type: 'topic', parentId: 'nd-2' },
      { id: 'nd-4', label: 'Security & Auth', description: 'Helmet, CORS configuration, and token-based guards', type: 'topic', parentId: 'nd-3' }
    ]
  },
  {
    id: 'full-stack',
    title: 'Full Stack Development',
    description: 'Connect frontend clients with backend databases and deploy in production.',
    estimatedDuration: '12 Weeks',
    nodes: [
      { id: 'fs-1', label: 'Client Server Integration', description: 'API requests, JWT headers, CORS configurations', type: 'topic' },
      { id: 'fs-2', label: 'Relational Database Integrations', description: 'PostgreSQL, schemas, ORM (Drizzle/Prisma) setups', type: 'topic', parentId: 'fs-1' },
      { id: 'fs-3', label: 'Durable NoSQL DBs', description: 'MongoDB or Cloud Firestore operations', type: 'topic', parentId: 'fs-2' },
      { id: 'fs-4', label: 'Deployment & CI/CD', description: 'Containerization, Cloud Run, serverless hosting strategies', type: 'topic', parentId: 'fs-3' }
    ]
  },
  {
    id: 'data-science',
    title: 'Data Science',
    description: 'Learn statistical analysis, predictive algorithms, Pandas, and charts.',
    estimatedDuration: '10 Weeks',
    nodes: [
      { id: 'ds-1', label: 'Statistics & Math', description: 'Probability, distributions, linear algebra, calculus', type: 'topic' },
      { id: 'ds-2', label: 'Data Cleaning & Wrangling', description: 'Handling nulls, merging DataFrames with Pandas', type: 'topic', parentId: 'ds-1' },
      { id: 'ds-3', label: 'Exploratory Data Analysis (EDA)', description: 'Plotting correlations, scatter grids, boxplots', type: 'topic', parentId: 'ds-2' },
      { id: 'ds-4', label: 'Statistical Modeling', description: 'Hypothesis testing, ANOVA, linear regressions', type: 'topic', parentId: 'ds-3' }
    ]
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    description: 'Understand search trees, heuristic rules, logical agents, and prompt structures.',
    estimatedDuration: '10 Weeks',
    nodes: [
      { id: 'ai-1', label: 'Heuristic Search', description: 'A* search, minimax algorithms, game trees', type: 'topic' },
      { id: 'ai-2', label: 'Knowledge Representation', description: 'Propositional logic, rule engines', type: 'topic', parentId: 'ai-1' },
      { id: 'ai-3', label: 'Probabilistic AI', description: 'Bayesian networks, Markov chains, uncertainty', type: 'topic', parentId: 'ai-2' },
      { id: 'ai-4', label: 'LLM Foundations', description: 'Tokenization, transformers, prompt engineering, fine-tuning', type: 'topic', parentId: 'ai-3' }
    ]
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    description: 'Train supervised and unsupervised models with Scikit-Learn and PyTorch.',
    estimatedDuration: '10 Weeks',
    nodes: [
      { id: 'ml-1', label: 'Supervised Learning', description: 'Regression, Decision Trees, SVM, Random Forests', type: 'topic' },
      { id: 'ml-2', label: 'Unsupervised Learning', description: 'K-Means, PCA dimensional reduction, clustering', type: 'topic', parentId: 'ml-1' },
      { id: 'ml-3', label: 'Neural Networks', description: 'Perceptrons, backpropagation, and PyTorch tensors', type: 'topic', parentId: 'ml-2' },
      { id: 'ml-4', label: 'Deep Architectures', description: 'CNNs for vision, RNNs/LSTMs for sequences', type: 'topic', parentId: 'ml-3' }
    ]
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    description: 'AWS, Azure, cloud IAM, subnets, database servers, and serverless computing.',
    estimatedDuration: '8 Weeks',
    nodes: [
      { id: 'cc-1', label: 'Virtual Networks', description: 'VPCs, subnets, route tables, and gateways', type: 'topic' },
      { id: 'cc-2', label: 'Compute Instances', description: 'EC2, VMs, container setups, storage volumes', type: 'topic', parentId: 'cc-1' },
      { id: 'cc-3', label: 'IAM & Security', description: 'Users, roles, resource-level access keys', type: 'topic', parentId: 'cc-2' },
      { id: 'cc-4', label: 'Serverless Architectures', description: 'Lambda, DynamoDB, API Gateways', type: 'topic', parentId: 'cc-3' }
    ]
  },
  {
    id: 'devops',
    title: 'DevOps',
    description: 'Docker containers, GitHub Actions, Kubernetes clusters, and monitoring.',
    estimatedDuration: '10 Weeks',
    nodes: [
      { id: 'do-1', label: 'Containerization', description: 'Dockerfiles, multi-stage builds, and Compose configurations', type: 'topic' },
      { id: 'do-2', label: 'CI/CD Pipelines', description: 'GitHub Actions, automated tests, deployment scripts', type: 'topic', parentId: 'do-1' },
      { id: 'do-3', label: 'Infrastructure as Code (IaC)', description: 'Terraform modules, state files, declarations', type: 'topic', parentId: 'do-2' },
      { id: 'do-4', label: 'Orchestration', description: 'Kubernetes pods, services, ingress, Helm charts', type: 'topic', parentId: 'do-3' }
    ]
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security',
    description: 'Network scanning, cryptology, SQL injections, OWASP, and digital forensics.',
    estimatedDuration: '10 Weeks',
    nodes: [
      { id: 'cs-1', label: 'Network Defenses', description: 'Firewalls, VPN protocols, IDS/IPS scanners', type: 'topic' },
      { id: 'cs-2', label: 'Cryptography Foundations', description: 'AES, RSA, hashing, SSL handshake audits', type: 'topic', parentId: 'cs-1' },
      { id: 'cs-3', label: 'OWASP Top 10 vulnerabilities', description: 'SQL injection, XSS, broken access controls', type: 'topic', parentId: 'cs-2' },
      { id: 'cs-4', label: 'Vulnerability Analysis', description: 'Nmap, Wireshark, Metasploit penetration audits', type: 'topic', parentId: 'cs-3' }
    ]
  },
  {
    id: 'sql',
    title: 'SQL',
    description: 'Table schemas, relations, transactions, indexing, and advanced query joins.',
    estimatedDuration: '6 Weeks',
    nodes: [
      { id: 'sq-1', label: 'DML & Queries', description: 'SELECT, WHERE, GROUP BY, aggregations, aliases', type: 'topic' },
      { id: 'sq-2', label: 'Table Joins', description: 'Inner, Left, Right, Outer joins, relational foreign keys', type: 'topic', parentId: 'sq-1' },
      { id: 'sq-3', label: 'Transactions & ACID', description: 'Commit, rollback, isolations, transaction blocks', type: 'topic', parentId: 'sq-2' },
      { id: 'sq-4', label: 'Indexing & Performance', description: 'B-Trees, execution planners, vacuum tables', type: 'topic', parentId: 'sq-3' }
    ]
  },
  {
    id: 'android-dev',
    title: 'Android Development',
    description: 'Build native phone and tablet applications using Kotlin and Jetpack Compose.',
    estimatedDuration: '8 Weeks',
    nodes: [
      { id: 'ad-1', label: 'Kotlin Fundamentals', description: 'Syntaxes, null safety, coroutines, collections', type: 'topic' },
      { id: 'ad-2', label: 'Jetpack Compose UI', description: 'Declarative layout composables, modifiers, states', type: 'topic', parentId: 'ad-1' },
      { id: 'ad-3', label: 'Architecture & State', description: 'ViewModels, Flow, LiveData, Room storage integrations', type: 'topic', parentId: 'ad-2' },
      { id: 'ad-4', label: 'Networking in Android', description: 'Retrofit APIs, JSON deserializers, background workers', type: 'topic', parentId: 'ad-3' }
    ]
  }
];

// Rich, pre-configured data details for nodes
export const NODE_DETAILS: {
  [nodeId: string]: {
    recommendedCerts: string[];
    practiceLinks: { label: string; url: string }[];
    documentation: { label: string; url: string }[];
    miniProjects: { title: string; description: string }[];
    majorProjects: { title: string; description: string }[];
    youtubePlaylists: { title: string; url: string }[];
  }
} = {
  'dsa-1': {
    recommendedCerts: ['c10', 'c12'],
    practiceLinks: [
      { label: 'LeetCode Big-O Card', url: 'https://leetcode.com/explore/interview/card/cheatsheets/' },
      { label: 'HackerRank Complexity Challenges', url: 'https://www.hackerrank.com/' }
    ],
    documentation: [
      { label: 'MDN Data Structures & Algorithms', url: 'https://developer.mozilla.org/en-US/docs/Glossary/Algorithm' },
      { label: 'Big-O Cheat Sheet', url: 'https://www.bigocheatsheet.com/' }
    ],
    miniProjects: [
      { title: 'Time Analysis Graph', description: 'Write functions to compute fibonacci (iterative vs recursive) and plot executing duration.' }
    ],
    majorProjects: [
      { title: 'Benchmark Framework', description: 'Develop a framework to automate worst-case, average-case runtime graphs for multiple sorting files.' }
    ],
    youtubePlaylists: [
      { title: 'Abdul Bari - Analysis of Algorithms', url: 'https://www.youtube.com/watch?v=0IAPZzGSbME&list=PLDN4rrl48XkpZurWyqW15IeLDVGDgUT7X' }
    ]
  },
  'dsa-2': {
    recommendedCerts: ['c9', 'c10'],
    practiceLinks: [
      { label: 'LeetCode Linked List Card', url: 'https://leetcode.com/tag/linked-list/' }
    ],
    documentation: [
      { label: 'C++ Vector Documentation', url: 'https://en.cppreference.com/w/cpp/container/vector' }
    ],
    miniProjects: [
      { title: 'Singly Linked List Implementation', description: 'Implement pointer-based list insertion, deletion, and reverse.' }
    ],
    majorProjects: [
      { title: 'LRU Cache Emulator', description: 'Create a Least Recently Used Cache utilizing a doubly linked list and a hash map for O(1) performance.' }
    ],
    youtubePlaylists: [
      { title: 'Jenny\'s Lectures - Arrays & Lists', url: 'https://www.youtube.com/watch?v=H7vMshmN-0E' }
    ]
  },
  'wd-1': {
    recommendedCerts: ['c14'],
    practiceLinks: [
      { label: 'freeCodeCamp HTML Exercises', url: 'https://www.freecodecamp.org/' }
    ],
    documentation: [
      { label: 'MDN Web Docs: Semantic HTML', url: 'https://developer.mozilla.org/en-US/docs/Glossary/Semantics' }
    ],
    miniProjects: [
      { title: 'Semantic Survey Page', description: 'Create a responsive registration form utilizing only valid semantic HTML5 forms.' }
    ],
    majorProjects: [
      { title: 'WCAG Accessible Landing Page', description: 'Develop a fully responsive product landing page compliant with WCAG accessibility contrast and aria labels.' }
    ],
    youtubePlaylists: [
      { title: 'SuperSimpleDev HTML/CSS Tutorial', url: 'https://www.youtube.com/watch?v=G3e-cpL7ofc' }
    ]
  }
};

// Generates fallback configurations for empty nodes
export function getNodeDetails(nodeId: string, nodeLabel: string) {
  if (NODE_DETAILS[nodeId]) {
    return NODE_DETAILS[nodeId];
  }
  
  // Generic high-quality defaults for 17 roadmaps so every node has rich information
  return {
    recommendedCerts: [],
    practiceLinks: [
      { label: `Practice ${nodeLabel} on HackerRank`, url: 'https://www.hackerrank.com/' },
      { label: `Coding Exercises for ${nodeLabel}`, url: 'https://leetcode.com/' }
    ],
    documentation: [
      { label: `${nodeLabel} Official Tutorial`, url: 'https://developer.mozilla.org/' },
      { label: `Wikipedia Reference: ${nodeLabel}`, url: `https://en.wikipedia.org/wiki/${encodeURIComponent(nodeLabel)}` }
    ],
    miniProjects: [
      { title: `${nodeLabel} Shell/Console Script`, description: `Write a simple, high-performance module to implement, test, and demonstrate ${nodeLabel} structures.` }
    ],
    majorProjects: [
      { title: `Robust ${nodeLabel} Manager App`, description: `Create an enterprise application integrating database stores, clean routing, and interactive visualization dashboard for ${nodeLabel}.` }
    ],
    youtubePlaylists: [
      { title: `FreeCodeCamp ${nodeLabel} Deep Dive`, url: 'https://www.youtube.com/results?search_query=freecodecamp+' + encodeURIComponent(nodeLabel) }
    ]
  };
}
