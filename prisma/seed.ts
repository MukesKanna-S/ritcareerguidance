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
  const jobs = [
    {
      title: "Senior Frontend Engineer",
      company: "TechCorp",
      location: "Bangalore, India",
      type: "Full-time",
      salaryMin: 2500000,
      salaryMax: 4500000,
      description: "We are looking for an experienced Frontend Engineer to join our team.",
      requirements: "React, TypeScript, Next.js, 5+ years experience",
      tags: ["React", "TypeScript", "Frontend"],
      isActive: true,
    },
    {
      title: "Backend Developer",
      company: "InnovateX",
      location: "Hyderabad, India",
      type: "Full-time",
      salaryMin: 1800000,
      salaryMax: 3000000,
      description: "Join our backend team to build scalable APIs.",
      requirements: "Node.js, PostgreSQL, AWS, 3+ years experience",
      tags: ["Node.js", "Backend", "AWS"],
      isActive: true,
    },
    {
      title: "Product Designer",
      company: "DesignStudio",
      location: "Mumbai, India",
      type: "Contract",
      salaryMin: 1500000,
      salaryMax: 2500000,
      description: "Creative Product Designer needed for a 6-month project.",
      requirements: "Figma, UI/UX, Prototyping",
      tags: ["Design", "Figma", "UI/UX"],
      isActive: true,
    },
  ]

  for (const job of jobs) {
    await prisma.job.create({
      data: job,
    })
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
