// Project data for the portfolio grid.
// `featured` projects show by default; the rest appear behind the "Show all" toggle.
// Swap `image` to null to render the gradient fallback cover.

export const projects = [
  {
    title: 'Movie Discovery App',
    description:
      'A movie discovery app that lets users browse movies, view details, and save favorites using Firebase authentication.',
    tech: ['Vue 3', 'Pinia', 'Firebase', 'API'],
    liveLink: 'https://moviesdiscoveryapp.netlify.app/',
    codeLink: 'https://github.com/abiodunnoah/movie-discovery-app',
    image: '/images/Movie Discovery.webp',
    featured: true,
  },
  {
    title: 'ShopCo E-commerce',
    description:
      'A modern e-commerce frontend with product listing, cart, checkout flow, and order history.',
    tech: ['Vue 3', 'Pinia', 'Firebase', 'CSS'],
    liveLink: 'https://shopc0-app.netlify.app/',
    codeLink: 'https://github.com/abiodunnoah/Shop.co',
    image: '/images/ShopCo.webp',
    featured: true,
  },
  {
    title: 'ToolScout',
    description:
      'A task-first AI tool finder: describe the job, filter and sort matching tools, compare them side by side, and keep a shortlist.',
    tech: ['Vue 3', 'Pinia', 'Vue Router', 'Tailwind', 'Vitest'],
    liveLink: 'https://toolscoutt.netlify.app/',
    codeLink: 'https://github.com/abiodunnoah/toolscout',
    image: '/images/ToolScout.webp',
    featured: true,
  },
  {
    title: 'Circlo',
    description:
      'A digital Ajo and Esusu platform: create savings circles, track contributions, follow the payout order, and export reports.',
    tech: ['Vue 3', 'Pinia', 'Firebase', 'Chart.js', 'Tailwind'],
    liveLink: '',
    codeLink: 'https://github.com/abiodunnoah/circlo',
    image: '/images/Circlo.webp',
    featured: true,
  },
  {
    title: 'Job Tracker',
    description:
      'A job search dashboard with a drag-and-drop Kanban board, application stats, filters, and Firebase authentication.',
    tech: ['Vue 3', 'Pinia', 'Firebase', 'Vue Router', 'Tailwind'],
    liveLink: '',
    codeLink: 'https://github.com/abiodunnoah/job-tracker-app',
    image: '/images/Job Tracker.webp',
    featured: true,
  },
  {
    title: 'Photo Gallery',
    description:
      'A photo gallery with category filters and search, a full-screen lightbox, and one-click image downloads.',
    tech: ['Vue 3', 'Axios', 'Naive UI', 'FileSaver'],
    liveLink: '',
    codeLink: 'https://github.com/abiodunnoah/vue-photo-gallery',
    image: '/images/Photo Gallery.webp',
    featured: true,
  },
  {
    title: 'Weather App',
    description:
      'A clean weather app that fetches real-time data using a public API with Vue Suspense and watchers.',
    tech: ['Vue 3', 'API', 'Suspense'],
    liveLink: 'https://weatherr-check-app.netlify.app/',
    codeLink: 'https://github.com/abiodunnoah/weather-app',
    image: '/images/Weather App.webp',
    featured: false,
  },
  {
    title: 'Quiz App',
    description:
      'A multiple-choice quiz app with categories, instant answer feedback, progress tracking, and a results screen.',
    tech: ['Vue 3', 'Vue Router', 'GSAP'],
    liveLink: '',
    codeLink: 'https://github.com/abiodunnoah/quize-app',
    image: '/images/Quiz App.webp',
    featured: false,
  },
  {
    title: 'Shows App',
    description:
      'A TV show browser that consumes the Breaking Bad and Rick & Morty APIs using async components and Suspense.',
    tech: ['Vue 3', 'Axios', 'Suspense'],
    liveLink: '',
    codeLink: 'https://github.com/abiodunnoah/shows-app',
    image: '/images/Shows App.webp',
    featured: false,
  },
]

export default projects
