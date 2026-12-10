// Personal homepage content. Empty lists hide their sections.
// The CV is a public copy with personal telephone numbers removed.
import umLogo from "./assets/logos/um-official.png";
import westlakeLogo from "./assets/logos/westlake-official.png";
import careFigure from "./assets/projects/care-framework.svg";

export const CV_URL = "Chao_Tang_CV_Dec2026.pdf";

const mengQuURL = "https://mnqu.github.io/";
const haisongLinURL = "https://en.westlake.edu.cn/faculty/haisong-lin.html";
const tianyuShiURL = "https://tianyushi.org/";
const carePaperURL = "https://arxiv.org/abs/2606.14581";
const careLinks = [
  { label: "Paper", href: carePaperURL },
  { label: "Code", href: "https://github.com/SHITIANYU-hue/care" },
];

export const profile = {
  nameEn: "Chao Tang",
  nameCn: "",
  role: ["Computer Science Undergraduate", "University of Macau"],
  location: "Macau",
  photo: null, // Add an imported portrait here when it is ready.
  links: [
    { label: "uc32807@um.edu.mo", href: "mailto:uc32807@um.edu.mo" },
    { label: "GitHub", href: "https://github.com/UM-Tang", newTab: true },
    { label: "CV (PDF)", href: CV_URL, newTab: true },
  ],
};

export const about = [
  `I am a computer science undergraduate at the <a href="https://www.um.edu.mo/">University of Macau</a>. My research interests are <strong>LLM-based agents</strong> and <strong>AI for Science</strong>. I am especially interested in how agents learn from feedback and support scientific discovery.`,
  `I currently study how LLMs can help choose which experiments to run when budgets are limited, with a focus on protein variant screening in my final-year project with Prof. <a href="${mengQuURL}">Meng Qu</a>. I am also a visiting student at <a href="https://en.westlake.edu.cn/">Westlake University</a>, where I work on microfluidic automation with Prof. <a href="${haisongLinURL}">Haisong Lin</a>.`,
];

// Put public research artifacts up front and describe individual work below.
export const publications = [
  {
    title: "CARE: Context-Aware Ranking Evolution with Executable Scoring Programs for Budgeted Reaction Optimization",
    authors: "Guanyu Liu*, Weiyi Kong*, <strong>Chao Tang*</strong>, Zeyu Wang, Boer Zhang, Baiqing Li, Peiyu Zhang, Tianyu Shi",
    venue: "arXiv preprint · 2026",
    meta: "* Equal contribution",
    links: careLinks,
  },
];

export const projects = [
  {
    org: "CARE: Budgeted Reaction Optimization",
    desc: "CARE uses LLM-generated scoring rules to propose which reaction conditions to test under a limited budget.",
    role: "Research Assistant · Co-first author · McGill University & XtalPi Inc.",
    advisor: `Supervised by Dr. <a href="${tianyuShiURL}">Tianyu Shi</a> and Dr. Peiyu Zhang of <a href="https://en.xtalpi.com/">XtalPi</a>`,
    date: "May 2026 – Oct 2026",
    highlights: [
      "I designed the intervention gate that decides when to accept an LLM-generated proposal and helped build the offline evaluation.",
      "In offline tests across three tasks, the full method reduced mean normalized regret by 2.9–7.8 percentage points compared with the version without the gate.",
    ],
    figure: careFigure,
    figureHref: carePaperURL,
    figureAlt: "CARE workflow: a numerical reference and an evolving scoring program propose reaction conditions, then an intervention gate selects the next experiment.",
    figureCaption: "CARE workflow · Figure 1 from the preprint",
    links: careLinks,
  },
  {
    org: "LLM-Guided Protein Variant Screening under Limited Query Budgets",
    desc: "I study how to prioritize protein variants for testing when only a small number can be evaluated.",
    role: "Final-Year Project · University of Macau",
    advisor: `Supervised by Prof. <a href="${mengQuURL}">Meng Qu</a>`,
    date: "Sep 2026 – Present",
    highlights: [
      "I trained Qwen3 models to estimate when to depart from the default screening strategy.",
      "In offline evaluation on three unseen proteins, pairing Qwen3-8B with a task-specific Gaussian process probe reduced mean normalized terminal regret by 1.22 percentage points relative to a matched Ridge baseline.",
    ],
  },
  {
    org: "What Frozen LLM Search Rules Actually Use: A Counterfactual Audit of Source Transfer",
    desc: "We study what makes LLM-generated search rules transfer across scientific tasks.",
    role: "Research Assistant · Co-first author (listed first) · McGill University",
    advisor: `Supervised by Dr. <a href="${tianyuShiURL}">Tianyu Shi</a>`,
    date: "Jul 2026 – Present",
    status: "Working paper",
    highlights: [
      "I designed counterfactual tests and audited 660 rule generations across eight pairs of source and target tasks.",
      "Only one pair showed a statistically significant benefit from using outcomes from the source task. A deterministic rule based on chemical knowledge matched that benefit.",
    ],
  },
  {
    org: "Agent-Guided Microfluidic Automation for Biochemical Assays",
    desc: "I built an agent that translates assay-kit protocols into microfluidic chamber layouts and operating procedures. I also wrote the coil drivers and demonstrated magnetic motion on the physical hardware.",
    role: "Visiting Student · Laboratory for Biochips & Biosensors, Westlake University",
    advisor: `Supervised by Prof. <a href="${haisongLinURL}">Haisong Lin</a>`,
    date: "May 2026 – Present",
  },
  {
    org: "Agent-Based Graphic Design and Editable SVG Generation",
    desc: "I built an agent that extracts design elements, reconstructs text, and assembles them into an SVG with individually editable layers.",
    role: "Lab Member · NLP2CT, University of Macau",
    advisor: `Supervised by Prof. <a href="https://www.um.edu.mo/news-and-press-releases/campus-news/detail/58806/">Derek Fai Wong</a>`,
    date: "Feb 2025 – May 2025",
  },
];

export const education = [
  {
    org: "University of Macau",
    role: "Bachelor of Science in Computer Science",
    date: "Sep 2023 – Present",
    url: "https://www.um.edu.mo/",
    logo: umLogo,
  },
  {
    org: "Westlake University",
    role: "Visiting Student · Laboratory for Biochips & Biosensors",
    date: "May 2026 – Present",
    url: "https://en.westlake.edu.cn/",
    logo: westlakeLogo,
    visiting: true,
  },
];

export const leadership = [
  {
    org: "Artificial Intelligence and Data Science Society",
    role: "President · University of Macau Students' Union",
    date: "Aug 2025 – Present",
  },
  {
    org: "MLC College, University of Macau",
    role: "Student Leader",
    date: "Aug 2024 – Jun 2025",
  },
  {
    org: "Photography Society",
    role: "President · University of Macau Students' Union",
    date: "Aug 2024 – Jun 2025",
  },
];

export const skills = [];
export const news = [];
export const workingPapers = [];
export const experience = [];
export const awards = [];
export const teaching = [];
export const lastUpdated = "December 2026";
