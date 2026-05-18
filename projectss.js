const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack shopping app with cart, auth, and Stripe payments.",
    tech: ["Node.js", "React", "MongoDB", "Stripe"],
    github: "https://github.com/yourusername/ecommerce",
    live: "https://ecommerce-demo.vercel.app",
    featured: true,
  },
  {
    id: 2,
    title: "Task Manager API",
    description: "RESTful API for task management with JWT authentication.",
    tech: ["Express", "PostgreSQL", "JWT"],
    github: "https://github.com/yourusername/task-api",
    live: null,
    featured: true,
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "Real-time weather app using OpenWeather API with charts.",
    tech: ["JavaScript", "Chart.js", "OpenWeather API"],
    github: "https://github.com/yourusername/weather-app",
    live: "https://weather-dash.netlify.app",
    featured: false,
  },
  {
    id: 4,
    title: "Blog CMS",
    description: "Headless CMS with markdown support and admin panel.",
    tech: ["Node.js", "Express", "SQLite"],
    github: "https://github.com/yourusername/blog-cms",
    live: null,
    featured: false,
  },
];

module.exports = projects;
