import fs from "node:fs";
import path from "node:path";

// Clean, zero-dependency valid PDF 1.4 generator for Ahmed Alawar's CV
// Contains only verified facts directly from the provided CV.

function escapePdfText(text) {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/[^\x20-\x7E]/g, " ");
}

function wrapText(text, maxChars) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = "";
  for (const w of words) {
    if (!current) {
      current = w;
    } else if ((current + " " + w).length <= maxChars) {
      current += " " + w;
    } else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

class PdfBuilder {
  constructor() {
    this.pages = [];
    this.startPage();
  }

  startPage() {
    this.currentOps = [];
    this.y = 755;
    this.pages.push(this.currentOps);
  }

  ensureSpace(needed) {
    if (this.y - needed < 54) {
      this.startPage();
    }
  }

  drawText(text, x, y, font, size, color = [0.1, 0.14, 0.22]) {
    this.currentOps.push(
      `${color[0]} ${color[1]} ${color[2]} rg BT /${font} ${size} Tf ${x} ${y} Td (${escapePdfText(text)}) Tj ET`
    );
  }

  drawLine(x1, y1, x2, y2, color = [0.12, 0.35, 0.68], width = 0.8) {
    this.currentOps.push(
      `${color[0]} ${color[1]} ${color[2]} RG ${width} w ${x1} ${y1} m ${x2} ${y2} l S`
    );
  }

  heading(text) {
    this.ensureSpace(28);
    this.y -= 10;
    this.drawText(text.toUpperCase(), 48, this.y, "F2", 10.5, [0.06, 0.28, 0.58]);
    this.y -= 5;
    this.drawLine(48, this.y, 564, this.y, [0.75, 0.82, 0.9], 0.7);
    this.y -= 13;
  }

  paragraph(text, { font = "F1", size = 9.2, indent = 48, maxChars = 96, leading = 12.5, color = [0.15, 0.18, 0.24] } = {}) {
    const lines = wrapText(text, maxChars);
    for (const line of lines) {
      this.ensureSpace(leading);
      this.drawText(line, indent, this.y, font, size, color);
      this.y -= leading;
    }
  }

  bullet(text) {
    const lines = wrapText(text, 90);
    lines.forEach((line, idx) => {
      this.ensureSpace(12.5);
      if (idx === 0) {
        this.drawText("-", 52, this.y, "F2", 9.2, [0.06, 0.28, 0.58]);
      }
      this.drawText(line, 64, this.y, "F1", 9.0, [0.15, 0.18, 0.24]);
      this.y -= 12.2;
    });
    this.y -= 1.5;
  }

  roleHeader(title, rightMeta) {
    this.ensureSpace(18);
    this.y -= 3;
    this.drawText(title, 48, this.y, "F2", 9.8, [0.06, 0.1, 0.18]);
    if (rightMeta) {
      const approxWidth = rightMeta.length * 4.8;
      this.drawText(rightMeta, Math.max(380, 564 - approxWidth), this.y, "F1", 8.8, [0.32, 0.38, 0.48]);
    }
    this.y -= 13;
  }

  build() {
    // Add footers
    const total = this.pages.length;
    this.pages.forEach((ops, i) => {
      ops.push(
        `0.45 0.5 0.58 rg BT /F1 8 Tf 48 30 Td (Ahmed Alawar - Curriculum Vitae) Tj ET`
      );
      ops.push(
        `0.45 0.5 0.58 rg BT /F1 8 Tf 515 30 Td (Page ${i + 1} of ${total}) Tj ET`
      );
    });

    const objects = [];
    const addObj = (body) => {
      objects.push(body);
      return objects.length;
    };

    const fontRegular = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
    const fontBold = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");

    const pageIds = [];
    const pagesPlaceholderIdx = addObj(""); // placeholder

    for (const ops of this.pages) {
      const stream = ops.join("\n");
      const contentId = addObj(`<< /Length ${Buffer.byteLength(stream, "utf8")} >>\nstream\n${stream}\nendstream`);
      const pageId = addObj(
        `<< /Type /Page /Parent ${pagesPlaceholderIdx} 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${fontRegular} 0 R /F2 ${fontBold} 0 R >> >> /Contents ${contentId} 0 R >>`
      );
      pageIds.push(pageId);
    }

    objects[pagesPlaceholderIdx - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;
    const catalogId = addObj(`<< /Type /Catalog /Pages ${pagesPlaceholderIdx} 0 R >>`);

    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    objects.forEach((obj, idx) => {
      offsets.push(Buffer.byteLength(pdf, "utf8"));
      pdf += `${idx + 1} 0 obj\n${obj}\nendobj\n`;
    });

    const xrefOffset = Buffer.byteLength(pdf, "utf8");
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += "0000000000 65535 f \n";
    for (let i = 1; i < offsets.length; i++) {
      pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
    return Buffer.from(pdf, "utf8");
  }
}

const pdf = new PdfBuilder();

// Header
pdf.drawText("AHMED ALAWAR", 48, 755, "F2", 18, [0.05, 0.1, 0.2]);
pdf.drawText("DevOps Engineer | Cloud, Network & Software Security", 300, 758, "F2", 9.8, [0.06, 0.32, 0.65]);
pdf.drawText("Cairo, Egypt  |  ahmedalawar8@gmail.com  |  github.com/ahmedalawar  |  linkedin.com/in/ahmedalawar", 48, 738, "F1", 8.8, [0.3, 0.36, 0.46]);
pdf.drawLine(48, 730, 564, 730, [0.06, 0.32, 0.65], 1.2);
pdf.y = 716;

// Summary
pdf.heading("Professional Summary");
pdf.paragraph(
  "Communication and Electronics Engineering graduate certified in AWS and Huawei Cloud, combining hands-on software engineering with practical cybersecurity, networking, and Linux infrastructure. Experienced in building and deploying web applications and RESTful APIs using Python, Django, Docker, and Nginx, solving offensive/defensive labs (TryHackMe, Hack The Box, Root-Me), and teaching Ethical Hacking, OWASP Top 10, Networking, and Python across 1,000+ live sessions."
);

// Skills
pdf.heading("Core Competencies & Technical Skills");
pdf.bullet("Infrastructure & OS: Linux Administration (Ubuntu, Kali Linux), Windows Server & Client Environments, VMware, Hyper-V.");
pdf.bullet("DevOps & Automation: Docker Containerization, Nginx Web Server & Reverse Proxy, Bash, Python, PowerShell, Git & GitHub.");
pdf.bullet("Cloud Platforms: AWS (Certified Cloud Practitioner), AWS IAM, Huawei Cloud (HCCDA), Cloud Security & VPC Fundamentals.");
pdf.bullet("Backend Engineering: Python, Django, Django REST Framework (DRF), RESTful APIs, SQL (MySQL, SQLite), HTML5, CSS3.");
pdf.bullet("Networking & Defense: TCP/IP, DNS, Routing & Switching (CCNA Curriculum), Site-to-Site VPNs, Firewalls, IPS, ACLs.");
pdf.bullet("Cybersecurity & IAM: Identity & Access Management (IAM / UAM), Least Privilege, OWASP Top 10, Ethical Hacking, CTF Labs.");

// Professional Experience
pdf.heading("Professional Experience");
pdf.roleHeader("Cybersecurity, Networking & Programming Instructor (Rank 5) - iSchool", "Feb 2026 - Present");
pdf.bullet("Delivered 1,000+ live technical sessions teaching Cybersecurity fundamentals, Ethical Hacking, OWASP Top 10 vulnerabilities, Firewalls, Network Defense, TCP/IP protocols, and Python programming.");
pdf.bullet("Diagnose and resolve complex coding, operating system (Windows/Linux), network routing, and security lab issues for students in real time under time pressure.");
pdf.bullet("Break down complex security architectures, access control models, and software engineering concepts into clear, practical lessons in both English and Arabic.");

pdf.roleHeader("Software & Backend Engineer (Freelance / Independent Projects) - Self-Employed", "Jun 2024 - Present");
pdf.bullet("Design, build, and maintain full-stack web applications and RESTful APIs using Python, Django, and MySQL/SQLite with secure session management, authentication, authorization, and OWASP Top 10 input validation.");
pdf.bullet("Work daily in Linux environments, utilizing Docker for containerized deployments and configuring Nginx as a web server and reverse proxy to improve application security, load handling, and service reliability.");
pdf.bullet("Write Python, Bash, and PowerShell scripts to automate environment setup, log checks, and operational workflows while managing source code via Git/GitHub.");
pdf.bullet("Architect relational SQL schemas using OOP principles and perform systematic debugging and root-cause analysis across application, database, and network layers.");

// Projects & Labs
pdf.heading("Featured Projects & Security Labs");
pdf.roleHeader("Secured Dual-Branch Network Topology with VPN & IPS (Graduation Project - Grade: Excellent)", "VPN | IPS | Firewalls | Cisco");
pdf.bullet("Designed and implemented a high-availability, secured network topology connecting dual corporate branches using Site-to-Site VPNs, enterprise firewalls, routers, and Layer 2/3 switches.");
pdf.bullet("Integrated a built-in Network Intrusion Prevention System (IPS) as a secondary defense layer alongside granular port/protocol Access Control Lists (ACLs) to inspect traffic and mitigate attacks in real time.");

pdf.roleHeader("HelpDesk Lite & RESTful API Backend Systems (github.com/ahmedalawar/Icareer_Help_desk_IT)", "Python | Django | Docker | Nginx");
pdf.bullet("Architected and deployed full-stack ticketing and REST API platforms incorporating 3-tier Role-Based Access Control (Employee, Staff, Manager), linear state machine rules, 48h SLA tracking, and immutable audit logs.");
pdf.bullet("Containerized backend services with Docker and configured Nginx for reverse proxy routing, secure request handling, and structured status/error standardization.");

pdf.roleHeader("FitMeal Pro - Cloud AI Web Application", "AWS PartyRock | Cloud AI APIs");
pdf.bullet("Built and deployed an interactive cloud-hosted web application leveraging AWS generative AI services and APIs to process dynamic user inputs and generate automated nutrition and workout plans.");

pdf.roleHeader("Practical Cybersecurity & System Engineering Labs", "TryHackMe | HTB | Root-Me | ALX");
pdf.bullet("Actively solve CTF machines and offensive/defensive labs covering enumeration, OWASP Top 10 exploitation, privilege escalation, traffic analysis, and Linux/Windows permission auditing.");

// Education
pdf.heading("Education");
pdf.roleHeader("B.Sc. in Communication and Electronics Engineering - Benha University", "Sep 2019 - Jun 2024");
pdf.bullet("Graduation Project (Grade: Excellent): Secured Dual-Branch Corporate Network Topology with VPNs, Enterprise Firewalls, Cisco Routers & Switches, and built-in Network IPS.");
pdf.bullet("Relevant Coursework: CCNA (TCP/IP, DNS, Routing & Switching, VLANs, ACLs), Network Security, Operating Systems (Linux & Windows), Programming Fundamentals.");

// Certifications
pdf.heading("Certifications, Courses & Programs");
pdf.bullet("AWS Certified Cloud Practitioner (2026) - AWS Cloud architecture, cloud security & compliance, AWS IAM, shared responsibility model, and least-privilege governance.");
pdf.bullet("Huawei Cloud Certified Developer Associate (HCCDA - Tech Essentials) (Mar 2026) - Credential ID: HWENDCTEDA166235; enterprise networking, cloud security controls, VPCs, and modern IT infrastructure.");
pdf.bullet("McKinsey Forward Program (2026) - Structured problem-solving, analytical thinking, digital adaptability, and corporate communication.");
pdf.bullet("Nginx Web Server & Reverse Proxy Training | LinkedIn Learning (2026) - Web serving, reverse proxy architecture, load balancing, and security hardening.");
pdf.bullet("Next Path Program - Tech Track (Sep 2026) - iCareer x Plan International Egypt career development program.");
pdf.bullet("AWS AI Practitioner Challenge & Vibecoding | LinkedIn Learning (2026) - Cloud AI solution building, automated testing, and modern coding workflows.");

const outPath = path.join(process.cwd(), "public", "Ahmed_Alawar_CV.pdf");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, pdf.build());
console.log("Generated CV PDF:", outPath);
