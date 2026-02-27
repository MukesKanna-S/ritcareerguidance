import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding...')

  // --- Courses ---
  const courses = [
    {
      title: "Docker & Kubernetes Masterclass",
      provider: "Udemy",
      type: "Video Course",
      duration: "16 hours",
      category: "Technical Skills",
      level: "Advanced",
      rating: 4.7,
      description: "Master Docker and Kubernetes with this comprehensive course.",
      link: "https://www.udemy.com/course/docker-and-kubernetes-the-complete-guide/",
    },
    {
      title: "GraphQL Complete Guide",
      provider: "Pluralsight",
      type: "Video Course",
      duration: "6 hours",
      category: "Technical Skills",
      level: "Intermediate",
      rating: 4.6,
      description: "Learn GraphQL from scratch to advanced concepts.",
      link: "https://www.pluralsight.com/courses/graphql-big-picture",
    },
    {
      title: "TypeScript Deep Dive",
      provider: "Frontend Masters",
      type: "Video Course",
      duration: "5 hours",
      category: "Technical Skills",
      level: "Advanced",
      rating: 4.9,
      description: "Deep dive into TypeScript features and best practices.",
      link: "https://frontendmasters.com/courses/typescript-v3/",
    },
    {
      title: "Communication Mastery",
      provider: "Coursera",
      type: "Video Course",
      duration: "10 hours",
      category: "Soft Skills",
      level: "Beginner",
      rating: 4.5,
      description: "Improve your communication skills for the workplace.",
      link: "https://www.coursera.org/learn/communication-strategies",
    },
  ]

  for (const course of courses) {
    await prisma.course.create({
      data: course,
    })
  }

  // --- Mentors ---
  const mentors = [
    {
      name: "Sarah Wilson",
      role: "Senior Product Manager",
      company: "Google",
      location: "San Francisco, CA",
      expertise: ["Product Management", "Strategy", "Leadership"],
      rating: 4.9,
      sessions: 120,
      available: true,
      bio: "Passionate about building great products and mentoring future leaders.",
    },
    {
      name: "David Chen",
      role: "Staff Engineer",
      company: "Netflix",
      location: "Los Gatos, CA",
      expertise: ["System Design", "Backend", "Scalability"],
      rating: 5.0,
      sessions: 85,
      available: true,
      bio: "Expert in distributed systems and high-scale architecture.",
    },
    {
      name: "Emily Rodriguez",
      role: "UX Research Lead",
      company: "Airbnb",
      location: "Remote",
      expertise: ["User Research", "UX Design", "Accessibility"],
      rating: 4.8,
      sessions: 60,
      available: false,
      bio: "Advocate for user-centric design and inclusive experiences.",
    },
    {
      name: "Michael Chang",
      role: "Engineering Manager",
      company: "Microsoft",
      location: "Seattle, WA",
      expertise: ["Career Growth", "Team Building", "Frontend"],
      rating: 4.7,
      sessions: 45,
      available: true,
      bio: "Helping engineers grow their careers and build effective teams.",
    },
  ]

  for (const mentor of mentors) {
    await prisma.mentor.create({
      data: mentor,
    })
  }

  // --- Jobs ---
  // --- Jobs ---
  // Clear existing jobs to avoid duplicates
  await prisma.job.deleteMany({})

  const jobs = [
    {
      title: "Software Engineer III",
      company: "Google",
      location: "Bangalore, India",
      type: "Full-time",
      salaryMin: 3500000,
      salaryMax: 6000000,
      description: "We are seeking a highly skilled Software Engineer III to join Google's Core Infrastructure team. In this role, you will design, develop, and deploy large-scale distributed systems that power Google's most critical products, including Search, Gmail, and YouTube. You will tackle complex problems in scalability, reliability, and performance, working with a world-class team of engineers. Responsibilities include optimizing existing systems, building new microservices, and ensuring high availability for billions of users.",
      requirements: "• Bachelor's or Master's degree in Computer Science or related field.\n• 5+ years of software development experience with C++, Java, or Python.\n• Strong understanding of data structures, algorithms, and distributed system design.\n• Experience with cloud infrastructure (GCP, AWS) and containerization (Kubernetes).\n• Excellent problem-solving and communication skills.",
      tags: ["Distributed Systems", "C++", "Java"],
      isActive: true,
    },
    {
      title: "Frontend Developer",
      company: "Meta",
      location: "Gurgaon, India",
      type: "Full-time",
      salaryMin: 3000000,
      salaryMax: 5500000,
      description: "Meta is looking for a passionate Frontend Developer to build the next generation of social experiences. You will work with React, GraphQL, and Relay to create intuitive and responsive user interfaces for Facebook, Instagram, and WhatsApp. You will collaborate closely with product managers and designers to define and implement new features, ensuring a seamless user experience across devices. Deep knowledge of modern JavaScript and web performance optimization is essential.",
      requirements: "• 3+ years of experience with React.js and modern JavaScript (ES6+).\n• Proficiency in GraphQL, Relay, and state management libraries.\n• Experience building responsive and accessible web applications.\n• Strong eye for design and attention to detail.\n• Ability to write clean, maintainable, and testable code.",
      tags: ["React", "GraphQL", "Frontend"],
      isActive: true,
    },
    {
      title: "Senior Backend Engineer",
      company: "Netflix",
      location: "Mumbai, India",
      type: "Remote",
      salaryMin: 4000000,
      salaryMax: 8000000,
      description: "Join the Netflix Content Delivery team and help us scale our global streaming platform. As a Senior Backend Engineer, you will solve complex engineering problems related to high-concurrency, low-latency data processing, and distributed caching. You will design and implement microservices using Java and Spring Boot, leveraging AWS technologies to ensure 99.99% uptime. This role requires a deep understanding of system design and a passion for building resilient software.",
      requirements: "• 6+ years of backend engineering experience, preferably with Java and Spring Boot.\n• Deep knowledge of microservices architecture and distributed systems patterns.\n• Hands-on experience with AWS (EC2, S3, DynamoDB, Lambda).\n• Familiarity with caching strategies (Redis, Memcached) and message queues (Kafka).\n• Strong analytical and debugging skills.",
      tags: ["Java", "Spring Boot", "AWS"],
      isActive: true,
    },
    {
      title: "MTS - Software Development",
      company: "Zoho",
      location: "Chennai, India",
      type: "Full-time",
      salaryMin: 1200000,
      salaryMax: 2400000,
      description: "Zoho is hiring Member of Technical Staff (MTS) to work on our suite of world-class productivity tools. You will be involved in the full software development lifecycle, from requirement analysis to deployment. You will work on both frontend and backend technologies, building scalable SaaS applications that serve millions of users. This is an excellent opportunity for engineers who love to learn and work in a fast-paced, product-focused environment.",
      requirements: "• Strong proficiency in Java and Object-Oriented Programming.\n• Experience with JavaScript/TypeScript and frontend frameworks.\n• Solid understanding of relational databases (MySQL, PostgreSQL).\n• Ability to write efficient, optimized, and secure code.\n• Passion for building high-quality software products.",
      tags: ["Java", "SaaS", "Full Stack"],
      isActive: true,
    },
    {
      title: "Application Developer",
      company: "IBM",
      location: "Bangalore, India",
      type: "Full-time",
      salaryMin: 1500000,
      salaryMax: 2800000,
      description: "IBM is seeking an Application Developer to develop enterprise-grade solutions using Cloud and AI technologies. You will work with a global team to modernize legacy applications and build cloud-native solutions on Red Hat OpenShift and IBM Cloud. You will utilize Python and Kubernetes to automate workflows and integrate AI models into business processes. Experience with DevOps practices and CI/CD pipelines is a plus.",
      requirements: "• Experience with Python, Java, or Go programming.\n• Hands-on experience with Kubernetes, Docker, and container orchestration.\n• Familiarity with cloud platforms (IBM Cloud, AWS, Azure).\n• Understanding of AI/ML concepts and API integration.\n• Strong teamwork and collaboration skills.",
      tags: ["Cloud", "Python", "AI"],
      isActive: true,
    },
    {
      title: "System Engineer",
      company: "TCS",
      location: "Pune, India",
      type: "Full-time",
      salaryMin: 800000,
      salaryMax: 1500000,
      description: "TCS is looking for a System Engineer to work on large-scale IT transformation projects for global clients. You will be responsible for developing, testing, and maintaining enterprise software applications. You will work with Java, SQL, and PL/SQL to build robust backend systems and ensure data integrity. This role offers exposure to diverse domains and the opportunity to work with industry-leading technologies.",
      requirements: "• Proficiency in Java programming and J2EE technologies.\n• Strong knowledge of SQL and database management systems (Oracle, SQL Server).\n• Experience with software development lifecycle (SDLC) methodologies.\n• Good analytical and problem-solving abilities.\n• Willingness to learn new technologies and domain knowledge.",
      tags: ["Java", "SQL", "Enterprise"],
      isActive: true,
    },
    {
      title: "Programmer Analyst",
      company: "Cognizant",
      location: "Chennai, India",
      type: "Full-time",
      salaryMin: 900000,
      salaryMax: 1600000,
      description: "Join Cognizant as a Programmer Analyst and deliver high-quality software solutions for our clients. You will design, code, and test applications using .NET, C#, and SQL Server. You will work in an Agile environment, collaborating with cross-functional teams to meet project timelines and quality standards. This role requires strong technical skills and a commitment to continuous improvement.",
      requirements: "• Experience with .NET Framework, .NET Core, and C#.\n• Proficiency in SQL Server and T-SQL programming.\n• Understanding of web technologies (HTML, CSS, JavaScript).\n• Familiarity with Agile/Scrum methodologies.\n• Strong communication and interpersonal skills.",
      tags: [".NET", "C#", "SQL"],
      isActive: true,
    },
    {
      title: "Technology Lead",
      company: "Infosys",
      location: "Mysore, India",
      type: "Full-time",
      salaryMin: 1800000,
      salaryMax: 3200000,
      description: "Infosys is hiring a Technology Lead to guide technical teams in delivering digital solutions. You will be responsible for architectural design, code reviews, and mentoring junior developers. You will work with the MEAN stack (MongoDB, Express, Angular, Node.js) to build scalable web applications. This role requires a blend of technical expertise and leadership skills to drive project success.",
      requirements: "• 5+ years of experience in full-stack development using MEAN/MERN stack.\n• Strong proficiency in Angular, Node.js, and TypeScript.\n• Experience with NoSQL databases (MongoDB) and RESTful API design.\n• Ability to lead and mentor a team of developers.\n• Excellent project management and client-facing skills.",
      tags: ["Angular", "Node.js", "MEAN Stack"],
      isActive: true,
    },
    {
      title: "Project Engineer",
      company: "Wipro",
      location: "Hyderabad, India",
      type: "Full-time",
      salaryMin: 1000000,
      salaryMax: 1800000,
      description: "Wipro is looking for a Project Engineer to implement and support automation solutions. You will design and develop automated test scripts using Python and Selenium to ensure software quality. You will integrate automation tests into CI/CD pipelines and collaborate with QA teams to identify and fix defects. This role is ideal for engineers with a passion for automation and quality assurance.",
      requirements: "• Proficiency in Python scripting and Selenium WebDriver.\n• Experience with test automation frameworks (PyTest, TestNG).\n• Familiarity with CI/CD tools (Jenkins, GitLab CI).\n• Strong debugging and troubleshooting skills.\n• Knowledge of software testing fundamentals.",
      tags: ["Automation", "Python", "Testing"],
      isActive: true,
    },
    {
      title: "Software Development Engineer",
      company: "Amazon",
      location: "Bangalore, India",
      type: "Full-time",
      salaryMin: 2800000,
      salaryMax: 5000000,
      description: "Come build the future with Amazon! We are looking for a Software Development Engineer to build high-performance systems for Amazon.com. You will work on backend services that handle millions of requests per second, using Java, DynamoDB, and AWS technologies. You will be responsible for the full development lifecycle, from design to deployment and operations. We value innovation and customer obsession.",
      requirements: "• Strong proficiency in Java or C++.\n• Experience with AWS services (DynamoDB, EC2, SQS, SNS).\n• Deep understanding of distributed systems and scalability.\n• Ability to write clean, efficient, and maintainable code.\n• Bachelor's degree in Computer Science or equivalent.",
      tags: ["Java", "AWS", "Backend"],
      isActive: true,
    },
    {
      title: "SDE-2",
      company: "Flipkart",
      location: "Bangalore, India",
      type: "Full-time",
      salaryMin: 3000000,
      salaryMax: 5500000,
      description: "Flipkart is hiring SDE-2s to solve complex e-commerce problems at scale. You will work on core platform components, such as order management, inventory, or payments. You will design and implement scalable solutions using Java, Kafka, Redis, and distributed systems patterns. You will work in a fast-paced environment where your contributions directly impact millions of customers.",
      requirements: "• 3+ years of experience in backend development.\n• Strong proficiency in Java, multithreading, and concurrency.\n• Experience with messaging systems (Kafka, RabbitMQ) and caching (Redis).\n• Solid understanding of distributed systems and microservices.\n• Ability to mentor junior engineers and drive technical decisions.",
      tags: ["E-commerce", "Java", "Distributed Systems"],
      isActive: true,
    },
    {
      title: "Software Engineer - Backend",
      company: "Swiggy",
      location: "Bangalore, India",
      type: "Full-time",
      salaryMin: 2500000,
      salaryMax: 4500000,
      description: "Swiggy is looking for a Backend Software Engineer to power the fastest food delivery network in India. You will build and maintain microservices using Go and Java, ensuring high availability and low latency. You will work on real-time logistics, order processing, and partner integration systems. This role challenges you to build systems that can handle massive scale and unpredictable spikes in traffic.",
      requirements: "• Proficiency in Go (Golang) or Java.\n• Experience building and scaling microservices.\n• Familiarity with gRPC, Protocol Buffers, and REST APIs.\n• Understanding of database design and query optimization.\n• Passion for solving real-world logistics and hyperlocal problems.",
      tags: ["Go", "Backend", "Microservices"],
      isActive: true,
    },
    {
      title: "Frontend Engineer",
      company: "Zomato",
      location: "Gurgaon, India",
      type: "Full-time",
      salaryMin: 2000000,
      salaryMax: 4000000,
      description: "Zomato is seeking a Frontend Engineer to craft delightful user interfaces for millions of foodies. You will work with React Native and React to build our mobile and web applications. You will focus on performance, animations, and user experience, ensuring our app is smooth and responsive. You will collaborate with designers and product managers to bring new features to life.",
      requirements: "• Experience with React Native and React.js.\n• Strong knowledge of JavaScript/TypeScript and modern CSS.\n• Experience with mobile app development and publishing.\n• Familiarity with Redux or other state management libraries.\n• Passion for creating beautiful and intuitive user interfaces.",
      tags: ["React Native", "Mobile", "Frontend"],
      isActive: true,
    },
    {
      title: "Senior Software Engineer",
      company: "Microsoft",
      location: "Noida, India",
      type: "Full-time",
      salaryMin: 3800000,
      salaryMax: 6500000,
      description: "Microsoft is hiring Senior Software Engineers to build intelligent cloud solutions with Azure. You will work on the Azure core platform, developing services that enable businesses to build, deploy, and manage applications at scale. You will use C#, .NET Core, and Azure technologies to deliver secure and reliable cloud services. You will be part of a diverse and inclusive team that values collaboration and innovation.",
      requirements: "• 5+ years of experience with C# and .NET Core.\n• Deep knowledge of cloud computing concepts and Azure services.\n• Experience with distributed systems and microservices architecture.\n• Strong problem-solving and debugging skills.\n• Ability to lead technical initiatives and mentor others.",
      tags: ["Azure", "Cloud", ".NET"],
      isActive: true,
    },
    {
      title: "Product Analyst",
      company: "PhonePe",
      location: "Bangalore, India",
      type: "Full-time",
      salaryMin: 1500000,
      salaryMax: 2500000,
      description: "PhonePe is looking for a Product Analyst to analyze data and drive product decisions. You will work closely with product managers and engineering teams to understand user behavior and identify opportunities for growth. You will use SQL, Python, and Tableau to query data, build dashboards, and generate actionable insights. Your work will directly influence the product roadmap and user experience.",
      requirements: "• Proficiency in SQL and data analysis tools (Tableau, PowerBI).\n• Experience with Python or R for data manipulation.\n• Strong analytical and statistical skills.\n• Ability to communicate complex data insights to non-technical stakeholders.\n• Experience in fintech or consumer internet domain is a plus.",
      tags: ["Data Analysis", "SQL", "Product"],
      isActive: true,
    },
    {
      title: "Full Stack Developer",
      company: "Freshworks",
      location: "Chennai, India",
      type: "Full-time",
      salaryMin: 1800000,
      salaryMax: 3000000,
      description: "Freshworks is hiring Full Stack Developers to build scalable SaaS products that delight customers. You will work with Ruby on Rails on the backend and Ember.js or React on the frontend. You will own features from end-to-end, ensuring high quality and performance. You will work in a collaborative environment where you can learn and grow your skills.",
      requirements: "• Experience with Ruby on Rails and modern frontend frameworks (Ember.js, React).\n• Strong understanding of web development fundamentals (HTTP, REST, MVC).\n• Experience with relational databases (PostgreSQL, MySQL).\n• Ability to write clean, modular, and testable code.\n• Passion for building great products and solving customer problems.",
      tags: ["SaaS", "Ruby", "Full Stack"],
      isActive: true,
    },
    {
      title: "Data Scientist",
      company: "Fractal Analytics",
      location: "Mumbai, India",
      type: "Full-time",
      salaryMin: 1600000,
      salaryMax: 2800000,
      description: "Fractal Analytics is looking for a Data Scientist to solve complex business problems using AI/ML. You will build predictive models and machine learning algorithms to extract insights from large datasets. You will work with clients across various industries to deliver data-driven solutions. You will use Python, TensorFlow, and PyTorch to develop and deploy models.",
      requirements: "• Proficiency in Python and ML libraries (scikit-learn, pandas, numpy).\n• Experience with deep learning frameworks (TensorFlow, PyTorch).\n• Strong understanding of statistical modeling and machine learning algorithms.\n• Experience with SQL and big data technologies (Spark, Hadoop).\n• Excellent communication and storytelling skills.",
      tags: ["AI/ML", "Data Science", "Python"],
      isActive: true,
    }
  ]

  console.log(`Seeding ${jobs.length} jobs...`)
  for (const job of jobs) {
    try {
      await prisma.job.create({
        data: job,
      })
      console.log(`Created job: ${job.title}`)
    } catch (error) {
      console.error(`Failed to create job ${job.title}:`, error)
    }
  }

  // --- Quizzes ---
  const quizzes = [
    {
      title: "Frontend Interview Basics",
      description: "Test your knowledge of fundamental frontend concepts.",
      category: "Technical",
      difficulty: "Easy",
      questions: [
        {
          id: 1,
          question: "What is the Virtual DOM?",
          options: ["A direct copy of the real DOM", "A lightweight copy of the DOM", "A database for the DOM", "None of the above"],
          correctAnswer: 1
        },
        {
          id: 2,
          question: "Which hook is used for side effects in React?",
          options: ["useState", "useEffect", "useContext", "useReducer"],
          correctAnswer: 1
        }
      ],
      isActive: true,
    },
    {
      title: "Behavioral Interview Prep",
      description: "Practice common behavioral questions.",
      category: "Behavioral",
      difficulty: "Medium",
      questions: [
        {
          id: 1,
          question: "Tell me about a time you failed.",
          options: ["I never fail", "Blame others", "Explain situation, action, and learning", "Ignore the question"],
          correctAnswer: 2
        }
      ],
      isActive: true,
    }
  ]

  for (const quiz of quizzes) {
    await prisma.quiz.create({
      data: quiz,
    })
  }

  // --- Roadmaps ---
  console.log('Seeding roadmaps...')
  await prisma.roadmap.deleteMany({})

  const roadmaps = [
    {
      title: "Frontend Developer Path",
      role: "Frontend Developer",
      description: "Master modern frontend development from basics to advanced frameworks",
      nodes: [
        { id: '1', label: 'HTML & CSS Basics', type: 'skill', position: { x: 250, y: 0 }, data: { difficulty: 'Beginner' } },
        { id: '2', label: 'JavaScript Fundamentals', type: 'skill', position: { x: 250, y: 100 }, data: { difficulty: 'Beginner' } },
        { id: '3', label: 'Git & GitHub', type: 'tool', position: { x: 100, y: 200 }, data: { difficulty: 'Beginner' } },
        { id: '4', label: 'Responsive Design', type: 'skill', position: { x: 400, y: 200 }, data: { difficulty: 'Intermediate' } },
        { id: '5', label: 'React.js', type: 'framework', position: { x: 250, y: 300 }, data: { difficulty: 'Intermediate' } },
        { id: '6', label: 'State Management', type: 'skill', position: { x: 100, y: 400 }, data: { difficulty: 'Intermediate' } },
        { id: '7', label: 'TypeScript', type: 'language', position: { x: 400, y: 400 }, data: { difficulty: 'Intermediate' } },
        { id: '8', label: 'Next.js', type: 'framework', position: { x: 250, y: 500 }, data: { difficulty: 'Advanced' } },
        { id: '9', label: 'Testing (Jest/Vitest)', type: 'skill', position: { x: 250, y: 600 }, data: { difficulty: 'Advanced' } },
        { id: '10', label: 'Performance Optimization', type: 'skill', position: { x: 250, y: 700 }, data: { difficulty: 'Advanced' } }
      ],
      edges: [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e2-3', source: '2', target: '3' },
        { id: 'e2-4', source: '2', target: '4' },
        { id: 'e3-5', source: '3', target: '5' },
        { id: 'e4-5', source: '4', target: '5' },
        { id: 'e5-6', source: '5', target: '6' },
        { id: 'e5-7', source: '5', target: '7' },
        { id: 'e6-8', source: '6', target: '8' },
        { id: 'e7-8', source: '7', target: '8' },
        { id: 'e8-9', source: '8', target: '9' },
        { id: 'e9-10', source: '9', target: '10' }
      ],
      isActive: true
    },
    {
      title: "Backend Developer Path",
      role: "Backend Developer",
      description: "Build scalable server-side applications and APIs",
      nodes: [
        { id: '1', label: 'Programming Basics', type: 'skill', position: { x: 250, y: 0 }, data: { difficulty: 'Beginner' } },
        { id: '2', label: 'Node.js/Python', type: 'language', position: { x: 250, y: 100 }, data: { difficulty: 'Beginner' } },
        { id: '3', label: 'Databases (SQL)', type: 'skill', position: { x: 100, y: 200 }, data: { difficulty: 'Intermediate' } },
        { id: '4', label: 'REST APIs', type: 'skill', position: { x: 400, y: 200 }, data: { difficulty: 'Intermediate' } },
        { id: '5', label: 'Authentication & Security', type: 'skill', position: { x: 250, y: 300 }, data: { difficulty: 'Intermediate' } },
        { id: '6', label: 'NoSQL Databases', type: 'skill', position: { x: 100, y: 400 }, data: { difficulty: 'Advanced' } },
        { id: '7', label: 'Microservices', type: 'architecture', position: { x: 400, y: 400 }, data: { difficulty: 'Advanced' } },
        { id: '8', label: 'Docker & Kubernetes', type: 'tool', position: { x: 250, y: 500 }, data: { difficulty: 'Advanced' } },
        { id: '9', label: 'Message Queues', type: 'skill', position: { x: 250, y: 600 }, data: { difficulty: 'Advanced' } },
        { id: '10', label: 'System Design', type: 'skill', position: { x: 250, y: 700 }, data: { difficulty: 'Expert' } }
      ],
      edges: [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e2-3', source: '2', target: '3' },
        { id: 'e2-4', source: '2', target: '4' },
        { id: 'e3-5', source: '3', target: '5' },
        { id: 'e4-5', source: '4', target: '5' },
        { id: 'e5-6', source: '5', target: '6' },
        { id: 'e5-7', source: '5', target: '7' },
        { id: 'e6-8', source: '6', target: '8' },
        { id: 'e7-8', source: '7', target: '8' },
        { id: 'e8-9', source: '8', target: '9' },
        { id: 'e9-10', source: '9', target: '10' }
      ],
      isActive: true
    },
    {
      title: "Data Scientist Path",
      role: "Data Scientist",
      description: "Master data analysis, machine learning, and AI",
      nodes: [
        { id: '1', label: 'Python Basics', type: 'language', position: { x: 250, y: 0 }, data: { difficulty: 'Beginner' } },
        { id: '2', label: 'Statistics & Math', type: 'skill', position: { x: 250, y: 100 }, data: { difficulty: 'Beginner' } },
        { id: '3', label: 'Pandas & NumPy', type: 'library', position: { x: 100, y: 200 }, data: { difficulty: 'Intermediate' } },
        { id: '4', label: 'Data Visualization', type: 'skill', position: { x: 400, y: 200 }, data: { difficulty: 'Intermediate' } },
        { id: '5', label: 'SQL & Databases', type: 'skill', position: { x: 250, y: 300 }, data: { difficulty: 'Intermediate' } },
        { id: '6', label: 'Machine Learning', type: 'skill', position: { x: 250, y: 400 }, data: { difficulty: 'Advanced' } },
        { id: '7', label: 'Deep Learning', type: 'skill', position: { x: 100, y: 500 }, data: { difficulty: 'Advanced' } },
        { id: '8', label: 'NLP', type: 'specialization', position: { x: 400, y: 500 }, data: { difficulty: 'Advanced' } },
        { id: '9', label: 'MLOps', type: 'skill', position: { x: 250, y: 600 }, data: { difficulty: 'Expert' } },
        { id: '10', label: 'Big Data (Spark)', type: 'tool', position: { x: 250, y: 700 }, data: { difficulty: 'Expert' } }
      ],
      edges: [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e2-3', source: '2', target: '3' },
        { id: 'e2-4', source: '2', target: '4' },
        { id: 'e3-5', source: '3', target: '5' },
        { id: 'e4-5', source: '4', target: '5' },
        { id: 'e5-6', source: '5', target: '6' },
        { id: 'e6-7', source: '6', target: '7' },
        { id: 'e6-8', source: '6', target: '8' },
        { id: 'e7-9', source: '7', target: '9' },
        { id: 'e8-9', source: '8', target: '9' },
        { id: 'e9-10', source: '9', target: '10' }
      ],
      isActive: true
    },
    {
      title: "DevOps Engineer Path",
      role: "DevOps Engineer",
      description: "Automate infrastructure and streamline deployment pipelines",
      nodes: [
        { id: '1', label: 'Linux Fundamentals', type: 'skill', position: { x: 250, y: 0 }, data: { difficulty: 'Beginner' } },
        { id: '2', label: 'Networking Basics', type: 'skill', position: { x: 250, y: 100 }, data: { difficulty: 'Beginner' } },
        { id: '3', label: 'Git & Version Control', type: 'tool', position: { x: 100, y: 200 }, data: { difficulty: 'Beginner' } },
        { id: '4', label: 'Scripting (Bash/Python)', type: 'skill', position: { x: 400, y: 200 }, data: { difficulty: 'Intermediate' } },
        { id: '5', label: 'CI/CD Pipelines', type: 'skill', position: { x: 250, y: 300 }, data: { difficulty: 'Intermediate' } },
        { id: '6', label: 'Docker', type: 'tool', position: { x: 100, y: 400 }, data: { difficulty: 'Intermediate' } },
        { id: '7', label: 'Cloud (AWS/Azure)', type: 'platform', position: { x: 400, y: 400 }, data: { difficulty: 'Advanced' } },
        { id: '8', label: 'Kubernetes', type: 'tool', position: { x: 250, y: 500 }, data: { difficulty: 'Advanced' } },
        { id: '9', label: 'Infrastructure as Code', type: 'skill', position: { x: 250, y: 600 }, data: { difficulty: 'Advanced' } },
        { id: '10', label: 'Monitoring & Logging', type: 'skill', position: { x: 250, y: 700 }, data: { difficulty: 'Advanced' } }
      ],
      edges: [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e2-3', source: '2', target: '3' },
        { id: 'e2-4', source: '2', target: '4' },
        { id: 'e3-5', source: '3', target: '5' },
        { id: 'e4-5', source: '4', target: '5' },
        { id: 'e5-6', source: '5', target: '6' },
        { id: 'e5-7', source: '5', target: '7' },
        { id: 'e6-8', source: '6', target: '8' },
        { id: 'e7-8', source: '7', target: '8' },
        { id: 'e8-9', source: '8', target: '9' },
        { id: 'e9-10', source: '9', target: '10' }
      ],
      isActive: true
    }
  ]

  for (const roadmap of roadmaps) {
    await prisma.roadmap.create({
      data: roadmap,
    })
  }

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
