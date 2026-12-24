// thoda zada ts ho gya idhar
// order = keycap layout, 6 per row
export enum SkillNames {
  CPP = "cpp",
  C = "c",
  PYTHON = "python",
  JS = "js",
  REACT = "react",
  PYTORCH = "pytorch",
  SKLEARN = "sklearn",
  NUMPY = "numpy",
  PANDAS = "pandas",
  POSTGRES = "postgres",
  TENSORFLOW = "tensorflow",
  GIT = "git",
  MATPLOTLIB = "matplotlib",
  HTML = "html",
  CSS = "css",
  JUPYTER = "jupyter",
  NODEJS = "nodejs",
  FASTAPI = "fastapi",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.CPP]: {
    id: 1,
    name: "C++",
    label: "C++",
    shortDescription: "Programming language used for problem solving and efficient software development.",
    color: "#00599C",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  },
  [SkillNames.C]: {
    id: 2,
    name: "C",
    label: "C",
    shortDescription: "A foundational programming language for understanding memory and low-level concepts.",
    color: "#A8B9CC",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
    keyboardIcon: "https://cdn.simpleicons.org/c/ffffff",
    keyboardColor: "#5C6BC0",
  },
  [SkillNames.PYTHON]: {
    id: 3,
    name: "Python",
    label: "Python",
    shortDescription: "Used for machine learning, data analysis, automation and general programming.",
    color: "#3776AB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  [SkillNames.JS]: {
    id: 4,
    name: "JavaScript",
    label: "JavaScript",
    shortDescription: "Programming language for building interactive web applications.",
    color: "#F7DF1E",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/js.svg",
  },
  [SkillNames.REACT]: {
    id: 5,
    name: "React",
    label: "React",
    shortDescription: "JavaScript library for building component-based user interfaces.",
    color: "#61DAFB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    keyboardIcon: "/assets/keyboard/logos/react.svg",
  },
    [SkillNames.NODEJS]: {
    id: 17,
    name: "Node.js",
    label: "Node.js",
    shortDescription: "JavaScript runtime for building server-side applications and APIs.",
    color: "#339933",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/nodejs.svg",
  },
  [SkillNames.PYTORCH]: {
    id: 6,
    name: "PyTorch",
    label: "PyTorch",
    shortDescription: "Deep learning framework used to build and train neural networks.",
    color: "#EE4C2C",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
    keyboardIcon: "https://cdn.simpleicons.org/pytorch/ffffff",
  },
  [SkillNames.SKLEARN]: {
    id: 7,
    name: "Scikit-learn",
    label: "Scikit-learn",
    shortDescription: "Python library for classical machine learning and model evaluation.",
    color: "#F7931E",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
    keyboardIcon: "https://cdn.simpleicons.org/scikitlearn/ffffff",
  },
  [SkillNames.NUMPY]: {
    id: 8,
    name: "NumPy",
    label: "NumPy",
    shortDescription: "Python library for numerical computing and array operations.",
    color: "#4DABCF",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
    keyboardIcon: "https://cdn.simpleicons.org/numpy/ffffff",
  },
  [SkillNames.PANDAS]: {
    id: 9,
    name: "Pandas",
    label: "Pandas",
    shortDescription: "Python library for data manipulation and analysis.",
    color: "#150458",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
    keyboardIcon: "https://cdn.simpleicons.org/pandas/ffffff",
  },
  [SkillNames.POSTGRES]: {
    id: 10,
    name: "PostgreSQL",
    label: "PostgreSQL",
    shortDescription: "Relational database used to store and query structured data.",
    color: "#4169E1",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    keyboardIcon: "/assets/keyboard/logos/postgres.svg",
  },
    [SkillNames.FASTAPI]: {
    id: 18,
    name: "FastAPI",
    label: "FastAPI",
    shortDescription: "Python framework for building fast and modern REST APIs.",
    color: "#009688",
    icon: "https://cdn.simpleicons.org/fastapi/009688",
    keyboardIcon: "https://cdn.simpleicons.org/fastapi/ffffff",
  },
  [SkillNames.TENSORFLOW]: {
    id: 11,
    name: "TensorFlow",
    label: "TensorFlow",
    shortDescription: "Framework for developing and training machine learning models.",
    color: "#FF6F00",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
    keyboardIcon: "https://cdn.simpleicons.org/tensorflow/ffffff",
  },
  [SkillNames.GIT]: {
    id: 12,
    name: "Git",
    label: "Git",
    shortDescription: "Version control system for tracking and managing code changes.",
    color: "#F05032",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    keyboardIcon: "/assets/keyboard/logos/git.svg",
  },
  [SkillNames.MATPLOTLIB]: {
    id: 13,
    name: "Matplotlib",
    label: "Matplotlib",
    shortDescription: "Python library for creating plots and data visualizations.",
    color: "#11557C",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg",
  },
  [SkillNames.HTML]: {
    id: 14,
    name: "HTML",
    label: "HTML",
    shortDescription: "Markup language used to structure content on the web.",
    color: "#E34F26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  [SkillNames.CSS]: {
    id: 15,
    name: "CSS",
    label: "CSS",
    shortDescription: "Stylesheet language used to design and style web interfaces.",
    color: "#1572B6",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  [SkillNames.JUPYTER]: {
    id: 16,
    name: "Jupyter",
    label: "Jupyter",
    shortDescription: "Interactive notebook environment for experimentation and data science.",
    color: "#F37626",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",
    keyboardIcon: "https://cdn.simpleicons.org/jupyter/ffffff",
  },
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "May 2026", end: "Present" }],
    title: "Sports Secretary, Kameng Hostel",
    company: "Hostel Management Committee · IIT Guwahati",
    description: [
      "Manage sports administration and coordinate athletic events for a student body of 500+ residents at Kameng Hostel.",
      "Earned Gold Medal in Water Polo at Spirit (IITG annual sports fest) and represented IIT Guwahati at the Inter-IIT Aquatics Meet (3rd position, Oct 2025).",
      "Secured 2x Silver in Inter-Hostel Swimming and 2x Bronze in Water Polo at Spardha (2025–26).",
    ],
    skills: [],
  },
  {
    id: 2,
    periods: [{ start: "2025", end: "2026" }],
    title: "UG Mentor, Students' Academic Board",
    company: "IIT Guwahati",
    description: [
      "Provided academic guidance, coursework mentorship, and transition support to 1st-year B.Tech students.",
    ],
    skills: [SkillNames.CPP, SkillNames.C, SkillNames.PYTHON],
  },
  {
    id: 3,
    periods: [{ start: "Sept. 2025", end: "Sept. 2025" }],
    title: "National Finalist — Smart India Hackathon (SIH)",
    company: "Rank 7 Nationally among 800k+ Students",
    description: [
      "Secured 7th rank nationwide out of 800,000+ participating students.",
      "Built and pitched a production-ready ML and web prototype under national hackathon deadlines.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.FASTAPI,
      SkillNames.REACT,
      SkillNames.SKLEARN,
    ],
  },
  {
    id: 4,
    periods: [{ start: "Jun. 2025", end: "Present" }],
    title: "Competitive Programming & Data Analytics",
    company: "Codeforces (Pupil, 1391) · Summer Analytics (CNA IITG)",
    description: [
      "Codeforces Pupil (handle: ImPoStEr_169, Max Rating: 1391) — Global Rank 1390 in Round 1099 (Div. 2, 18k+ candidates) and Global Rank 1378 in Round 1098 (Div. 2, 17k+ candidates).",
      "Achieved Top 10 percentile ranking out of 10,000+ participants spanning 50 countries in Summer Analytics (Jun. 2025).",
    ],
    skills: [
      SkillNames.CPP,
      SkillNames.PYTHON,
      SkillNames.PANDAS,
      SkillNames.NUMPY,
      SkillNames.SKLEARN,
    ],
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
