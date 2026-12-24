import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import {
  SiFastapi,
  SiGooglechrome,
  SiMlflow,
  SiNumpy,
  SiPandas,
  SiPytest,
  SiScikitlearn,
  SiStreamlit,
} from "react-icons/si";

const BASE_PATH = "/assets/projects-screenshots";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor).
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Project
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            GitHub
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const iconBadge = (title: string, icon: ReactNode): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon,
});

const PROJECT_SKILLS = {
  python: brand("Python", "python-mono.svg"),
  react: brand("React", "react-mono.svg"),
  tailwind: brand("Tailwind CSS", "tailwind-css-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  fastapi: iconBadge("FastAPI", <SiFastapi />),
  sklearn: iconBadge("Scikit-learn", <SiScikitlearn />),
  pandas: iconBadge("Pandas", <SiPandas />),
  numpy: iconBadge("NumPy", <SiNumpy />),
  mlflow: iconBadge("MLflow", <SiMlflow />),
  streamlit: iconBadge("Streamlit", <SiStreamlit />),
  pytest: iconBadge("pytest", <SiPytest />),
  chromeExt: iconBadge("Chrome Extension", <SiGooglechrome />),
  xgboost: iconBadge("XGBoost", <span className="text-[11px] font-bold">XGB</span>),
  lime: iconBadge("LIME & VADER", <span className="text-[10px] font-bold">XAI</span>),
  umap: iconBadge("PCA & UMAP", <span className="text-[10px] font-bold">UMAP</span>),
  llm: iconBadge("Bilingual LLM", <span className="text-[10px] font-bold">LLM</span>),
  pathway: iconBadge("Pathway", <span className="text-[10px] font-bold">PW</span>),
  bokeh: iconBadge("Bokeh", <span className="text-[10px] font-bold">Bk</span>),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  bg?: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode;
  github?: string;
  live: string;
};

// Replace `src` and `screenshots` with real screenshots (e.g. `landing.png`,
// `dashboard.png`) inside `public/assets/projects-screenshots/<id>/`
// once each live website is deployed.
const projects: Project[] = [
  {
    id: "phishguard",
    category: "ML & Security",
    title: "PhishGuard",
    src: `${BASE_PATH}/phishguard/preview.svg`,
    screenshots: ["preview.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.chromeExt,
      ],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.fastapi,
        PROJECT_SKILLS.xgboost,
        PROJECT_SKILLS.sklearn,
      ],
    },
    live: "https://bit.ly/Phish-Guard",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            ML-Powered Phishing Detection &amp; SOC Dashboard (Apr. 2026 – May 2026)
          </TypographyP>
          <TypographyP className="font-mono">
            Group Project · Coding Club IIT Guwahati. Engineered a decoupled
            microservices architecture pairing a custom Chrome Extension sensor
            with a FastAPI orchestrator for real-time phishing triage.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Zero-Day Detection &amp; Threat Intelligence
          </TypographyH3>
          <p className="font-mono mb-2">
            Trained an XGBoost classification model on PhishTank and Tranco Top
            1M datasets to detect zero-day lexical anomalies, backed by a
            4-layer heuristic engine integrated with the VirusTotal API and
            WHOIS forensics.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Interactive SOC Dashboard
          </TypographyH3>
          <p className="font-mono mb-4">
            Visualized comprehensive scan histories, lexical risk breakdowns,
            and critical Indicators of Compromise (IoCs) inside an interactive
            React and Tailwind SOC dashboard.
          </p>
          <SlideShow images={[`${BASE_PATH}/phishguard/preview.svg`]} />
        </div>
      );
    },
  },
  {
    id: "cineiq",
    category: "Explainable AI",
    title: "CINEIQ",
    src: `${BASE_PATH}/cineiq/preview.svg`,
    screenshots: ["preview.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.streamlit, PROJECT_SKILLS.lime],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.fastapi,
        PROJECT_SKILLS.sklearn,
        PROJECT_SKILLS.pandas,
        PROJECT_SKILLS.mlflow,
        PROJECT_SKILLS.pytest,
      ],
    },
    live: "https://bit.ly/CINEIQ",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Explainable Movie Recommendation System (Apr. 2026 – May 2026)
          </TypographyP>
          <TypographyP className="font-mono">
            Group Project · Coding Club IIT Guwahati. Engineered a 3-model
            weighted hybrid ensemble over the MovieLens 100K dataset for
            personalized, transparent movie recommendations.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Sentiment Re-Ranking &amp; Explainability
          </TypographyH3>
          <p className="font-mono mb-2">
            Developed a VADER-powered sentiment re-ranker adjusting
            recommendation scores by ±15% in sub-millisecond latency, paired
            with an explainability layer combining rule-based reasons, LIME
            attributions, and a Streamlit dashboard for model diagnostics.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Low-Latency Serving &amp; Tracking
          </TypographyH3>
          <p className="font-mono mb-4">
            Deployed via FastAPI with MLflow experiment tracking and automated
            pytest coverage, achieving sub-100ms per-request inference latency.
          </p>
          <SlideShow images={[`${BASE_PATH}/cineiq/preview.svg`]} />
        </div>
      );
    },
  },
  {
    id: "speakx-aurora",
    category: "ML & LLM Pipeline",
    title: "SpeakX Aurora",
    src: `${BASE_PATH}/speakx-aurora/preview.svg`,
    screenshots: ["preview.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.llm, PROJECT_SKILLS.umap],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.sklearn,
        PROJECT_SKILLS.pandas,
        PROJECT_SKILLS.numpy,
      ],
    },
    live: "https://bit.ly/SpeakX-Aurora",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Self-Learning Notification Orchestrator (Jan. 2026 – Feb. 2026)
          </TypographyP>
          <TypographyP className="font-mono">
            Kriti 2026 · Inter-Hostel Tech Competition. Engineered a
            domain-agnostic ML pipeline using PCA, UMAP, and Clustering for
            dynamic MECE user segmentation.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Behavioral Cohorts &amp; Bilingual LLM Engine
          </TypographyH3>
          <p className="font-mono mb-2">
            Profiled app users into distinct behavioral cohorts using predictive
            churn risk and engagement propensity scores, then architected a
            bilingual LLM content engine to generate personalized,
            lifecycle-aware push notifications.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Closed-Loop A/B Telemetry
          </TypographyH3>
          <p className="font-mono mb-4">
            Built an adaptive closed-loop feedback system driven by live A/B
            telemetry to optimize delivery timing and minimize notification
            fatigue.
          </p>
          <SlideShow images={[`${BASE_PATH}/speakx-aurora/preview.svg`]} />
        </div>
      );
    },
  },
  {
    id: "dynamic-pricing",
    category: "Real-Time Streaming",
    title: "Dynamic Pricing Engine",
    src: `${BASE_PATH}/dynamic-pricing/preview.svg`,
    screenshots: ["preview.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.bokeh],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.pathway,
        PROJECT_SKILLS.pandas,
        PROJECT_SKILLS.numpy,
      ],
    },
    live: "https://bit.ly/Dynamic-p-p-lot",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Dynamic Pricing Engine for Urban Parking Lots (Jun. 2025 – Jul. 2025)
          </TypographyP>
          <TypographyP className="font-mono">
            Summer Analytics 2025 · Consulting &amp; Analytics Club × Pathway.
            Engineered a real-time streaming pipeline through Pathway to ingest
            and process 18,000+ live IoT parking sensor records.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Algorithmic Pricing &amp; Geospatial Rerouting
          </TypographyH3>
          <p className="font-mono mb-2">
            Developed 3 algorithmic pricing models applying Min-Max
            normalization across 5 dynamic features including traffic density,
            and implemented a Haversine-based geospatial rerouting system across
            14 urban parking lots.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Interactive Time-Series Telemetry
          </TypographyH3>
          <p className="font-mono mb-4">
            Generated interactive Bokeh time-series visualizations to analyze
            real-time price fluctuations across all 14 parking locations.
          </p>
          <SlideShow images={[`${BASE_PATH}/dynamic-pricing/preview.svg`]} />
        </div>
      );
    },
  },
];

export default projects;
