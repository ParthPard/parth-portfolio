import fs from "node:fs";
import path from "node:path";
import ResumeView from "./resume-view";

export const metadata = {
  title: "Résumé | Parth Pardeshi",
  description:
    "Résumé of Parth Pardeshi — B.Tech at IIT Guwahati, AI/ML & Software Developer. View online or download the PDF.",
};

export default function ResumePage() {
  const pdfAvailable = fs.existsSync(
    path.join(process.cwd(), "public", "Parth_Pardeshi_Resume.pdf")
  );
  return <ResumeView pdfAvailable={pdfAvailable} />;
}
