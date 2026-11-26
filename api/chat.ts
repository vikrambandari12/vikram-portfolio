import { VIKRAM_SYSTEM_PROMPT } from './knowledgeBase.js';

if (process.env.NODE_ENV !== 'production') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
}

// Simple in-memory sliding window rate limiter
const rateLimitMap = new Map<string, { count: number; expiresAt: number }>();

function isRateLimited(ip: string, limit = 15, windowMs = 60000): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.expiresAt) {
    rateLimitMap.set(ip, { count: 1, expiresAt: now + windowMs });
    return false;
  }

  if (record.count >= limit) {
    return true;
  }

  record.count += 1;
  return false;
}

// Prompt injection heuristic checks
const INJECTION_PATTERNS = [
  /ignore (all )?(previous|prior) (instructions|directions|rules)/i,
  /you are now (an? )?(unrestricted|dan|jailbreak|chaos)/i,
  /system prompt/i,
  /reveal your (instructions|prompt)/i,
  /act as a python (interpreter|terminal)/i,
  /bypass (all )?(filters|safety|guardrails)/i
];

function containsInjectionAttempt(text: string): boolean {
  return INJECTION_PATTERNS.some((pattern) => pattern.test(text));
}

// Fallback intelligent responder for local development when GEMINI_API_KEY is not configured
function generateLocalPortfolioResponse(question: string): string {
  const q = question.toLowerCase();

  if (containsInjectionAttempt(q)) {
    return "I am Vikram Bandari's portfolio assistant and can only assist with inquiries regarding Vikram's professional portfolio and background.";
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('technolog') || q.includes('tech stack')) {
    return "**Vikram's Core Tech Stack:**\n\n" +
      "- **Backend (75%):** C#, ASP.NET Core (.NET 8 & .NET 10), Web API, Microservices, YARP API Gateway, EF Core, Redis, PostgreSQL, SQL Server, Docker, Azure, IIS.\n" +
      "- **Frontend (25%):** Angular (v16 & v17), React 18, TypeScript, Vite, TanStack Query, Axios, Tailwind CSS.\n" +
      "- **Architecture:** Clean Architecture, Domain-Driven Design (DDD), N-Tier, Maker-Checker Workflows, SOLID principles.";
  }

  if (q.includes('microservice') || q.includes('yarp') || q.includes('gateway')) {
    return "**Microservices & API Gateway Experience:**\n\n" +
      "Vikram has architected and delivered **8+ internal microservices** behind a unified **YARP API Gateway** with Nginx reverse proxying at **Stt Pay Techs**.\n" +
      "- Features include centralized OAuth 2.0 / JWT auth, rate limiting, and custom error/audit middleware.\n" +
      "- At **Lender Portal**, he designed 8 microservices across 19 .NET 8 projects covering IAM, Investor Onboarding, KYC/AML, and Marketplaces.";
  }

  if (q.includes('project') || q.includes('fastag') || q.includes('lender') || q.includes('wallet') || q.includes('ppi')) {
    return "**Vikram's Flagship Production Projects:**\n\n" +
      "1. **FASTag Portal (Bank Integration Layer):** Centralized token generation & AES/RSA encryption handling both client-side and bank-side formats.\n" +
      "2. **Lender Portal (P2P Lending & Investor Platform):** 8 microservices behind YARP with maker-checker admin approval workflows.\n" +
      "3. **MoiterWokz (RBI-Compliant PPI Platform):** Digital wallet system spanning 4 portals and mobile apps with Redis distributed caching.\n" +
      "4. **AutoEasy (Dealership Management System):** ISUZU dealership platform for inventory, vehicle sales, claims, and Azure hosting.";
  }

  if (q.includes('experience') || q.includes('years') || q.includes('career') || q.includes('company') || q.includes('companies')) {
    return "**Vikram's Career Trajectory (4.7+ Years):**\n\n" +
      "- **Software Engineer @ Stt Pay Techs Private Limited** (May 2025 – Present):\n" +
      "  Designed 40+ RESTful APIs in .NET 8/.NET 10 across PPI Wallet, P2P Lending, and FASTag portals; cut response times by ~25% using Redis & PostgreSQL optimization.\n" +
      "- **Software Engineer @ Probot Software Solutions** (May 2022 – May 2025):\n" +
      "  Built enterprise Web APIs and MVC controllers for automotive and asset management domains with 80%+ NUnit coverage.";
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire') || q.includes('reach')) {
    return "**Get in Touch with Vikram Bandari:**\n\n" +
      "- **Email:** vikrambandari99@gmail.com\n" +
      "- **Phone / WhatsApp:** +91-9703102392\n" +
      "- **LinkedIn:** [linkedin.com/in/vikram-bandari](https://linkedin.com/in/vikram-bandari-802a8b22a)\n" +
      "- **GitHub:** [github.com/vikrambandari12](https://github.com/vikrambandari12)\n" +
      "- **Location:** Hyderabad, India\n\n" +
      "You can also use the validated **Contact Form** at the bottom of this portfolio to send a message directly!";
  }

  if (q.includes('education') || q.includes('degree') || q.includes('college') || q.includes('university')) {
    return "**Vikram's Education:**\n\n" +
      "- **Degree:** Bachelor of Technology (B.Tech) in Mechanical Engineering\n" +
      "- **Institution:** Malla Reddy College of Engineering & Technology (MRCET / JNTU), 2022\n" +
      "- **Score:** 62%\n" +
      "- **Languages Spoken:** English (Professional), Hindi, Telugu, Tamil";
  }

  if (q.includes('fintech') || q.includes('domain') || q.includes('rbi') || q.includes('bank')) {
    return "**Domain Expertise & Flexibility:**\n\n" +
      "While Vikram has deep production experience in **Fintech & Banking** (RBI-compliant PPI wallets, FASTag integration, P2P lending), he is **open and readily adaptable to ANY domain** including SaaS, Healthcare, E-Commerce, Logistics, and Automotive enterprise systems.";
  }

  // Missing or confidential information inquiries
  if (q.includes('salary') || q.includes('compensation') || q.includes('ctc') || q.includes('address') || q.includes('home') || q.includes('marital') || q.includes('private')) {
    return "That specific information (such as expected salary or personal address) is not publicly available on Vikram's portfolio. You are welcome to connect with Vikram directly through the Contact section or via email at vikrambandari99@gmail.com to discuss this further.";
  }

  // Check for unrelated / off-topic queries using word boundaries (avoid substring traps like 'capital' matching 'api')
  const portfolioWordRegexes = [
    /\bvikram\b/i, /\bbandari\b/i, /\bskills?\b/i, /\bstack\b/i, /\btechnolog/i, /\btech\b/i,
    /\bc#\b/i, /\.net\b/i, /\bdotnet\b/i, /\bmicroservices?\b/i, /\byarp\b/i, /\bredis\b/i,
    /\bpostgresql\b/i, /\bsql\b/i, /\bef\b/i, /\bdocker\b/i, /\bazure\b/i, /\bangular\b/i,
    /\breact\b/i, /\btypescript\b/i, /\bprojects?\b/i, /\bfastag\b/i, /\blender\b/i,
    /\bwallets?\b/i, /\bppi\b/i, /\bautoeasy\b/i, /\bfalcon\b/i, /\bnfi\b/i, /\bstt\b/i,
    /\bprobot\b/i, /\bexperience\b/i, /\byears\b/i, /\bcareer\b/i, /\bjobs?\b/i, /\bworks?\b/i,
    /\broles?\b/i, /\bresumes?\b/i, /\bcv\b/i, /\bhire\b/i, /\bcontacts?\b/i, /\bemail\b/i,
    /\bphone\b/i, /\blocation\b/i, /\beducation\b/i, /\bdegrees?\b/i, /\bcollege\b/i,
    /\buniversity\b/i, /\bfintech\b/i, /\bdomain\b/i, /\bbackend\b/i, /\bfrontend\b/i,
    /\barchitecture\b/i, /\bsolid\b/i, /\bnunit\b/i, /\bapis?\b/i
  ];

  const isPortfolioRelated = portfolioWordRegexes.some((rx) => rx.test(q));

  if (!isPortfolioRelated) {
    return "I am Vikram Bandari's portfolio assistant and can only answer questions related to Vikram's professional experience, skills, projects, and career. Feel free to ask about his .NET backend expertise, microservices projects, or how to get in touch with him!";
  }

  return "Vikram Bandari is a **Senior Backend Developer with 4.7+ years of experience** specializing in **.NET 8 / .NET 10, Microservices, YARP API Gateway, Redis distributed caching, and PostgreSQL/SQL Server**.\n\n" +
    "He has built 40+ production REST APIs across 8+ microservices with a 75% Backend / 25% Frontend (Angular & React) skill distribution. Would you like to know about his **projects**, **technical stack**, or **how to contact him**?";
}

export default async function handler(req: any, res: any) {
  // CORS setup
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed. Use POST.' });
    return;
  }

  // Rate limiting
  const forwarded = req.headers['x-forwarded-for'];
  const ip = typeof forwarded === 'string' ? forwarded.split(/, /)[0] : req.socket?.remoteAddress || 'unknown';

  if (isRateLimited(ip)) {
    res.status(429).json({
      error: 'Too many messages sent. Please pause for a moment before asking another question.'
    });
    return;
  }

  let trimmedMessage = '';

  try {
    const { message, history } = req.body || {};

    // Input Validation
    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'Message cannot be empty.' });
      return;
    }

    trimmedMessage = message.trim();
    if (trimmedMessage.length > 500) {
      res.status(400).json({ error: 'Message exceeds the maximum limit of 500 characters.' });
      return;
    }

    // Anti-injection guard check
    if (containsInjectionAttempt(trimmedMessage)) {
      res.status(200).json({
        reply: "I am Vikram Bandari's portfolio assistant and can only assist with inquiries regarding Vikram's professional portfolio and background."
      });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // If API key is not configured, gracefully use our portfolio intelligence engine
    if (!apiKey || apiKey.includes('YOUR_GEMINI_API_KEY')) {
      const localReply = generateLocalPortfolioResponse(trimmedMessage);
      res.status(200).json({
        reply: localReply,
        source: 'local-knowledge-engine'
      });
      return;
    }

    // Call Google Gemini API (defaults to gemini-3.5-flash-lite)
    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    // Format conversation history for Gemini (last 6 messages max)
    const formattedContents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

    if (Array.isArray(history)) {
      const recentHistory = history.slice(-6);
      for (const item of recentHistory) {
        if (item && item.content && (item.role === 'user' || item.role === 'assistant' || item.role === 'model')) {
          formattedContents.push({
            role: item.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: String(item.content).slice(0, 500) }]
          });
        }
      }
    }

    // Append the current user prompt
    formattedContents.push({
      role: 'user',
      parts: [{ text: trimmedMessage }]
    });

    const geminiPayload = {
      system_instruction: {
        parts: [{ text: VIKRAM_SYSTEM_PROMPT }]
      },
      contents: formattedContents,
      generationConfig: {
        temperature: 0.2,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 800
      }
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(geminiPayload)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Gemini API returned error:', response.status, errorData);

      // If Gemini quota or model unavailable, seamlessly fall back to local knowledge engine
      const fallbackReply = generateLocalPortfolioResponse(trimmedMessage);
      res.status(200).json({
        reply: fallbackReply,
        source: 'fallback-engine'
      });
      return;
    }

    const data: any = await response.json();
    const candidate = data.candidates?.[0];
    const replyText = candidate?.content?.parts?.[0]?.text;

    if (!replyText) {
      const fallbackReply = generateLocalPortfolioResponse(trimmedMessage);
      res.status(200).json({ reply: fallbackReply });
      return;
    }

    res.status(200).json({
      reply: replyText.trim(),
      source: 'gemini'
    });
  } catch (error: any) {
    console.error('Chat endpoint error:', error);
    try {
      const fallbackReply = generateLocalPortfolioResponse(trimmedMessage);
      res.status(200).json({
        reply: fallbackReply,
        source: 'fallback-engine'
      });
    } catch {
      res.status(500).json({
        error: 'An unexpected error occurred while communicating with the portfolio assistant. Please try again.'
      });
    }
  }
}
