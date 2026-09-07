export type Project = {
  title: string
  description: string
  image: string
  technologies: string[]
  github?: string
  demo?: string
}

export type JourneyItem = {
  title: string
  place: string
  date: string
  description?: string
}

export const portfolioConfig = {
  profile: {
    name: "Aisha Khairallah",
    firstName: "Aisha",

    role: "Frontend Developer | Web & Mobile",

    intro:
  "Frontend Developer building responsive, user-focused web and mobile experiences with React, TypeScript, and Flutter. I turn ideas into polished interfaces that are clear, reliable, and ready to grow.",

bio:
  "I’m a Frontend Developer focused on building clean, responsive, and thoughtfully structured applications. I enjoy turning real requirements into intuitive user experiences while keeping the code maintainable and the product easy to evolve.",
    location: "Damascus, Syria",

    email: "aishakhairallah262005@gmail.com",

    phone: "+963 983 964 422",

    avatar: "/images/profile.png",
    aboutAvatar: "/images/about-profile.png",

    cv: {
      path: "/documents/Aisha-Khairallah-CV.pdf",
      filename: "Aisha-Khairallah-CV.pdf"
    },

    stats: [
      {
        value: "Web",
        label: "React &\nTypeScript"
      },
      {
        value: "Mobile",
        label: "Flutter &\nDart"
      },
      {
        value: "API",
        label: "REST\nIntegration"
      }
    ]
  },

  social: {
    github: "https://github.com/AishaKhairAllahOIO",
    linkedin:
      "https://www.linkedin.com/in/aisha-khairallah-0bb5b12a7",
    email:
      "mailto:aishakhairallah262005@gmail.com"
  },

  skills: [
    {
      title: "Web Frontend",
      subtitle: "Frontend application development",
      skills: [
        "React",
        "TypeScript",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Vite",
        "Responsive Web Design"
      ]
    },

    {
      title: "Mobile Frontend",
      subtitle: "Cross-platform mobile development",
      skills: [
        "Flutter",
        "Dart"
      ]
    },

    {
      title: "Architecture & Integration",
      subtitle: "Application structure and data flow",
      skills: [
        "Object-Oriented Programming (OOP)",
        "Clean Architecture",
        "SOLID Principles",
        "RESTful APIs",
        "API Integration"
      ]
    },

    {
      title: "Programming Languages",
      subtitle: "Additional programming foundation",
      skills: [
        "C++",
        "Java",
        "Python",
        "PHP"
      ]
    },

    {
      title: "Tools & Workflow",
      subtitle: "Version control and collaboration",
      skills: [
        "Git",
        "GitHub"
      ]
    },

    {
      title: "Professional Skills",
      subtitle: "How I work",
      skills: [
        "Problem Solving",
        "Team Collaboration"
      ]
    }
  ],

  services: [
    {
      title: "Web Frontend Development",

      description:
        "Responsive and maintainable web interfaces built around reusable components and clear application structure.",

      items: [
        "React application development",
        "Responsive interface implementation",
        "Reusable component systems",
        "TypeScript-based frontend development"
      ]
    },

    {
      title: "Mobile Frontend Development",

      description:
        "Cross-platform mobile interfaces and application flows built with Flutter and Dart.",

      items: [
        "Flutter mobile applications",
        "Reusable mobile UI",
        "Responsive screen layouts",
        "Maintainable application structure"
      ]
    },

    {
      title: "API-Driven Interfaces",

      description:
        "Frontend applications connected to REST APIs with structured data handling and reliable user interactions.",

      items: [
        "REST API integration",
        "Client-side data handling",
        "Forms and validation",
        "Application state management"
      ]
    }
  ],

  journey: {
    education: [
      {
        title: "B.Sc. in Information Technology",
        place: "Damascus University",
        date: "2023 — Expected 2028",
        description:
          "Building a broad software engineering foundation while progressing toward a future specialization in Artificial Intelligence."
      },
      {
        title: "Programming Foundations",
        place: "C++ • Java • OOP • Problem Solving",
        date: "2023 — 2024",
        description:
          "Learned core programming and object-oriented concepts, then applied them in a C++ hospital management system and a Java Swing restaurant management application."
      },
      {
        title: "Web & Mobile Development",
        place: "HTML • CSS • JavaScript • Dart • Flutter",
        date: "2024 — 2025",
        description:
          "Built small web projects, moved into cross-platform mobile development, and developed Sakan Go with backend and REST API integration."
      },
      {
        title: "Modern Frontend Engineering",
        place: "React • TypeScript • API-Driven Applications",
        date: "2025 — 2026",
        description:
          "Advanced into component-based frontend development through a school management platform with API integration and an AI-enabled application feature."
      },
      {
        title: "Artificial Intelligence Focus",
        place: "Future Specialization",
        date: "Current Direction",
        description:
          "Developing toward Machine Learning, Deep Learning, Natural Language Processing, Computer Vision, and Neural Networks while strengthening software engineering fundamentals."
      }
    ] as JourneyItem[],

    experience: [
      {
        title: "Hospital Management System",
        place: "C++ • OOP",
        date: "2023 — 2024",
        description:
          "Built a console-based hospital management project to practice programming fundamentals, data handling, and object-oriented problem decomposition."
      },
      {
        title: "Restaurant Management System",
        place: "Java • Swing • OOP",
        date: "2023 — 2024",
        description:
          "Created a desktop restaurant management application with a graphical user interface using Java Swing and object-oriented design."
      },
      {
        title: "Sakan Go Mobile App",
        place: "Flutter • Dart • Backend Integration",
        date: "2024 — 2025",
        description:
          "Built the mobile frontend for a real estate application, integrating backend services and structuring the app around reusable UI and maintainable architecture."
      },
      {
        title: "School Management Web Platform",
        place: "React • TypeScript • REST APIs",
        date: "2025 — 2026",
        description:
          "Developed a multi-module frontend with responsive interfaces, validation, state and server-data handling, API-driven workflows, and integration of an AI-enabled feature."
      }
    ] as JourneyItem[]
  },

  projects: [
    {
      title: "School Management Web Platform",

      description:
        "A multi-module school management frontend built with React and TypeScript, featuring responsive administrative interfaces, forms, validation, state handling, and REST API integration.",

      image:
        "/images/projects/school-management.png",

      technologies: [
        "React",
        "TypeScript",
        "Vite",
        "React Query",
        "Axios",
        "Zustand",
        "Zod"
      ],

      demo: "https://shcoolnotschool.netlify.app/",

      github:
        "https://github.com/AishaKhairAllahOIO/school-management-web-frontend"
    },

    {
      title: "Sakan Go Mobile App",

      description:
        "A Flutter and Dart real estate mobile application integrated with backend services, designed around clear property-browsing flows, reusable UI, REST API communication, and maintainable frontend architecture.",

      image:
        "/images/projects/sakan-go.jpg",

      technologies: [
        "Flutter",
        "Dart",
        "REST API",
        "Clean Architecture"
      ],

      github:
        "https://github.com/AishaKhairAllahOIO/Sakan-Go-mobile-app-.git"
    },

    {
      title: "Personal Portfolio",

      description:
        "A responsive portfolio built with React and TypeScript to present projects, technical skills, and contact information through a clean component-based interface with theme support and motion.",

      image:
        "/images/projects/portfolio.png",

      technologies: [
        "React",
        "TypeScript",
        "Vite",
        "Framer Motion",
        "CSS"
      ],

      demo: "https://aisha-khairallah-portfolio.web.app",

      github:
        "https://github.com/AishaKhairAllahOIO/portfolio-2026"
    }
  ] as Project[],

  contact: {
    title: "Let's Work Together",
    text:
      "I'm open to frontend opportunities across web and mobile development. If you're hiring, collaborating on a product, or would like to discuss my work, feel free to get in touch."
  }
}
