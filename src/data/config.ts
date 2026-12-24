const config = {
  title: "Parth Pardeshi | AI/ML & Software Developer",
  description: {
    long: "Parth, an undergraduate at IIT Guwahati, exploring Artificial Intelligence, Machine Learning and Software Development. Building practical projects and intelligent solutions.",
    short:
      "Explore Parth's portfolio featuring AI/ML projects, software development and interactive experiences.",
  },
  keywords: [
    "Parth",
    "portfolio",
    "IIT Guwahati",
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Software Development",
    "Data Structures and Algorithms",
    "Python",
    "C++",
    "JavaScript",
    "TensorFlow",
    "Scikit-learn",
    "FastAPI",
    "React",
    "PhishGuard",
    "CINEIQ",
    "SpeakX Aurora",
    "Dynamic Pricing Engine",
  ],
  author: "Parth Pardeshi",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "Building Intelligent Systems & Software",
  email: "pardeship176@gmail.com",
  site: process.env.NEXT_PUBLIC_SITE_URL ?? "https://parth-portfolio.vercel.app",

  // for github stars button
  githubUsername: "ParthPard",
  githubRepo: "parth-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  
  social: {
    twitter: "https://x.com/Parth_p_7171",
    linkedin: "https://www.linkedin.com/in/pardeshi-parth/",
    github: "https://github.com/ParthPard",
  },
};
export { config };
