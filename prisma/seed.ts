import { PrismaClient } from '@prisma/client'

// Indian companies and cities (inline for seed script)
const INDIAN_COMPANIES = [
  'TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra',
  'Reliance', 'Flipkart', 'Paytm', 'Ola', 'Zomato',
  'L&T', "Byju's", 'Swiggy', 'Razorpay', 'PhonePe',
]

// Configure Prisma Client for seeding with proper error handling
const prisma = new PrismaClient({
  log: ['error', 'warn'],
})

async function main() {
  console.log('🌱 Seeding database with India-localized data...')

  // Seed Jobs (Indian companies)
  const jobs = [
    {
      title: 'Senior Software Engineer',
      company: 'TCS',
      location: 'Bangalore',
      type: 'Full-time',
      salaryMin: 1200000,
      salaryMax: 1800000,
      description: 'We are looking for a Senior Software Engineer to join our team. You will work on cutting-edge projects using React, Node.js, and AWS. This role requires 5+ years of experience and strong problem-solving skills. Experience with Indian market and clients preferred.',
      requirements: '5+ years of experience in software development. Strong knowledge of React, Node.js, and cloud technologies. Experience working with Indian clients and understanding of Indian business practices.',
      tags: ['React', 'Node.js', 'AWS', 'TypeScript'],
      postedAt: new Date(),
      isActive: true,
    },
    {
      title: 'Full Stack Developer',
      company: 'Infosys',
      location: 'Hyderabad',
      type: 'Full-time',
      salaryMin: 1000000,
      salaryMax: 1500000,
      description: 'Join Infosys as a Full Stack Developer. You will build scalable applications using JavaScript and Python, with experience in Docker and containerization. Work on projects for global clients with focus on Indian market.',
      requirements: '3+ years of full-stack development experience. Proficiency in JavaScript, Python, and modern frameworks. Knowledge of microservices architecture.',
      tags: ['JavaScript', 'Python', 'Docker', 'Microservices'],
      postedAt: new Date(),
      isActive: true,
    },
    {
      title: 'Frontend Engineer',
      company: 'Flipkart',
      location: 'Bangalore',
      type: 'Full-time',
      salaryMin: 1500000,
      salaryMax: 2200000,
      description: 'Flipkart is seeking a Frontend Engineer with expertise in React, TypeScript, and modern CSS. You will work on user-facing features for millions of Indian users. Experience with e-commerce platforms preferred.',
      requirements: '4+ years of frontend development. Strong React and TypeScript skills. Experience with large-scale consumer applications.',
      tags: ['React', 'TypeScript', 'CSS', 'E-commerce'],
      postedAt: new Date(),
      isActive: true,
    },
    {
      title: 'Backend Developer',
      company: 'Paytm',
      location: 'Noida',
      type: 'Full-time',
      salaryMin: 1300000,
      salaryMax: 1900000,
      description: 'Paytm is hiring a Backend Developer. Experience with Java, Spring framework, and Kubernetes is required. You will work on high-scale distributed systems handling millions of transactions.',
      requirements: '4+ years of backend development. Strong Java and Spring skills. Experience with payment systems and fintech preferred.',
      tags: ['Java', 'Spring', 'Kubernetes', 'Fintech'],
      postedAt: new Date(),
      isActive: true,
    },
    {
      title: 'Data Scientist',
      company: 'Zomato',
      location: 'Gurgaon',
      type: 'Full-time',
      salaryMin: 1400000,
      salaryMax: 2000000,
      description: 'Zomato is looking for a Data Scientist to join our analytics team. You will work on ML models for recommendation systems, demand forecasting, and customer insights for the Indian market.',
      requirements: '3+ years of data science experience. Strong Python, ML, and statistical analysis skills. Experience with recommendation systems.',
      tags: ['Python', 'ML', 'Data Science', 'Recommendation Systems'],
      postedAt: new Date(),
      isActive: true,
    },
  ]

  for (const job of jobs) {
    await prisma.job.create({
      data: job,
    }).catch(() => {
      // Ignore if already exists
    })
  }

  console.log(`✅ Seeded ${jobs.length} jobs`)

  // Seed Courses (India-focused providers)
  const courses = [
    {
      title: 'Advanced React Patterns',
      provider: 'Coursera India',
      type: 'Video Course',
      duration: '8 hours',
      category: 'Frontend',
      level: 'Advanced',
      rating: 4.8,
      description: 'Master advanced React patterns including hooks, context, and performance optimization. Tailored for Indian developers working on modern web applications.',
      link: 'https://www.coursera.org',
      isActive: true,
    },
    {
      title: 'System Design Interview Prep',
      provider: 'NPTEL',
      type: 'Interactive',
      duration: '12 weeks',
      category: 'System Design',
      level: 'Intermediate',
      rating: 4.9,
      description: 'Comprehensive system design course covering distributed systems, scalability, and architecture patterns. Includes India-specific case studies.',
      link: 'https://nptel.ac.in',
      isActive: true,
    },
    {
      title: 'AWS Certified Solutions Architect',
      provider: 'Simplilearn',
      type: 'Video Course',
      duration: '24 hours',
      category: 'Cloud',
      level: 'Intermediate',
      rating: 4.7,
      description: 'Prepare for AWS certification with hands-on labs and real-world scenarios. Includes coverage of AWS services available in India regions.',
      link: 'https://www.simplilearn.com',
      isActive: true,
    },
    {
      title: 'Full Stack Web Development',
      provider: 'upGrad',
      type: 'Interactive',
      duration: '6 months',
      category: 'Full Stack',
      level: 'Beginner',
      rating: 4.6,
      description: 'Complete full-stack development bootcamp covering frontend, backend, and databases. Includes mentorship and job placement assistance.',
      link: 'https://www.upgrad.com',
      isActive: true,
    },
    {
      title: 'Data Structures and Algorithms',
      provider: 'Internshala',
      type: 'Video Course',
      duration: '40 hours',
      category: 'Algorithms',
      level: 'Intermediate',
      rating: 4.5,
      description: 'Master DSA concepts essential for Indian tech interviews. Includes practice problems and mock interviews.',
      link: 'https://internshala.com',
      isActive: true,
    },
    {
      title: 'Machine Learning with Python',
      provider: 'NPTEL',
      type: 'Video Course',
      duration: '8 weeks',
      category: 'ML',
      level: 'Intermediate',
      rating: 4.8,
      description: 'Learn machine learning fundamentals with Python. Covers supervised and unsupervised learning with Indian industry applications.',
      link: 'https://nptel.ac.in',
      isActive: true,
    },
  ]

  for (const course of courses) {
    await prisma.course.create({
      data: course,
    }).catch(() => {
      // Ignore if already exists
    })
  }

  console.log(`✅ Seeded ${courses.length} courses`)

  // Seed Mentors
  const mentors = [
    {
      name: 'Priya Sharma',
      role: 'Senior Software Engineer',
      company: 'Google India',
      location: 'Bangalore',
      expertise: ['System Design', 'React', 'Leadership'],
      rating: 4.9,
      sessions: 24,
      available: true,
      bio: '10+ years of experience in software engineering. Specialized in system design and frontend architecture.',
    },
    {
      name: 'Rahul Kumar',
      role: 'Tech Lead',
      company: 'Microsoft India',
      location: 'Hyderabad',
      expertise: ['Cloud Architecture', 'Microservices', 'DevOps'],
      rating: 4.8,
      sessions: 18,
      available: true,
      bio: 'Expert in cloud technologies and microservices. Helps developers transition to senior roles.',
    },
    {
      name: 'Anjali Patel',
      role: 'Engineering Manager',
      company: 'Amazon India',
      location: 'Bangalore',
      expertise: ['Career Growth', 'Team Management', 'Communication'],
      rating: 5.0,
      sessions: 31,
      available: false,
      bio: 'Engineering manager with focus on career development and team leadership in Indian tech industry.',
    },
  ]

  for (const mentor of mentors) {
    await prisma.mentor.create({
      data: mentor,
    }).catch(() => {
      // Ignore if already exists
    })
  }

  console.log(`✅ Seeded ${mentors.length} mentors`)

  // Seed Quizzes
  const quizzes = [
    {
      title: 'Interview Practice Quiz',
      description: 'Common interview questions for Indian tech companies',
      category: 'Interview',
      difficulty: 'Medium',
      questions: [
        {
          question: 'Tell me about yourself',
          options: [
            'Focus on recent work experience and relevant skills',
            'Share your entire life story',
            'Discuss personal hobbies only',
            'Remain silent',
          ],
          correct: 0,
        },
        {
          question: 'Why do you want to work here?',
          options: [
            'For the salary',
            "It's close to home",
            "I admire the company's mission and products",
            'I need any job',
          ],
          correct: 2,
        },
        {
          question: "What's your greatest weakness?",
          options: [
            'I work too hard',
            "I'm a perfectionist",
            "Share a real weakness with how you're improving it",
            "I don't have any weaknesses",
          ],
          correct: 2,
        },
      ],
      isActive: true,
    },
  ]

  for (const quiz of quizzes) {
    await prisma.quiz.create({
      data: quiz,
    }).catch(() => {
      // Ignore if already exists
    })
  }

  console.log(`✅ Seeded ${quizzes.length} quizzes`)

  console.log('🎉 Seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    if (e.code === 'P1017' || e.message?.includes('Server has closed the connection')) {
      console.error('\n💡 Connection error detected. This might be a Neon serverless issue.')
      console.error('   Make sure you are using the pooler URL (ends with -pooler) for DATABASE_URL')
      console.error('   Example: postgresql://user:pass@ep-xxx-pooler.region.aws.neon.tech/dbname')
    }
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

