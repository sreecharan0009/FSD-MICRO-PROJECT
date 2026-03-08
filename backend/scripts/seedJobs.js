const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Job = require("../models/Job");
const User = require("../models/User");

dotenv.config();

const jobs = [
  {
    title: "Frontend Developer",
    company: "Google",
    location: "Bangalore",
    salary: 1200000,
    description:
      "Build modern, responsive user interfaces using React, TypeScript, and Tailwind CSS. Collaborate with design and backend teams to deliver seamless user experiences.",
    jobType: "Full-time",
  },
  {
    title: "Backend Engineer",
    company: "Amazon",
    location: "Hyderabad",
    salary: 1400000,
    description:
      "Develop scalable RESTful APIs using Node.js, Express, and MongoDB. Design microservices architecture and implement caching strategies.",
    jobType: "Full-time",
  },
  {
    title: "Machine Learning Intern",
    company: "Microsoft",
    location: "Remote",
    salary: 40000,
    description:
      "Work on ML models and data pipelines. Assist in training, evaluating, and deploying models for production use cases.",
    jobType: "Internship",
  },
  {
    title: "Full Stack Developer",
    company: "Flipkart",
    location: "Bangalore",
    salary: 1600000,
    description:
      "Work across the stack using React on the frontend and Node.js/Express on the backend. Build end-to-end features for e-commerce platform.",
    jobType: "Full-time",
  },
  {
    title: "DevOps Engineer",
    company: "Infosys",
    location: "Pune",
    salary: 1100000,
    description:
      "Manage CI/CD pipelines, Docker containers, and Kubernetes clusters. Automate infrastructure provisioning using Terraform and AWS.",
    jobType: "Full-time",
  },
  {
    title: "React Native Developer",
    company: "Swiggy",
    location: "Bangalore",
    salary: 1300000,
    description:
      "Build cross-platform mobile applications using React Native. Integrate REST APIs and implement push notifications and in-app features.",
    jobType: "Full-time",
  },
  {
    title: "Data Analyst",
    company: "Deloitte",
    location: "Mumbai",
    salary: 900000,
    description:
      "Analyze large datasets using Python, SQL, and Tableau. Create dashboards and present insights to stakeholders for data-driven decision making.",
    jobType: "Full-time",
  },
  {
    title: "UI/UX Designer",
    company: "Zoho",
    location: "Chennai",
    salary: 800000,
    description:
      "Design intuitive user interfaces and create wireframes, prototypes, and design systems using Figma. Conduct user research and usability testing.",
    jobType: "Full-time",
  },
  {
    title: "Cloud Engineer",
    company: "TCS",
    location: "Delhi",
    salary: 1050000,
    description:
      "Design and manage cloud infrastructure on AWS and Azure. Implement serverless architectures and ensure high availability and security.",
    jobType: "Full-time",
  },
  {
    title: "Python Developer",
    company: "Wipro",
    location: "Hyderabad",
    salary: 950000,
    description:
      "Build backend services and automation scripts using Python and Django. Integrate third-party APIs and work with PostgreSQL databases.",
    jobType: "Full-time",
  },
  {
    title: "Content Writer Intern",
    company: "Zomato",
    location: "Remote",
    salary: 25000,
    description:
      "Write engaging blog posts, social media content, and marketing copy. Research industry trends and help shape brand voice.",
    jobType: "Internship",
  },
  {
    title: "Cybersecurity Analyst",
    company: "IBM",
    location: "Bangalore",
    salary: 1350000,
    description:
      "Monitor security events, conduct vulnerability assessments, and respond to incidents. Implement security policies and ensure compliance.",
    jobType: "Full-time",
  },
  {
    title: "Part-time Web Developer",
    company: "Freelancer Hub",
    location: "Remote",
    salary: 500000,
    description:
      "Build and maintain websites for small businesses using HTML, CSS, JavaScript, and WordPress. Flexible 20-hour work week.",
    jobType: "Part-time",
  },
  {
    title: "Java Developer",
    company: "Accenture",
    location: "Mumbai",
    salary: 1100000,
    description:
      "Develop enterprise Java applications using Spring Boot and Hibernate. Work with microservices and message queues like Kafka.",
    jobType: "Full-time",
  },
  {
    title: "QA Engineer",
    company: "Razorpay",
    location: "Bangalore",
    salary: 1000000,
    description:
      "Write automated test suites using Selenium and Cypress. Perform functional, regression, and performance testing of fintech applications.",
    jobType: "Full-time",
  },
  {
    title: "AI Research Intern",
    company: "NVIDIA",
    location: "Pune",
    salary: 60000,
    description:
      "Assist in deep learning research and experimentation. Work with PyTorch and large-scale GPU computing for NLP and computer vision tasks.",
    jobType: "Internship",
  },
  {
    title: "Technical Support Engineer",
    company: "Freshworks",
    location: "Chennai",
    salary: 700000,
    description:
      "Provide technical support to enterprise clients. Troubleshoot software issues, write knowledge base articles, and escalate complex bugs.",
    jobType: "Part-time",
  },
  {
    title: "Blockchain Developer",
    company: "Polygon",
    location: "Remote",
    salary: 2000000,
    description:
      "Build smart contracts using Solidity and develop decentralized applications. Work on Layer 2 scaling solutions and Web3 integrations.",
    jobType: "Remote",
  },
];

const seedJobs = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    // Find or create a recruiter user to assign as postedBy
    let recruiter = await User.findOne({ role: "recruiter" });
    if (!recruiter) {
      recruiter = await User.create({
        name: "Admin Recruiter",
        email: "recruiter@jobportal.com",
        password: "password123",
        role: "recruiter",
      });
      console.log("Created seed recruiter: recruiter@jobportal.com / password123");
    }

    // Clear existing jobs
    await Job.deleteMany({});
    console.log("Cleared existing jobs");

    // Add postedBy to each job
    const jobsWithUser = jobs.map((job) => ({
      ...job,
      postedBy: recruiter._id,
    }));

    await Job.insertMany(jobsWithUser);
    console.log(`Successfully inserted ${jobsWithUser.length} jobs!`);

    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seedJobs();
