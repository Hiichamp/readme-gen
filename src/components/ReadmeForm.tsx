import { motion } from "framer-motion";

export interface FormData {
  name: string;
  title: string;
  about: string;
  skillsCore: string;
  skillsFrontend: string;
  skillsMobile: string;
  skillsBackend: string;
  skillsAnimation: string;
  skillsOther: string;
  whatIBuild: string;
  portfolio: string;
  linkedin: string;
  github: string;
  quote: string;
}

interface Props {
  data: FormData;
  onChange: (data: FormData) => void;
}

const fieldGroups: {
  label: string;
  fields: { key: keyof FormData; label: string; placeholder: string; multiline?: boolean }[];
}[] = [
  {
    label: "Basics",
    fields: [
      { key: "name", label: "Name", placeholder: "Rakesh Kumar" },
      { key: "title", label: "Title / Tagline", placeholder: "Full Stack Developer | AI Automation | MERN Specialist" },
      { key: "about", label: "About Me (one per line)", placeholder: "💻 Full Stack Developer specializing in MERN Stack\n🚀 Part of a Canada-based startup\n🤖 Passionate about AI Automation", multiline: true },
    ],
  },
  {
    label: "Tech Stack",
    fields: [
      { key: "skillsCore", label: "🚀 Core", placeholder: "MERN Stack, JavaScript, Java, Python" },
      { key: "skillsFrontend", label: "🎨 Frontend", placeholder: "React.js, Next.js, HTML, CSS, Tailwind CSS" },
      { key: "skillsMobile", label: "📱 Mobile", placeholder: "React Native, Expo" },
      { key: "skillsBackend", label: "⚙️ Backend & Tools", placeholder: "Node.js, MongoDB, Postman, Git, GitHub" },
      { key: "skillsAnimation", label: "🎬 Animation & UI", placeholder: "GSAP, Framer Motion, Locomotive Scroll" },
      { key: "skillsOther", label: "🤖 Other", placeholder: "AI Automation, API Integrations" },
    ],
  },
  {
    label: "Projects & Links",
    fields: [
      { key: "whatIBuild", label: "What I Build (one per line)", placeholder: "🌐 Modern, responsive web applications\n⚡ AI-powered automation systems\n📱 Cross-platform mobile apps", multiline: true },
      { key: "portfolio", label: "Portfolio URL", placeholder: "https://www.com" },
      { key: "linkedin", label: "LinkedIn URL", placeholder: "https://www.linkedin.com/in/" },
      { key: "github", label: "GitHub Username", placeholder: "YOUR_USERNAME" },
      { key: "quote", label: "Quote / Motto", placeholder: "Building things that people actually use." },
    ],
  },
];

const ReadmeForm = ({ data, onChange }: Props) => {
  const update = (key: keyof FormData, value: string) => {
    onChange({ ...data, [key]: value });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-3 h-3 rounded-full bg-destructive" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-primary" />
        <span className="ml-2 text-muted-foreground font-mono text-sm">profile.config</span>
      </div>

      {fieldGroups.map((group, gi) => (
        <div key={group.label}>
          <p className="text-xs font-mono text-terminal mb-3 uppercase tracking-wider">
            {"// "}{group.label}
          </p>
          <div className="space-y-3">
            {group.fields.map((field, i) => (
              <motion.div
                key={field.key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (gi * 3 + i) * 0.03, duration: 0.3 }}
              >
                <label className="block text-sm font-medium text-muted-foreground mb-1 font-mono">
                  <span className="text-terminal">$</span> {field.label}
                </label>
                {field.multiline ? (
                  <textarea
                    value={data[field.key]}
                    onChange={(e) => update(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    rows={3}
                    className="w-full rounded-lg bg-background border border-border px-4 py-2.5 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all font-mono text-sm resize-none"
                  />
                ) : (
                  <input
                    type="text"
                    value={data[field.key]}
                    onChange={(e) => update(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full rounded-lg bg-background border border-border px-4 py-2.5 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all font-mono text-sm"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReadmeForm;
