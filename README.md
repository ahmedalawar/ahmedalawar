# AHMED.OS — Engineering Beyond Code

Interactive DevOps Engineer portfolio for **Ahmed Alawar**, built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and Lucide React under the **Arctic Cyber** visual identity.

## Features

- **Arctic Cyber Design System**: Obsidian Navy (`#080D1A`), Midnight Navy (`#101B32`), Deep Slate (`#192842`), Electric Blue (`#367BFF`), and Ice Cyan (`#00D9FF`) with `Space Grotesk`, `Inter`, and `JetBrains Mono` bundled locally via Fontsource.
- **Interactive Portfolio Terminal**: Supports `help`, `whoami`, `about`, `skills`, `projects`, `experience`, `certifications`, `contact`, `clear`, command history (`↑` / `↓`), Tab autocomplete, and mobile quick-run chips.
- **Command Palette (`Ctrl + K` / `Cmd + K`)**: Keyboard-accessible navigation across all sections and quick actions.
- **Interactive Infrastructure Ecosystem**: Clickable `AHMED.OS` hub topology connected to Linux, Docker, AWS, Python, Nginx, Networking, Cybersecurity, and Automation.
- **Evidence-Backed Technical Skills**: Click any technology to view the verified experience, project, certification, or lab behind it—no arbitrary percentages.
- **Live GitHub Integration**: Fetches public repositories from `github.com/ahmedalawar` with a verified fallback snapshot and language filters.
- **Centralized Content**: Update projects, labs, DevOps journey progress, and certifications in `src/data/portfolio.ts`.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Updating Content

- Edit `src/data/portfolio.ts` to update `DEVOPS_JOURNEY` statuses (`Completed`, `In Progress`, `Planned`), projects, skills, or certifications.
- Replace `public/Ahmed_Alawar_CV.pdf` whenever you have an updated PDF resume.
