export const projects = [
  {
    title: "LoanLink — Microloan Management System",
    slug: "loanlink",
    description:
      "A MERN stack microloan platform where borrowers apply for loans, managers and admins review applications, and repayments are processed with Stripe.",
    detailedDescription:
      "LoanLink was built to digitise the microloan workflow: publishing loan products, receiving borrower applications, reviewing and approving them, and tracking repayments in one system. It has three role-based dashboards (borrower, manager and admin), protected APIs with JWT authentication, Stripe payment and repayment intents, user management with role changes and account suspension, and email/Google sign-in. The client and server live in separate repositories and are deployed on Netlify and Vercel/Railway.",
    tech: ["React", "Vite", "React Router", "Tailwind CSS", "Firebase Auth", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Stripe"],
    liveLink: "https://loan-link-frontend.netlify.app",
    sourceLink: "https://github.com/taiebasanjida/loan-client",
    serverLink: "https://github.com/taiebasanjida/loan-server",
    credentials: [
      { role: "Admin", email: "admin@loanlink.com", password: "Admin1234" },
      { role: "Manager", email: "manager@example.com", password: "Manager1234" },
    ],
    images: [
      { src: "/projects/loanlink/1.jpg", alt: "LoanLink microloan platform" },
      { src: "/projects/loanlink/2.jpg", alt: "Saving and growing money with microloans" },
      { src: "/projects/loanlink/3.jpg", alt: "Online loan payment" },
    ],
    challenges: [
      "Three user roles (borrower, manager, admin) with role-protected dashboards and APIs",
      "Loan application review workflow with approval status management",
      "Stripe payment-intent and repayment-intent endpoints with repayment records",
      "Admin user management: role changes and account suspension/unsuspension",
      "Email/password and Google authentication with password-reset flow",
    ],
    futurePlans: [
      "Add an EMI/installment calculator with a visual repayment schedule and overdue reminders",
      "Add borrower KYC document upload and an application-status timeline with notifications",
      "Add admin analytics for disbursement, repayment and default rates with downloadable reports",
    ],
  },
  {
    title: "Taieba Academy — Learn and Teach",
    slug: "taieba-academy",
    description:
      "A MERN stack learning platform where learners discover and enroll in courses, and instructors publish and manage their own courses.",
    detailedDescription:
      "Taieba Academy was built around the idea 'Learn faster. Teach better. Grow together.' Learners can browse and filter courses, view details and enroll, while instructors get a dashboard to add, update and delete their own courses. It uses Firebase authentication (email/password and Google) with protected routes, TanStack React Query for data fetching, and a Node.js/Express/MongoDB REST API with Firebase Admin verification, deployed serverlessly. It also includes dark/light theme, toast feedback, animations and supporting pages such as Blog, Support and Documentation.",
    tech: ["React", "Vite", "React Router", "Tailwind CSS", "Firebase", "TanStack Query", "Axios", "Node.js", "Express.js", "MongoDB", "Mongoose"],
    liveLink: "https://taieba-academy.netlify.app",
    sourceLink: "https://github.com/taiebasanjida/taieba-academy-client-side",
    serverLink: "https://github.com/taiebasanjida/taieba-academy-server-side",
    images: [
      { src: "/projects/taieba-academy/1.jpg", alt: "Taieba Academy learning platform" },
      { src: "/projects/taieba-academy/2.jpg", alt: "Online learning workspace" },
      { src: "/projects/taieba-academy/library.jpg", alt: "Library bookshelves" },
    ],
    challenges: [
      "Course browsing with category filtering, course details and enrollment flow",
      "Learner dashboard for enrolled courses and instructor dashboard with full course CRUD",
      "Firebase authentication with protected routes and Firebase Admin token verification on the server",
      "REST APIs for courses, enrollments, my-courses and enrollment-status checks",
      "Responsive UI with dark/light theme, animations and toast feedback",
    ],
    futurePlans: [
      "Add lesson/video playback with per-lesson completion and real progress percentages",
      "Add paid-course checkout, instructor earnings and downloadable completion certificates",
      "Add course reviews/ratings, quizzes and instructor analytics",
    ],
  },
  {
    title: "Productive Apps — App Store",
    slug: "productive-apps",
    description:
      "A React app-store showcase to browse demo productivity apps, inspect ratings and downloads, simulate installation, and manage installed apps.",
    detailedDescription:
      "Productive Apps ('We Build Productive Apps') is a React single-page application that recreates an app-store experience: a home page with store buttons and trust cards, an All Apps page with live search, an app-details page with a Recharts rating-breakdown chart, and an Installations page where simulated installs are stored in localStorage and can be sorted or uninstalled. It was built to practise React routing, state management and data visualisation with a clean, responsive UI.",
    tech: ["React 19", "Vite", "React Router", "Tailwind CSS", "DaisyUI", "Recharts", "React Toastify"],
    liveLink: "https://verdant-zabaione-1654c1.netlify.app",
    sourceLink: "https://github.com/taiebasanjida/assignment-8",
    images: [
      { src: "/projects/productive-apps/1.png", alt: "Productive Apps home page" },
      { src: "/projects/productive-apps/2.webp", alt: "Demo productivity app" },
      { src: "/projects/productive-apps/3.webp", alt: "Demo productivity app" },
    ],
    challenges: [
      "Twelve demo apps with ratings, reviews and download counts in a local data layer",
      "Live title search with loading and 'No App Found' states",
      "App-details route with a Recharts vertical bar chart for the 1-5 star review breakdown",
      "Simulated installation persisted in localStorage with toast feedback, sorting and uninstall",
    ],
    futurePlans: [
      "Connect a real backend/API for apps, users, reviews and installation records",
      "Add categories, advanced filtering/sorting, screenshots and related-app recommendations",
      "Add authentication, a developer submission/admin panel and real store links",
    ],
  },
  {
    title: "Pet Care — Winter Pet Care Services",
    slug: "pet-care",
    description:
      "A winter-focused pet-care service showcase with priced services, seasonal care tips, an expert team section and an outdoor safety checklist.",
    detailedDescription:
      "Pet Care helps pet owners find seasonal winter services such as coat fitting, grooming and paw treatment, senior-pet health checkups and heated outdoor shelter installation, each with pricing and ratings. The page also shares winter-care tips (paw protection, diet, outdoor time, warm bedding), introduces an expert team of veterinary, grooming, nutrition and animal-behaviour specialists, and ends with an outdoor pet-safety checklist. It was built as a visually rich, responsive service-showcase page.",
    tech: ["Frontend Development", "Responsive Design", "Netlify"],
    liveLink: "https://petcare-programming-hero.netlify.app",
    images: [
      { src: "/projects/pet-care/1.png", alt: "Winter coat fitting service for dogs" },
      { src: "/projects/pet-care/2.png", alt: "Winter pet care service" },
      { src: "/projects/pet-care/3.png", alt: "Winter pet care service" },
    ],
    challenges: [
      "Six priced and rated winter services presented in a clear card layout",
      "Seasonal care tips and an outdoor pet-safety checklist for owners",
      "Expert-team section covering veterinary, grooming, nutrition and behaviour specialists",
      "Fully responsive layout deployed on Netlify",
    ],
    futurePlans: [
      "Add service-detail pages with online booking and appointment-time selection",
      "Add search/filtering by pet type, service category, price and rating",
      "Add customer reviews, provider profiles and a booking confirmation flow",
    ],
  },
  {
    title: "Green Earth — Plant a Tree, Grow a Future",
    slug: "green-earth",
    description:
      "A tree-plantation campaign and plant-shopping interface with API-loaded plants, category filtering, a cart and a donation form.",
    detailedDescription:
      "Green Earth promotes a mission to plant one million trees, restore habitats and improve air quality. Plant categories and cards are loaded dynamically from the Programming Hero Open API with the Fetch API, users can filter by category, open a detail modal for each plant, and add plants to a cart with a running total. It also includes campaign impact statistics and a donation form. The project was built to practise ES6 JavaScript, async/await and API integration without a frontend framework.",
    tech: ["HTML5", "JavaScript (ES6+)", "Fetch API", "Tailwind CSS", "DaisyUI"],
    liveLink: "https://taiebasanjida.github.io/global-tress/",
    sourceLink: "https://github.com/taiebasanjida/global-tress",
    images: [
      { src: "/projects/green-earth/1.png", alt: "Green Earth tree plantation campaign" },
      { src: "/projects/green-earth/forest.jpg", alt: "Green forest" },
      { src: "/projects/green-earth/3.jpg", alt: "Growing green plants" },
    ],
    challenges: [
      "Plant categories and cards loaded dynamically from a public REST API",
      "Category filtering with loading spinner and empty-result state",
      "Plant detail modal with image, full description, category and price",
      "Add-to-cart, remove-from-cart and cart total calculation in vanilla JavaScript",
    ],
    futurePlans: [
      "Add checkout/payment, order confirmation, quantity controls and cart persistence",
      "Add search, price/category sorting and a real donation backend with donor records",
      "Show planting locations, tree-survival updates and a donor impact dashboard",
    ],
  },
  {
    title: "Emergency Service Directory",
    slug: "emergency-hotline",
    description:
      "A Bangladesh emergency-service directory with helpline cards, favourites, copy-to-clipboard, a simulated call system and call history.",
    detailedDescription:
      "Emergency Service Directory puts Bangladesh government and public helplines 'at your fingertip' — National Emergency, Fire Service, Ambulance, Police, Women & Child, Anti-Corruption and more — each as a card with a category badge. Users can favourite services, copy numbers with the Clipboard API, and place simulated calls that deduct coins from a starting balance, with every call recorded in a history panel. It was built to practise JavaScript DOM manipulation and event handling.",
    tech: ["HTML5", "JavaScript", "Tailwind CSS", "DaisyUI", "Font Awesome"],
    liveLink: "https://taiebasanjida.github.io/emergency-hotline/",
    sourceLink: "https://github.com/taiebasanjida/emergency-hotline",
    images: [
      { src: "/projects/emergency-hotline/cover.png", alt: "Emergency Service Directory" },
      { src: "/projects/emergency-hotline/cover2.png", alt: "Fire Service helpline" },
      { src: "/projects/emergency-hotline/cover3.png", alt: "Ambulance helpline" },
    ],
    challenges: [
      "Nine emergency service cards with category badges in a responsive layout",
      "Favourite/heart button with a live header counter",
      "Copy-number button using the Clipboard API with a copy counter",
      "Simulated call system: 100 starting coins, 20 coins per call, blocked below 20",
      "Call-history panel with service name, number, time and clear button",
    ],
    futurePlans: [
      "Replace simulated calls with real tel: links and persist favourites/history in localStorage",
      "Add search, category filtering and Bangla/English language switching",
      "Add district-wise hospital, police-station and fire-station contacts with map links",
    ],
  },
];
