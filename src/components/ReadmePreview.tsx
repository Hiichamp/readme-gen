import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { motion } from "framer-motion";
import type { FormData } from "./ReadmeForm";

interface Props {
  data: FormData;
  isDark: boolean;
}

const generateMarkdown = (data: FormData, isDark: boolean): string => {
  const lines: string[] = [];

  // Header
  if (data.name) {
    lines.push(`<h1 align="center">Hi 👋, I'm ${data.name}</h1>`);
    lines.push("");
  }

  if (data.title) {
    lines.push(`<h3 align="center">🚀 ${data.title}</h3>`);
    lines.push("");
  }

  // Typing SVG
  if (data.title) {
    const typingLines = data.title
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => s.replace(/\s+/g, "+"))
      .join(";");
    const color = isDark ? "00F7FF" : "2563EB";
    lines.push(`<p align="center">`);
    lines.push(`  <img src="https://readme-typing-svg.herokuapp.com?size=25&duration=3000&color=${color}&center=true&vCenter=true&width=600&lines=${typingLines}" />`);
    lines.push(`</p>`);
    lines.push("");
  }

  lines.push("---");
  lines.push("");

  // About Me
  if (data.about) {
    lines.push("### 👨‍💻 About Me");
    lines.push("");
    const aboutLines = data.about.split("\n").filter((l) => l.trim());
    aboutLines.forEach((line) => {
      const trimmed = line.trim();
      lines.push(`- ${trimmed.startsWith("-") ? trimmed.slice(1).trim() : trimmed}`);
    });
    lines.push("");
    lines.push("---");
    lines.push("");
  }

  // Tech Stack
  const skillSections: { emoji: string; label: string; key: keyof FormData }[] = [
    { emoji: "🚀", label: "Core", key: "skillsCore" },
    { emoji: "🎨", label: "Frontend", key: "skillsFrontend" },
    { emoji: "📱", label: "Mobile", key: "skillsMobile" },
    { emoji: "⚙️", label: "Backend & Tools", key: "skillsBackend" },
    { emoji: "🎬", label: "Animation & UI", key: "skillsAnimation" },
    { emoji: "🤖", label: "Other", key: "skillsOther" },
  ];

  const hasSkills = skillSections.some((s) => (data[s.key] as string).trim());

  if (hasSkills) {
    lines.push("### 🛠️ Tech Stack");
    lines.push("");
    skillSections.forEach((section) => {
      const val = (data[section.key] as string).trim();
      if (val) {
        lines.push(`#### ${section.emoji} ${section.label}`);
        lines.push("");
        const items = val.split(",").map((s) => s.trim()).filter(Boolean);
        lines.push(items.map((s) => `\`${s}\``).join(" • "));
        lines.push("");
      }
    });
    lines.push("---");
    lines.push("");
  }

  // Portfolio
  if (data.portfolio) {
    lines.push("### 🌐 Portfolio");
    lines.push("");
    lines.push(`🔗 ${data.portfolio}`);
    lines.push("");
    lines.push("---");
    lines.push("");
  }

  // What I Build
  if (data.whatIBuild) {
    lines.push("### 🔥 What I Build");
    lines.push("");
    const buildLines = data.whatIBuild.split("\n").filter((l) => l.trim());
    buildLines.forEach((line) => {
      const trimmed = line.trim();
      lines.push(`- ${trimmed.startsWith("-") ? trimmed.slice(1).trim() : trimmed}`);
    });
    lines.push("");
    lines.push("---");
    lines.push("");
  }

  // Connect With Me - Badges
  if (data.portfolio || data.linkedin || data.github) {
    lines.push("### 📫 Connect With Me");
    lines.push("");
    if (data.portfolio) {
      lines.push(`<p align="center">`);
      lines.push(`  <a href="${data.portfolio}">`);
      lines.push(`    <img src="https://img.shields.io/badge/Portfolio-000?style=for-the-badge&logo=google-chrome&logoColor=white" />`);
      lines.push(`  </a>`);
      lines.push(`</p>`);
      lines.push("");
    }
    if (data.linkedin) {
      lines.push(`<p align="center">`);
      lines.push(`  <a href="${data.linkedin}">`);
      lines.push(`    <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" />`);
      lines.push(`  </a>`);
      lines.push(`</p>`);
      lines.push("");
    }
    if (data.github) {
      lines.push(`<p align="center">`);
      lines.push(`  <a href="https://github.com/${data.github}">`);
      lines.push(`    <img src="https://img.shields.io/badge/GitHub-111?style=for-the-badge&logo=github&logoColor=white" />`);
      lines.push(`  </a>`);
      lines.push(`</p>`);
      lines.push("");
    }
    lines.push("---");
    lines.push("");
  }

  // Quote
  if (data.quote) {
    lines.push(`⭐ **"${data.quote}"**`);
    lines.push("");
  }

  return lines.join("\n");
};

export { generateMarkdown };

const ReadmePreview = ({ data, isDark }: Props) => {
  const markdown = generateMarkdown(data, isDark);
  const isEmpty = !Object.values(data).some((v) => v.trim());

  return (
    <div className="relative">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-destructive" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-primary" />
        <span className="ml-2 text-muted-foreground font-mono text-sm">README.md</span>
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-[400px] max-h-[600px] rounded-lg bg-background border border-border p-6 overflow-auto"
      >
        {isEmpty ? (
          <div className="flex items-center justify-center h-[350px] text-muted-foreground font-mono text-sm">
            <span className="text-terminal">{">"}</span>
            <span className="ml-2">Start typing to see your README...</span>
            <span className="w-2 h-5 bg-terminal ml-1 animate-cursor-blink" />
          </div>
        ) : (
          <div className="prose prose-sm dark:prose-invert max-w-none prose-headings:font-sans prose-code:font-mono prose-code:text-terminal prose-code:bg-secondary prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none prose-a:text-terminal prose-hr:border-border prose-img:inline prose-img:m-0">
            <ReactMarkdown rehypePlugins={[rehypeRaw]}>{markdown}</ReactMarkdown>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ReadmePreview;
