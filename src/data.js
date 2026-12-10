// Personal homepage content. Empty lists hide their sections.
// The CV is a public copy with personal telephone numbers removed.
import umLogo from "./assets/logos/um-official.png";
import westlakeLogo from "./assets/logos/westlake-official.png";
import careFigure from "./assets/projects/care-framework.svg";

export const CV_URL = "Chao_Tang_CV_Dec2026.pdf";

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
  `I am a Computer Science undergraduate at the <a href="https://www.um.edu.mo/">University of Macau</a>. My final-year project with Prof. <a href="https://mnqu.github.io/">Meng Qu</a> studies protein variant screening under limited query budgets. I previously worked with Prof. <a href="https://www.um.edu.mo/news-and-press-releases/campus-news/detail/58806/">Derek Fai Wong</a> at NLP2CT on agent-based graphic design.`,
  `I am a visiting student at <a href="https://en.westlake.edu.cn/">Westlake University</a>, where I work with Prof. <a href="https://en.westlake.edu.cn/faculty/haisong-lin.html">Haisong Lin</a> in the Laboratory for Biochips &amp; Biosensors on agent-guided microfluidic automation. I also work with Dr. <a href="https://tianyushi.org/">Tianyu Shi</a> at McGill University on how LLM-generated search rules transfer across scientific tasks. I previously worked with Dr. Shi and Dr. Peiyu Zhang of <a href="https://en.xtalpi.com/">XtalPi</a> on CARE, a project on budgeted reaction optimization.`,
  `My research interests center on <strong>LLM-based agents</strong>, including self-referential and self-evolving frameworks, and reinforcement learning for agentic tasks. I am particularly interested in <strong>autonomous AI scientists</strong> that learn from real-world feedback, including automated wet-lab experiments.`,
];

// Projects come immediately after About; descriptions reflect the supplied CV.
export const projects = [
  {
    org: "LLM-Guided Protein Variant Screening under Limited Query Budgets",
    desc: "Offline evaluation of protein variant screening with ESM-2 representations and learned intervention policies under limited query budgets.",
    role: "Final-Year Project · University of Macau",
    advisor: "Supervised by Prof. Meng Qu",
    date: "Sep 2026 – Present",
    highlights: [
      "Built ESM-2 features for homology-grouped FLIP2 and ProteinGym splits. In matched TrpB replays with 19 seeds and 48 queries, mean top-decile hits rose from 29.47 to 32.68 compared with one-hot Ridge-UCB.",
      "Trained Qwen3 models to estimate the value of delayed interventions from counterfactual replays. Pairing Qwen3-8B with a task-specific GP probe reduced mean normalized terminal regret by 1.22 percentage points relative to matched Ridge on three unseen proteins and by 2.77 points relative to the passive reference under 4σ prior noise across six groups.",
      "Evaluated policies across budgets of 32, 48, and 96 queries in more than 1,440 replays. At 32 queries, training across budgets reduced regret by 0.71 percentage points relative to the budget-blind 8B model.",
    ],
  },
  {
    org: "What Frozen LLM Search Rules Actually Use: A Counterfactual Audit of Source Transfer",
    desc: "A counterfactual audit of how fixed LLM-generated search rules transfer across tasks in budgeted Bayesian optimization.",
    role: "Research Assistant · Co-first author (listed first) · McGill University",
    advisor: "Supervised by Dr. Tianyu Shi",
    date: "Jul 2026 – Present",
    status: "Working paper · Target venue: IJCAI 2027",
    highlights: [
      "Audited 660 rule generations from three LLM interfaces across eight cross-task routes. One route showed statistically significant outcome-driven transfer, which a deterministic chemical-prior rule matched.",
      "On a 916-condition Suzuki benchmark, ablations traced the short-budget advantage to the effect of binary indicators on posterior uncertainty. The deterministic rule outperformed the LLM rules by 2.62 percentage points.",
      "Designed an external test on an unseen Suzuki benchmark. The observed effect was −0.63 percentage points against a prespecified +1.0-point threshold. Built an offline verification suite to reproduce replay trajectories and bootstrap confidence intervals.",
    ],
  },
  {
    org: "CARE: Budgeted Reaction Optimization",
    desc: "Context-Aware Ranking Evolution with executable scoring programs for selecting chemical reaction experiments under limited budgets.",
    role: "Research Assistant · Co-first author · McGill University & XtalPi Inc.",
    advisor: "Supervised by Dr. Tianyu Shi and Dr. Peiyu Zhang",
    date: "May 2026 – Oct 2026",
    status: "Preprint · arXiv:2606.14581",
    figure: careFigure,
    figureHref: "https://arxiv.org/abs/2606.14581",
    figureAlt: "CARE workflow: a numerical reference and an evolving scoring program propose reaction conditions, then an intervention gate selects the next experiment.",
    figureCaption: "CARE workflow · Figure 1 from the preprint",
    highlights: [
      "Designed an intervention gate that compares candidates from LLM-generated scoring programs with a numerical optimizer's reference choice. Gate ablations showed reductions of 2.9%–7.8% in mean normalized regret across three tasks.",
      "Developed offline evaluations across eight reaction-optimization tasks, including LLM-only baselines and component ablations. CARE achieved the lowest mean normalized regret among evaluated methods with five initial observations and ten adaptive selections per campaign.",
    ],
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2606.14581" },
      { label: "Code", href: "https://github.com/SHITIANYU-hue/care" },
    ],
  },
  {
    org: "Agent-Guided Microfluidic Automation for Biochemical Assays",
    desc: "An LLM-agent system that adapts assay-kit protocols to an oil–water interfacial microfluidic platform, connecting protocol interpretation with experimental planning.",
    role: "Visiting Student · Laboratory for Biochips & Biosensors, Westlake University",
    advisor: "Supervised by Prof. Haisong Lin",
    date: "May 2026 – Present",
    highlights: [
      "Designed and implemented the agent system that turns assay protocols into microfluidic chamber layouts and platform-specific standard operating procedures.",
      "Developed drivers for PCB-mounted coils and demonstrated magnetic motion on the physical hardware. Created figures for the system overview, agent workflow, and performance characterization to support wet-lab evaluation.",
    ],
  },
  {
    org: "Agent-Based Graphic Design and Editable SVG Generation",
    desc: "An agent-based design system that turns natural-language briefs and style preferences into SVG layouts with independently editable visual and text elements.",
    role: "Lab Member · NLP2CT, University of Macau",
    advisor: "Supervised by Prof. Derek Fai Wong",
    date: "Feb 2025 – May 2025",
    highlights: [
      "Built an LLM-agent pipeline that combines language-prompted SAM segmentation, OCR-based text reconstruction, occlusion recovery, and layer ordering to produce editable SVG assets.",
      "Implemented a ReAct agent to refine the layout and assemble extracted assets and reconstructed text into an SVG with individually editable elements.",
    ],
  },
];

export const education = [
  {
    org: "University of Macau",
    role: "Bachelor of Science in Computer Science",
    date: "Sep 2023 – Present",
    url: "https://www.um.edu.mo/",
    logo: umLogo,
    desc: "Relevant coursework: Natural Language Processing; Information Retrieval and Web Search; Linear Algebra I; Probability and Statistics; Discrete Structures; Cloud Computing and Big Data Systems.",
  },
  {
    org: "Westlake University",
    role: "Visiting Student · Laboratory for Biochips & Biosensors",
    date: "May 2026 – Present",
    url: "https://en.westlake.edu.cn/",
    logo: westlakeLogo,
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

export const skills = ["Python", "PyTorch", "Hugging Face Transformers", "NumPy", "Pandas", "pytest", "Linux", "Git", "LaTeX"];
export const news = [];
export const publications = [];
export const workingPapers = [];
export const experience = [];
export const awards = [];
export const teaching = [];
export const lastUpdated = "December 2026";
