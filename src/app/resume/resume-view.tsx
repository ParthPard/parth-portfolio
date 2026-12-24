"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Download, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import ResumeDoodle from "./resume-doodle";

// Drop the compiled PDF here: public/Parth_Pardeshi_Resume.pdf
const RESUME_PATH = "/Parth_Pardeshi_Resume.pdf";

export default function ResumeView({
  pdfAvailable = false,
}: {
  pdfAvailable?: boolean;
}) {

  return (
    <div className="flex min-h-screen flex-col font-sans">
      {/* Hide the global nav on mobile, only while this page is mounted */}
      <style
        dangerouslySetInnerHTML={{
          __html:
            "@media (max-width: 767px){ header { display: none !important; } }",
        }}
      />

      {/* Top bar: back (left) + download (right) */}
      <div className="mx-auto w-full max-w-4xl shrink-0 px-4 pt-16 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 flex items-center justify-between gap-4"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          {pdfAvailable && (
            <Button asChild>
              <a
                href={RESUME_PATH}
                download
                className="flex gap-2 text-sm transition-colors hover:text-foreground"
              >
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                Download PDF
              </a>
            </Button>
          )}
        </motion.div>
      </div>

      {/* PDF viewer when public/Parth_Pardeshi_Resume.pdf exists; clean CV summary otherwise */}
      <div className="mx-auto flex w-full max-w-4xl flex-1 items-center justify-center px-2 pb-6 md:items-start md:px-4 md:pb-24">
        {pdfAvailable === true ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="aspect-[210/297] w-full overflow-hidden rounded-2xl bg-white shadow-xl"
          >
            <ResumeDoodle
              src={`${RESUME_PATH}#toolbar=0&navpanes=0&view=FitH`}
              title="Parth Pardeshi — Résumé"
            />
          </motion.div>
        ) : (
          <motion.article
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="w-full rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-xl md:p-10 space-y-6"
          >
            <header className="border-b border-border pb-4 flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <h1 className="font-display text-2xl md:text-3xl font-bold">
                  Parth Pardeshi
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  B.Tech — Chemical Science &amp; Technology · Minor in Electronics &amp; Communication Engineering
                </p>
                <p className="text-sm text-muted-foreground">
                  Indian Institute of Technology Guwahati (2024–Present)
                </p>
              </div>
              <div className="text-xs font-mono text-muted-foreground space-y-0.5 md:text-right">
                <p>pardeship176@gmail.com</p>
                <p>github.com/ParthPard · linkedin.com/in/pardeshi-parth</p>
              </div>
            </header>

            <section className="space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                Education
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg border border-border/60 p-3">
                  <p className="font-semibold">B.Tech. Major — IIT Guwahati</p>
                  <p className="text-muted-foreground text-xs">2024–Present · CGPA 8.5 (Current)</p>
                </div>
                <div className="rounded-lg border border-border/60 p-3">
                  <p className="font-semibold">B.Tech. Minor (ECE) — IIT Guwahati</p>
                  <p className="text-muted-foreground text-xs">2025–Present · CGPA 7.0 (Current)</p>
                </div>
                <div className="rounded-lg border border-border/60 p-3">
                  <p className="font-semibold">Senior Secondary (CBSE)</p>
                  <p className="text-muted-foreground text-xs">2024 · 95.0%</p>
                </div>
                <div className="rounded-lg border border-border/60 p-3">
                  <p className="font-semibold">Secondary (CBSE)</p>
                  <p className="text-muted-foreground text-xs">2022 · 93.4%</p>
                </div>
              </div>
            </section>

            <section className="space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                Key Courses
              </h2>
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Machine Learning:</strong> Deep Learning Specialization (DeepLearning.ai), Summer Analytics Program (CNA IITG)
              </p>
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Mathematics:</strong> Linear Algebra, Partial Differential Equations, Real Analysis, Complex Analysis
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                Achievements &amp; Responsibility
              </h2>
              <ul className="list-disc ml-5 space-y-1 text-sm text-muted-foreground">
                <li>Smart India Hackathon (SIH) National Finalist — 7th rank nationally among 800k+ students (Sept. 2025).</li>
                <li>Codeforces Pupil (Max Rating 1391, ImPoStEr_169); Global Rank 1390 (Round 1099) &amp; 1378 (Round 1098).</li>
                <li>Summer Analytics — Top 10 percentile among 10,000+ participants across 50 countries (Jun. 2025).</li>
                <li>Sports Secretary, Kameng Hostel (May 2026–Present) &amp; UG Mentor, Students&apos; Academic Board (2025–26).</li>
                <li>Inter-IIT Aquatics Meet (3rd position), Gold in Water Polo (Spirit), 2× Silver &amp; 2× Bronze at Spardha.</li>
              </ul>
            </section>
          </motion.article>
        )}
      </div>
    </div>
  );
}
