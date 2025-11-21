import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const jobs = [
  {
    title: "Senior Software Engineer",
    company: "TCS",
    location: "Bangalore",
    type: "Full-time",
    salaryMin: 1200000,
    salaryMax: 1800000,
    description: "TCS is looking for a Senior Software Engineer to join our team. You will work on cutting-edge projects using React, Node.js, and AWS. This role requires 5+ years of experience and strong problem-solving skills. Experience with Indian market and clients preferred.",
    requirements: "5+ years experience, React, Node.js, AWS",
    tags: ["React", "Node.js", "AWS"],
  },
  {
    title: "Full Stack Developer",
    company: "Infosys",
    location: "Hyderabad",
    type: "Full-time",
    salaryMin: 1000000,
    salaryMax: 1500000,
    description: "Join Infosys as a Full Stack Developer. You will build scalable applications using JavaScript and Python, with experience in Docker and containerization. Work on projects for global clients with focus on Indian market.",
    requirements: "JavaScript, Python, Docker",
    tags: ["JavaScript", "Python", "Docker"],
  },
  {
    title: "Frontend Engineer",
    company: "Flipkart",
    location: "Bangalore",
    type: "Full-time",
    salaryMin: 1500000,
    salaryMax: 2200000,
    description: "Flipkart is seeking a Frontend Engineer with expertise in React, TypeScript, and modern CSS. You will work on user-facing features for millions of Indian users. Experience with e-commerce platforms preferred.",
    requirements: "React, TypeScript, CSS",
    tags: ["React", "TypeScript", "CSS"],
  },
  {
    title: "Backend Developer",
    company: "Paytm",
    location: "Noida",
    type: "Full-time",
    salaryMin: 1300000,
    salaryMax: 1900000,
    description: "Paytm is hiring a Backend Developer. Experience with Java, Spring framework, and Kubernetes is required. You will work on high-scale distributed systems handling millions of transactions.",
    requirements: "Java, Spring, Kubernetes",
    tags: ["Java", "Spring", "Kubernetes"],
  },
  {
    title: "Data Scientist",
    company: "Zomato",
    location: "Gurgaon",
    type: "Full-time",
    salaryMin: 1400000,
    salaryMax: 2000000,
    description: "Zomato is looking for a Data Scientist to join our analytics team. You will work on ML models for recommendation systems, demand forecasting, and customer insights for the Indian market.",
    requirements: "Python, ML, Data Science",
    tags: ["Python", "ML", "Data Science"],
  },
  {
    title: "DevOps Engineer",
    company: "Wipro",
    location: "Pune",
    type: "Full-time",
    salaryMin: 1100000,
    salaryMax: 1600000,
    description: "Wipro is seeking a DevOps Engineer to manage cloud infrastructure and CI/CD pipelines. Experience with AWS, Docker, and Kubernetes required. Work with global teams on enterprise solutions.",
    requirements: "Docker, Kubernetes, AWS, CI/CD",
    tags: ["Docker", "Kubernetes", "AWS", "CI/CD"],
  },
];

async function main() {
  console.log('Start seeding ...');

  // Clear existing jobs to avoid duplicates if re-running
  // await prisma.job.deleteMany(); 

  for (const job of jobs) {
    const createdJob = await prisma.job.create({
      data: job,
    });
    console.log(`Created job with id: ${createdJob.id}`);
  }

  console.log('Seeding finished.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
