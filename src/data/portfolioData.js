// src/data/portfolioData.js

export const personalInfo = {
  name: "Nevuri Gayathri Reddy",
  title: "AI & ML Student | Full Stack Developer | Problem Solver",
  tagline:
    "Passionate Computer Science student specializing in AI & ML with experience in full-stack development, machine learning, and innovative problem solving.",
  cgpa: "9.21",
  email: "gayathrinevuri545@gmail.com",
  phone: "+91 6302505764",
  github: "https://github.com/GayathriReddyNevuri",
  linkedin: "https://www.linkedin.com/in/n-gayathri-reddy-79054a293/",
  college: "BVRIT Hyderabad College of Engineering for Women",
  degree: "B.Tech Computer Science (AI & ML)",
  resumeUrl: "/resume.pdf",
};

export const stats = [
  { label: "CGPA", value: "9.21", suffix: "" },
  { label: "Major Projects", value: "3", suffix: "+" },
  { label: "Patent", value: "1", suffix: "" },
  { label: "Hackathons", value: "2", suffix: "+" },
];

export const skills = [
  {
    category: "Programming",
    icon: "💻",
    color: "from-blue-500 to-cyan-500",
    items: ["Java", "Python", "C", "SQL"],
  },
  {
    category: "Frontend",
    icon: "🎨",
    color: "from-pink-500 to-rose-500",
    items: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    category: "Backend",
    icon: "⚙️",
    color: "from-green-500 to-emerald-500",
    items: ["Spring Boot", "REST APIs"],
  },
  {
    category: "Database",
    icon: "🗄️",
    color: "from-orange-500 to-amber-500",
    items: ["MySQL"],
  },
  {
    category: "Libraries & Tools",
    icon: "🛠️",
    color: "from-purple-500 to-violet-500",
    items: ["NumPy", "Pandas", "Matplotlib", "Tkinter", "Git", "VS Code"],
  },
  {
    category: "Core Concepts",
    icon: "🧠",
    color: "from-indigo-500 to-primary-500",
    items: ["Data Structures", "Algorithms", "OOP", "MVC Architecture"],
  },
];

export const projects = [
  {
    id: 1,
    title: "ArtsConnect Platform",
    description:
      "Full-stack platform connecting learners with arts teachers. Features role-based access, booking workflows, and email notification automation.",
    longDescription: [
      "Implemented 20+ REST APIs",
      "Role-based access system (Admin, Teacher, Student)",
      "MVC architecture with Spring Boot backend",
      "Automated email notification system",
      "Booking and scheduling workflows",
    ],
    tech: ["React.js", "Spring Boot", "MySQL"],
    github: "https://github.com/gayathrinevuri",
    demo: "#",
    color: "from-blue-500 to-cyan-500",
    icon: "🎨",
  },
  {
    id: 2,
    title: "Shadow Detection & Removal",
    description:
      "CNN-based system for shadow detection and removal with image preprocessing pipeline and Flask web interface.",
    longDescription: [
      "CNN model for shadow detection using TensorFlow/Keras",
      "Image preprocessing and augmentation pipeline",
      "Flask-based web interface for uploads",
      "Enhanced image quality metrics",
      "Efficient batch processing",
    ],
    tech: ["Python", "OpenCV", "TensorFlow", "Flask"],
    github: "https://github.com/gayathrinevuri",
    demo: "#",
    color: "from-purple-500 to-pink-500",
    icon: "🔍",
  },
  {
    id: 3,
    title: "Scientific Calculator GUI",
    description:
      "Feature-rich GUI calculator with scientific operations built using Python and Tkinter with event-driven architecture.",
    longDescription: [
      "Full scientific operation set",
      "Event-driven architecture",
      "Modular, reusable code structure",
      "Keyboard shortcut support",
      "Clean Tkinter UI",
    ],
    tech: ["Python", "Tkinter"],
    github: "https://github.com/gayathrinevuri",
    demo: "#",
    color: "from-green-500 to-teal-500",
    icon: "🧮",
  },
];

export const achievements = [
  {
    year: "2024",
    title: "Published Patent",
    subtitle: "Altitude Optimization Using Pythagorean Principles",
    description:
      "Authored and published an innovative patent applying Pythagorean geometry to altitude optimization problems.",
    icon: "📜",
    color: "from-yellow-500 to-orange-500",
  },
  {
    year: "2024",
    title: "DEMUX Hackathon",
    subtitle: "Ranked 43rd among 120 teams",
    description:
      "Competed in DEMUX Hackathon 2024, securing 43rd rank out of 120 participating teams with an innovative solution.",
    icon: "🏆",
    color: "from-primary-500 to-accent-500",
  },
  {
    year: "2024",
    title: "Google Girl Hackathon",
    subtitle: "Participant",
    description:
      "Selected participant in Google Girl Hackathon 2024, collaborating on cutting-edge technology solutions.",
    icon: "🚀",
    color: "from-pink-500 to-rose-500",
  },
];

export const education = [
  {
    degree: "B.Tech – Computer Science (AI & ML)",
    institution: "BVRIT Hyderabad College of Engineering for Women",
    score: "CGPA: 9.21",
    duration: "2023 – 2027",
    icon: "🎓",
    color: "from-primary-500 to-accent-500",
  },
  {
    degree: "Intermediate (MPC)",
    institution: "Deeksha Junior College",
    score: "98.6%",
    duration: "2021 – 2023",
    icon: "📚",
    color: "from-green-500 to-emerald-500",
  },
  {
    degree: "CBSE – Class X",
    institution: "Pallavi Model School",
    score: "93.1%",
    duration: "2019 – 2021",
    icon: "🏫",
    color: "from-orange-500 to-amber-500",
  },
];

export const activities = [
  {
    title: "ACM Student Member",
    description:
      "Active member of the Association for Computing Machinery student chapter, participating in tech talks and workshops.",
    icon: "💡",
    color: "from-blue-500 to-primary-500",
  },
  {
    title: "Vishnu EV Club",
    description:
      "Member of the Electric Vehicles club, exploring sustainable technology and future mobility solutions.",
    icon: "⚡",
    color: "from-green-500 to-teal-500",
  },
  {
    title: "Vishnu School of Music",
    description:
      "Student of music, balancing technical excellence with creative artistic expression.",
    icon: "🎵",
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "Generative AI Workshop – IIT Hyderabad",
    description:
      "Attended a specialized Generative AI workshop at IIT Hyderabad, gaining hands-on experience with LLMs and AI tools.",
    icon: "🤖",
    color: "from-purple-500 to-accent-500",
  },
];
