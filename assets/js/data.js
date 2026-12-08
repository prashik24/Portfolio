/**
 * =========================================================================
 * PRASHIK HUMANE - PORTFOLIO CONFIGURATION & DATA
 * =========================================================================
 * 
 * Edit this file to update any information across your entire portfolio website!
 * You don't need to touch HTML or CSS to change text, projects, or links.
 */

const portfolioData = {
  // -----------------------------------------------------------------------
  // 1. PERSONAL INFORMATION
  // -----------------------------------------------------------------------
  personal: {
    name: "Prashik Humane",
    pronouns: "He/Him",
    role: "Full-Stack Software Engineer & Competitive Programmer",
    currentInstitution: "Indian Institute of Information Technology (IIIT), Lucknow",
    degree: "B.Tech in Computer Science & Business (2023 - 2027)",
    cgpa: "8.0",
    location: "Lucknow, India",
    email: "prashikhumane744@gmail.com",
    phone: "+91-8262049540",
    availableForHire: true,
    statusText: "Final Year Undergrad • Open to Full-Time Software Engineering Roles & Opportunities",
    tagline: "Engineering resilient full-stack systems, intelligent AI platforms, and algorithmic solutions with precision.",
    aboutShort: "Final year Computer Science and Business undergraduate at IIIT Lucknow with strong algorithmic fundamentals and proven full-stack product building experience. CodeChef 4★ (1800 peak) and Codeforces Specialist (1572 max).",
    aboutFull: `I am a Computer Science & Business undergraduate at the Indian Institute of Information Technology (IIIT), Lucknow. My expertise bridges scalable web application architecture, real-time systems, and AI integration with high-level competitive programming rigor.
    
    With 575+ algorithmic problems solved and 2,000+ active GitHub contributions, I build software that is both architecturally sound and performance-optimized. I have designed end-to-end platforms ranging from AI-powered travel planners (integrating Gemini AI and FastAPI microservices) to secure e-commerce systems with role-based access control and payment gateways.`,
    
    resumePdfPath: "assets/resume.pdf",

    // Social & Profile Links
    socials: {
      portfolio: "https://prashik-portfolio.onrender.com",
      github: "https://github.com/prashik24",
      linkedin: "https://www.linkedin.com/in/prashik-humane-510728289/",
      email: "mailto:prashikhumane744@gmail.com",
      phone: "tel:+918262049540",
      leetcode: "https://leetcode.com/u/prashik24",
      codechef: "https://www.codechef.com/users/whyitsme",
      codeforces: "https://codeforces.com/profile/whyitsme"
    }
  },

  // -----------------------------------------------------------------------
  // 2. KEY METRICS & STATS
  // -----------------------------------------------------------------------
  stats: [
    { label: "CodeChef Rating", value: "1800", subtitle: "4★ Star Coder", highlight: true, icon: "star" },
    { label: "Codeforces Rating", value: "1572", subtitle: "Specialist Rank", highlight: true, icon: "trophy" },
    { label: "Problems Solved", value: "575+", subtitle: "Across Top Platforms", highlight: false, icon: "code" },
    { label: "GitHub Activity", value: "2000+", subtitle: "Annual Contributions", highlight: false, icon: "git-commit" },
    { label: "Official Contests", value: "50+", subtitle: "Competitive Matches", highlight: false, icon: "award" },
    { label: "Current CGPA", value: "8.0", subtitle: "IIIT Lucknow (B.Tech)", highlight: false, icon: "book-open" }
  ],

  // -----------------------------------------------------------------------
  // 3. FEATURED PROJECTS (Main projects OnTrip & ShopKart prioritized at top)
  // -----------------------------------------------------------------------
  projects: [
    {
      id: "ontrip",
      title: "OnTrip – AI Travel Planning Platform",
      category: "fullstack",
      categoryLabel: "AI / ML & Full Stack",
      featured: true,
      image: "assets/images/ontrip.png",
      shortDescription: "An AI-powered travel operating system that helps users plan multi-day trips, discover destinations, join travel communities, find travel buddies, connect with travel planners, and book trips & vehicles with real-time Socket.io messaging.",
      technologies: ["React 19", "Node.js", "Express", "MongoDB", "Socket.io", "Gemini AI", "FastAPI", "Scikit-learn", "Razorpay"],
      deployment: {
        platform: "Render",
        status: "Live",
        liveUrl: "https://ontrip-frontend.onrender.com/"
      },
      highlights: [
        "Automated multi-day itinerary generation using Google Gemini AI, integrating route maps, dynamic cost estimates, and automated trip vehicle bookings.",
        "Enabled bidirectional real-time host messaging via Socket.io and built a social community feed for finding travel buddies and bookmarking trips.",
        "Integrated Razorpay checkout, automated jsPDF invoice generation, and scheduled Node-Cron trip alerts.",
        "Enforced authentication via Google OAuth 2.0, Brevo OTP verification, HTTP-only JWT cookies, and Express RBAC.",
        "Engineered a hybrid recommendation pipeline via FastAPI and Scikit-learn (TF-IDF, Cosine Similarity) with a resilient Node.js native vector fallback to guarantee zero downtime."
      ],
      links: {
        github: "https://github.com/prashik24/ontrip",
        demo: "https://ontrip-frontend.onrender.com/"
      },
      stats: {
        aiEngine: "Google Gemini 1.5",
        realtime: "Socket.io WebSockets",
        security: "HTTP-Only JWT + RBAC",
        mlPipeline: "FastAPI + Cosine Sim"
      }
    },
    {
      id: "shopkart",
      title: "ShopKart – Full-Stack E-Commerce Platform",
      category: "fullstack",
      categoryLabel: "Full-Stack Web & Payments",
      featured: true,
      image: "assets/images/shopkart.jpg",
      shortDescription: "Production-grade e-commerce application engineered with catalog filtering, persistent cart state, Brevo OTP auth, complete admin inventory management, and client-side caching.",
      technologies: ["React 19", "Node.js", "Express", "MongoDB Atlas", "Razorpay", "JWT", "Bcrypt", "Brevo"],
      deployment: {
        platform: "Render",
        status: "Live",
        liveUrl: "https://shopkart-fontent.onrender.com/"
      },
      highlights: [
        "Engineered an e-commerce platform with catalog filters, persistent cart state, and order progress bars.",
        "Implemented user authentication with Brevo email OTPs, bcrypt hashing, and role-separated JWT cookie sessions.",
        "Built an admin dashboard for full product inventory CRUD operations, order status updates, and payment logs.",
        "Integrated client-side localStorage caching with a 10-minute TTL to reduce redundant database queries."
      ],
      links: {
        github: "https://github.com/prashik24/ShopKart",
        demo: "https://shopkart-fontent.onrender.com/"
      },
      stats: {
        cacheTTL: "10-min Client TTL",
        auth: "Brevo OTP + Bcrypt",
        payments: "Razorpay Checkout",
        admin: "Full Inventory CRUD"
      }
    },
    {
      id: "krishisahay",
      title: "KrishiSahay UP – Voice-First Mandi Intelligence",
      category: "fullstack",
      categoryLabel: "FastAPI & Voice AI",
      featured: true,
      image: "assets/images/krishisahay.jpg",
      shortDescription: "Voice-first mandi intelligence platform for Uttar Pradesh farmers combining verified Agmarknet 2.0 market prices, central MSP distress guardrails, district road-route comparisons, and Hindi voice advisory without fabricated data.",
      technologies: ["FastAPI", "Python", "HTML5 / CSS3 / JS", "Upstash Redis", "PostGIS", "Sarvam Voice AI", "Agmarknet 2.0", "OSRM"],
      deployment: {
        platform: "Render",
        status: "Live",
        liveUrl: "https://krishisahay-up-1.onrender.com/"
      },
      highlights: [
        "Integrated direct Agmarknet 2.0 Uttar Pradesh imports with Upstash Redis archival, reporting freshness tracking, and deterministic central MSP distress signal alerts.",
        "Built voice-first Hindi advisory via Sarvam Saaras realtime WebSocket ASR and Bulbul TTS alongside verified Twilio IVR and WhatsApp webhooks.",
        "Engineered district-aware mandi route and net-proceeds comparisons powered by PostGIS spatial lookups, reviewed Bhuvan pins, and OSRM road distances.",
        "Connected read-only UP AgriDarshan scheme feeds with 6-hour caching and strict data-integrity limits that surface unavailable records transparently."
      ],
      links: {
        github: "https://github.com/prashik24/krishisahay-up",
        demo: "https://krishisahay-up-1.onrender.com/"
      },
      stats: {
        backend: "FastAPI + WebSockets",
        voiceAI: "Sarvam ASR & TTS",
        marketFeed: "Agmarknet 2.0 UP",
        routing: "PostGIS + OSRM"
      }
    },
    {
      id: "amazon",
      title: "Amazon Homepage Clone",
      category: "frontend",
      categoryLabel: "Frontend & Pure JS",
      featured: false,
      image: "assets/images/amazon.jpg",
      shortDescription: "A responsive front-end replica of the Amazon e-commerce homepage crafted with pure HTML5, CSS3, and JavaScript, focusing on multi-tier sticky navigation, banner carousels, and responsive layouts.",
      technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Responsive Grid", "CSS Flexbox"],
      deployment: {
        platform: "GitHub Pages",
        status: "Live",
        liveUrl: "https://prashik24.github.io/Amazon/"
      },
      highlights: [
        "Replicated the look and feel of the Amazon homepage with high visual fidelity without external UI libraries.",
        "Designed complex multi-tier responsive header, department dropdowns, and search bar layout.",
        "Engineered smooth banner sliders and fluid responsive CSS Grid product category tiles.",
        "Achieved fast initial load times and seamless cross-browser compatibility across mobile and desktop."
      ],
      links: {
        github: "https://github.com/prashik24/Amazon",
        demo: "https://prashik24.github.io/Amazon/"
      },
      stats: {
        stack: "Pure HTML5 / CSS3 / JS",
        architecture: "Zero-dependency Frontend",
        layout: "CSS Grid & Flexbox",
        host: "GitHub Pages Live"
      }
    }
  ],

  // -----------------------------------------------------------------------
  // 3.5. OPEN SOURCE CONTRIBUTIONS
  // -----------------------------------------------------------------------
  openSource: [
    {
      organization: "NumPy",
      repo: "numpy/numpy",
      repoUrl: "https://github.com/numpy/numpy",
      role: "Open Source Contributor",
      period: "November 2026 – Present",
      status: "Merged Upstream",
      summary: "Contributed two bug fixes to NumPy, an established open-source numerical computing library.",
      prs: [
        {
          number: "PR #33468",
          url: "https://github.com/numpy/numpy/pull/33468",
          status: "Merged",
          title: "Fixed degenerate domain inference in Polynomial.fromroots, preventing division-by-zero warnings and NaN coefficients for single or repeated roots.",
          module: "numpy.polynomial",
          tag: "Bug Fix & Math Logic"
        },
        {
          number: "PR #33457",
          url: "https://github.com/numpy/numpy/pull/33457",
          status: "Merged",
          title: "Fixed MaskedArray.put issues involving value repetition, multidimensional indexing and hard-mask handling.",
          module: "numpy.ma",
          tag: "Core Indexing & Masking"
        }
      ],
      highlights: "Added regression tests, addressed maintainer feedback, and contributed fixes merged into NumPy's main branch."
    }
  ],

  // -----------------------------------------------------------------------
  // 4. ACHIEVEMENTS & COMPETITIVE PROGRAMMING
  // -----------------------------------------------------------------------
  achievements: [
    {
      platform: "CodeChef",
      title: "CodeChef 4★ (Four Star)",
      badge: "4★ 1800 Peak",
      rating: "Peak Rating: 1800",
      description: "Consistent high-ranking performer in rated Division 2 contests solving advanced algorithmic problems.",
      icon: "star",
      url: "https://www.codechef.com/users/whyitsme",
      accent: "#f59e0b"
    },
    {
      platform: "Codeforces",
      title: "Codeforces Specialist",
      badge: "Specialist 1572 Max",
      rating: "Max Rating: 1572",
      description: "Competed in high-intensity global rounds solving intricate combinatorics, dynamic programming, and greedy algorithms.",
      icon: "zap",
      url: "https://codeforces.com/profile/whyitsme",
      accent: "#06b6d4"
    },
    {
      platform: "LeetCode",
      title: "LeetCode Active Contestant",
      badge: "1491 Max Rating",
      rating: "Max Rating: 1491",
      description: "Solved hundreds of Data Structures & Algorithms problems across graphs, trees, DP, and system concurrency.",
      icon: "award",
      url: "https://leetcode.com/u/prashik24",
      accent: "#eab308"
    },
    {
      platform: "GitHub",
      title: "2,000+ Contributions",
      badge: "Consistent Builder",
      rating: "2000+ commits / PRs",
      description: "Maintained active daily development consistency, building open-source projects, APIs, and microservices.",
      icon: "git-commit",
      url: "https://github.com/prashik24",
      accent: "#10b981"
    },
    {
      platform: "GitHub",
      title: "Pair Extraordinaire",
      badge: "GitHub Achievement",
      rating: "Co-authored Contributor",
      description: "Awarded by GitHub for collaborative development and co-authored contributions merged via pull requests.",
      icon: "git-pull-request",
      url: "https://github.com/prashik24?tab=achievements",
      accent: "#6366f1"
    },
    {
      platform: "NumPy",
      title: "NumPy Open Source Contributor",
      badge: "2 PRs Merged Upstream",
      rating: "PR #33468 & PR #33457",
      description: "Contributed regression-tested bug fixes to NumPy's core polynomial and masked array modules, merged into main.",
      icon: "git-merge",
      url: "https://github.com/numpy/numpy/pulls?q=is%3Apr+author%3Aprashik24+is%3Amerged",
      linkLabel: "View Merged PRs",
      accent: "#4dabcf"
    },
    {
      platform: "Adobe",
      title: "Adobe University Hackathon",
      badge: "Round 1 Qualified",
      rating: "MCQ + Coding OA Cleared",
      description: "Selected among thousands of nationwide participants by clearing the rigorous Adobe technical assessment.",
      icon: "shield-check",
      url: "https://d2c-cdn-mumbai.s3.ap-south-1.amazonaws.com/lambda-pdfs/certificate-images/a2b42c39-b4f2-432b-8d95-6e4eb125ba59.pdf",
      accent: "#ef4444"
    },
    {
      platform: "Naukri",
      title: "Naukri Campus Young Turks",
      badge: "99.98 & 98.88 %ile",
      rating: "2025: 99.98%ile • 2026: 98.88%ile",
      description: "Awarded Certificates of Merit in India's largest skill contest for scoring 99.98 percentile (2025) and 98.88 percentile (2026).",
      icon: "award",
      links: [
        {
          label: "2026 Certificate",
          url: "assets/certificates/naukri-young-turks-2026.pdf",
          verifyUrl: "https://www.naukri.com/campus/certificates/young_turks26_round_1_achievement/v0/6acf4a5c96ebe313e740d622?utm_source=certificate&utm_medium=copy&utm_campaign=6acf4a5c96ebe313e740d622"
        },
        {
          label: "2025 Certificate",
          url: "assets/certificates/naukri-young-turks-2025.pdf",
          verifyUrl: "https://www.naukri.com/campus/certificates/young_turks25_round_1_achievement/v0/68d9a6a1fac35327673df5bb?utm_source=certificate&utm_medium=copy&utm_campaign=68d9a6a1fac35327673df5bb"
        }
      ],
      accent: "#2563eb"
    },
    {
      platform: "AlgoUniversity",
      title: "Advanced Graphs Certification",
      badge: "Certified",
      rating: "Module Mastery",
      description: "Completed intensive specialized training on advanced graph theory, network flows, shortest path algorithms, and DSU.",
      icon: "check-circle",
      url: "https://github.com/prashik24",
      accent: "#8b5cf6"
    }
  ],

  // -----------------------------------------------------------------------
  // 5. TECHNICAL SKILLS
  // -----------------------------------------------------------------------
  skills: {
    categories: [
      {
        id: "languages",
        title: "Programming Languages",
        icon: "terminal",
        items: [
          { name: "C++", level: "Advanced", tag: "DSA & CP" },
          { name: "JavaScript (ES6+)", level: "Advanced", tag: "Full-Stack" },
          { name: "TypeScript", level: "Proficient", tag: "Type-Safe Web" },
          { name: "Python", level: "Proficient", tag: "ML & Backend" },
          { name: "SQL", level: "Proficient", tag: "Relational DB" },
          { name: "HTML5 / CSS3", level: "Advanced", tag: "Frontend" }
        ]
      },
      {
        id: "frameworks",
        title: "Frameworks & Libraries",
        icon: "layers",
        items: [
          { name: "React 19", level: "Advanced", tag: "Frontend UI" },
          { name: "Next.js", level: "Proficient", tag: "Full-Stack / SSR" },
          { name: "Node.js", level: "Advanced", tag: "Runtime" },
          { name: "Express.js", level: "Advanced", tag: "REST APIs" },
          { name: "FastAPI", level: "Proficient", tag: "Microservices" },
          { name: "Scikit-learn", level: "Proficient", tag: "ML & Vectors" },
          { name: "Socket.io", level: "Proficient", tag: "Real-time Web" },
          { name: "Vite", level: "Proficient", tag: "Build Tooling" }
        ]
      },
      {
        id: "databases_devops",
        title: "Databases, Cloud & DevOps",
        icon: "database",
        items: [
          { name: "MongoDB / Atlas", level: "Advanced", tag: "NoSQL" },
          { name: "MySQL", level: "Proficient", tag: "RDBMS" },
          { name: "Docker", level: "Working", tag: "Containerization" },
          { name: "Git & GitHub", level: "Advanced", tag: "Version Control" },
          { name: "Postman", level: "Advanced", tag: "API Testing" },
          { name: "Render", level: "Proficient", tag: "Cloud Deployment" }
        ]
      },
      {
        id: "core_concepts",
        title: "Core CS Fundamentals",
        icon: "cpu",
        items: [
          { name: "Data Structures & Algorithms", level: "Advanced", tag: "575+ Solved" },
          { name: "Object-Oriented Programming (OOP)", level: "Advanced", tag: "Clean Architecture" },
          { name: "Database Management Systems (DBMS)", level: "Advanced", tag: "ACID, Indexing" },
          { name: "Operating Systems (OS)", level: "Proficient", tag: "Concurrency, Memory" },
          { name: "JWT & Security Protocols", level: "Advanced", tag: "RBAC, HTTP-only" },
          { name: "Machine Learning Concepts", level: "Proficient", tag: "TF-IDF, Vectors" }
        ]
      }
    ]
  },

  // -----------------------------------------------------------------------
  // 6. EDUCATION
  // -----------------------------------------------------------------------
  education: [
    {
      institution: "Indian Institute of Information Technology (IIIT), Lucknow",
      logo: "assets/images/logos/iiit-lucknow.png",
      degree: "B.Tech in Computer Science and Business",
      period: "2023 – 2027",
      score: "CGPA: 8.0",
      location: "Lucknow, India",
      details: [
        "Core coursework: Data Structures, Analysis of Algorithms, DBMS, Operating Systems, Computer Networks, Software Engineering, Business Analytics.",
        "Active member of student leadership organizations and technical societies."
      ],
      current: true
    },
    {
      institution: "St. Peter’s School",
      logo: "assets/images/logos/st-paul-nagpur.png",
      degree: "Higher Secondary Certificate (HSC – Maharashtra State Board)",
      period: "2022",
      score: "Score: 94.5%",
      location: "Nagpur, India",
      details: [
        "Major in Science stream (Physics, Chemistry, Mathematics, Computer Science).",
        "Graduated in the top percentile of the state board."
      ],
      current: false
    },
    {
      institution: "Sunny’s Spring Dale School",
      logo: "assets/images/logos/sunnys-spring-dale.png",
      degree: "Secondary School Examination (CBSE Class X)",
      period: "2020",
      score: "Score: 90.0%",
      location: "Bhandara, India",
      details: [
        "Exemplary performance across Mathematics, Science, and Social Sciences."
      ],
      current: false
    }
  ],

  // -----------------------------------------------------------------------
  // 7. POSITIONS OF RESPONSIBILITY & LEADERSHIP
  // -----------------------------------------------------------------------
  responsibilities: [
    {
      role: "Senior Member",
      organization: "Crotonia Literary Society",
      logo: "assets/images/logos/crotonia.png",
      institution: "IIIT Lucknow",
      period: "2024 – Present",
      points: [
        "Spearheaded inter-college literary summits and flagship university debates engaging 200+ participants.",
        "Organized public speaking sessions, moderated high-stakes debate rounds, and managed cross-functional event logistics."
      ]
    },
    {
      role: "Core Member",
      organization: "Entrepreneurship Cell (E-Cell)",
      logo: "assets/images/logos/ecell-iiitl.png",
      institution: "IIIT Lucknow",
      period: "2023 – Present",
      points: [
        "Coordinated technical entrepreneurship workshops, speaker sessions with industry founders, and startup pitch events hosting 150+ attendees.",
        "Facilitated mentorship programs connecting budding student entrepreneurs with technical and venture advisors."
      ]
    }
  ]
};

// Export for module systems or attach to window for static HTML consumption
if (typeof module !== 'undefined' && module.exports) {
  module.exports = portfolioData;
} else if (typeof window !== 'undefined') {
  window.portfolioData = portfolioData;
}
