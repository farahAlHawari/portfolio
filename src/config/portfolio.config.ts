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

export function assetPath(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`
}

export const portfolioConfig = {
  profile: {
    name: "Farah Al Hawari",
    firstName: "Farah",
    role: "Frontend Developer | Flutter Developer",
    intro:
      "Frontend Developer building responsive, accessible web applications with React and TypeScript, and cross-platform mobile experiences with Flutter.",
    bio:
      "I'm a fifth-year Software Engineering student and Frontend Developer with hands-on experience in React, TypeScript, JavaScript, and Flutter. I enjoy turning real requirements into clear, maintainable interfaces and working with APIs, state management, and collaborative teams.",
    location: "Damascus, Syria",
    email: "farahalhawari000@gmail.com",
    phone: "+963 959 296 517",
    avatar: "images/farah.jpg",
    aboutAvatar: "images/farah.jpg",
    cv: {
      path: "documents/Farah-Al-Hawari-CV.docx",
      filename: "Farah-Al-Hawari-CV.docx"
    },
    stats: [
      { value: "Web", label: "React &\nTypeScript" },
      { value: "Mobile", label: "Flutter &\nDart" },
      { value: "API", label: "REST\nIntegration" }
    ]
  },

  social: {
    github: "https://github.com/farahAlHawari",
    linkedin: "",
    email: "mailto:farahalhawari000@gmail.com"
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
        "Tailwind CSS",
        "MUI",
        "shadcn/ui",
        "Responsive Design"
      ]
    },
    {
      title: "Mobile Frontend",
      subtitle: "Cross-platform mobile development",
      skills: ["Flutter", "Dart", "BLoC", "Cubit"]
    },
    {
      title: "Architecture & Integration",
      subtitle: "Application structure and data flow",
      skills: [
        "RESTful APIs",
        "Frontend–Backend Integration",
        "Clean Architecture",
        "Firebase",
        "Zustand",
        "TanStack Query",
        "React Router",
        "Zod"
      ]
    },
    {
      title: "Tools & Workflow",
      subtitle: "Version control and collaboration",
      skills: ["Git", "GitHub", "Postman", "Swagger", "VS Code", "Agile"]
    },
    {
      title: "Professional Skills",
      subtitle: "How I work",
      skills: ["Problem Solving", "Team Collaboration", "Communication"]
    }
  ],

  services: [
    {
      title: "Web Frontend Development",
      description: "Responsive and maintainable web interfaces built around reusable components and clear application structure.",
      items: [
        "React application development",
        "Responsive interface implementation",
        "Reusable component systems",
        "TypeScript-based frontend development"
      ]
    },
    {
      title: "Mobile Frontend Development",
      description: "Cross-platform mobile interfaces and application flows built with Flutter and Dart.",
      items: [
        "Flutter mobile applications",
        "Reusable mobile UI",
        "Responsive screen layouts",
        "Maintainable application structure"
      ]
    },
    {
      title: "API-Driven Interfaces",
      description: "Frontend applications connected to REST APIs with structured data handling and reliable user interactions.",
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
        title: "Bachelor of Engineering in Software Engineering",
        place: "Damascus University",
        date: "2022 — Expected 2027",
        description: "Studying software engineering principles, application development, databases, and collaborative project delivery."
      },
      {
        title: "Frontend Development Training",
        place: "Sanad Youth – Freelancers Hub",
        date: "Sep 13 – Dec 10, 2026",
        description: "Completed 120 hours of practical training supported by Abdul Aziz Al Ghurair Refugee Education Fund and GlocalShift, covering HTML, CSS, JavaScript, React, and TypeScript."
      },
      {
        title: "Academic and Team Projects",
        place: "React • TypeScript • Flutter • Dart",
        date: "2025 — 2026",
        description: "Built Mouna and Kanbot as web projects, and developed Senni and Kun Awnan as Flutter team applications."
      }
    ] as JourneyItem[],

    experience: [
      {
        title: "Frontend Developer Trainee",
        place: "Sanad Youth – Freelancers Hub",
        date: "Sep 13 – Dec 10, 2026",
        description: "Completed 120 hours of practical frontend development training and applied it through the Mouna team project and Kanbot individual project."
      },
      {
        title: "Technical Volunteer",
        place: "IHH Youth Syria",
        date: "2026 – Present",
        description: "Support technical activities and contribute to the organization's digital initiatives."
      },
      {
        title: "Volunteer",
        place: "RBCs Team",
        date: "2026 – Present",
        description: "Write lecture content for educational sessions and contribute to the ITScreen4 project."
      }
    ] as JourneyItem[]
  },

  projects: [
    {
      title: "Mouna – E-commerce Platform",
      description: "A team-built, Arabic e-commerce platform connecting customers with grandmothers offering traditional homemade food and products. It includes a customer storefront and a separate administration dashboard for catalog, orders, subscriptions, and delivery operations.",
      image: "images/projects/mouna.jpg",
      technologies: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui", "REST APIs", "Zustand", "React Router", "Zod"],
      github: "https://github.com/farahAlHawari/mouneh"
    },
    {
      title: "Kanbot – AI Project Management",
      description: "An individual AI-powered sprint and task management application with a product backlog, Kanban boards, sprint planning, drag-and-drop workflows, and an AI assistant for generating tasks and summaries.",
      image: "images/projects/kanbot-board.png",
      technologies: ["React", "TypeScript", "MUI", "React Router", "Zustand", "TanStack Query", "Zod"],
      github: "https://github.com/farahAlHawari/kanbot"
    },
    {
      title: "Senni – Dental Clinic App",
      description: "An academic team mobile application for dental clinics that supports booking, check-in, treatment plans, medical archives, billing, notifications, and Arabic/English localization.",
      image: "images/projects/senni.jpg",
      technologies: ["Flutter", "Dart", "BLoC", "Clean Architecture", "Dio", "Firebase Cloud Messaging", "REST APIs"]
    },
    {
      title: "Kun Awnan – Charity App",
      description: "An academic team charity management application that connects donors, volunteers, and beneficiaries, with campaigns, sponsorship programs, donations, assistance requests, and volunteer management.",
      image: "images/projects/kun-awnan.jpg",
      technologies: ["Flutter", "Dart", "BLoC", "Dio", "Firebase", "Easy Localization"]
    }
  ] as Project[],

  contact: {
    title: "Let's Work Together",
    text: "I'm open to frontend opportunities across web and mobile development. If you're hiring, collaborating on a product, or would like to discuss my work, feel free to get in touch."
  }
}
