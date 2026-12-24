# 🚀 Parth's 3D Developer Portfolio

**An interactive portfolio showcasing my projects, technical skills, and journey as a developer.**

Built with Next.js, TypeScript, and Three.js, featuring an interactive 3D keyboard, smooth animations, and a clean space-inspired design.

### 🌐 [Visit My Portfolio](https://parth-portfolio-rouge-eta.vercel.app)

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## ✨ Features

- **Interactive 3D Keyboard** — A custom 3D keyboard representing my technical skills, with interactive keycaps, icons, and descriptions.
- **Project Showcase** — A dedicated section highlighting my development and machine learning projects.
- **Smooth Animations** — GSAP and Framer Motion powered animations and transitions.
- **Space-Inspired Design** — Dark aesthetics, floating particles, and interactive visual elements.
- **Easter Eggs** — Hidden interactions and surprises throughout the website.
- **Light & Dark Mode** — Theme switching with custom UI elements.
- **Responsive Design** — Optimized for different screen sizes and devices.
- **Contact Form** — Visitors can reach me through an email-powered contact form using Resend.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Framework | Next.js, React, TypeScript |
| Styling | Tailwind CSS, Shadcn UI |
| 3D & Graphics | Three.js, React Three Fiber, @chibi3d/runtime |
| Animations | GSAP, Framer Motion |
| Machine Learning | PyTorch, Scikit-learn |
| Email | Resend |
| Other Tools | Git, Zod, Lenis |

## 📂 Project Structure

```text
parth-portfolio/
├── public/
│   └── assets/
│       ├── keyboard/
│       └── projects-screenshots/
├── src/
│   ├── app/
│   ├── components/
│   └── data/
│       ├── config.ts
│       ├── constants.ts
│       └── projects.tsx
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20.9+
- pnpm 11.20.0

### Installation

1. Clone the repository:

```bash
git clone https://github.com/ParthPard/parth-portfolio.git
cd parth-portfolio
```

2. Install dependencies:

```bash
pnpm install
```

3. Configure environment variables.

Create a `.env.local` file in the project root:

```env
RESEND_API_KEY=your_resend_api_key
```

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | Yes | API key from Resend for contact form email delivery |
| `NEXT_PUBLIC_WS_URL` | No | WebSocket server URL for optional realtime features |
| `UMAMI_DOMAIN` | No | Umami analytics domain |
| `UMAMI_SITE_ID` | No | Umami analytics website ID |

4. Start the development server:

```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000).

## 🎨 Customization

Most of the personal information is centralized in:

`src/data/config.ts`

Other important files:

| File | Purpose |
|---|---|
| `src/data/projects.tsx` | Project information, descriptions, screenshots, and technologies |
| `src/data/constants.ts` | Skills, keyboard configuration, and experience data |
| `src/components/keyboard/` | Interactive 3D keyboard implementation |
| `public/assets/` | Images, icons, and project screenshots |

### Customizing the 3D Keyboard

The keyboard can be customized through the skills configuration in `src/data/constants.ts`.

Some configurable properties include:

- `keyboardColor` — Keycap color.
- `keyboardIcon` — Icon displayed on the keycap.
- `label` — Skill name displayed during interaction.
- `shortDescription` — Description associated with the skill.
- `shortcut` — Optional physical keyboard shortcut.

## 🚀 Deployment

This portfolio is deployed using **Vercel**.

To deploy your own version:

1. Push your project to a GitHub repository.
2. Import the repository into [Vercel](https://vercel.com).
3. Configure the required environment variables.
4. Deploy your project.

Vercel automatically builds and deploys updates whenever changes are pushed to the connected GitHub branch.

---

## 📜 Credits & Acknowledgements

This portfolio is based on the open-source **[3D Portfolio](https://github.com/Naresh-Khatri/3d-portfolio)** created by **[Naresh Khatri](https://github.com/Naresh-Khatri)**.

The original project provided the foundation for the design, interactive 3D keyboard, and overall architecture. I have customized and extended it with my own branding, skills, projects, content, and other modifications.

A huge thanks to the original creator for making this project open source and sharing it with the developer community.

**Original Repository:** [Naresh-Khatri/3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio)

---

*Built with curiosity, creativity, and a lot of debugging. ❤️*
