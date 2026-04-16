import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import ReadmeForm, { type FormData } from "@/components/ReadmeForm";
import ReadmePreview, { generateMarkdown } from "@/components/ReadmePreview";
import CopyButton from "@/components/CopyButton";
import SupportSection from "@/components/SupportSection";

const emptyForm: FormData = {
  name: "",
  title: "",
  about: "",
  skillsCore: "",
  skillsFrontend: "",
  skillsMobile: "",
  skillsBackend: "",
  skillsAnimation: "",
  skillsOther: "",
  whatIBuild: "",
  portfolio: "",
  linkedin: "",
  github: "",
  quote: "",
};

const Index = () => {
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [isDark, setIsDark] = useState(true);
  const markdown = generateMarkdown(formData, isDark);
  const hasContent = Object.values(formData).some((v) => v.trim());

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal size={20} className="text-terminal" />
            <span className="font-mono font-semibold text-foreground">
              readme<span className="text-terminal">.gen</span>
            </span>
          </div>
          <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
        </div>
      </header>

      <section className="container max-w-6xl mx-auto px-4 py-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
            Generate Your{" "}
            <span className="text-terminal">GitHub README</span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto font-mono text-sm">
            <span className="text-terminal">{">"}</span> Fill the form. Preview live. Copy & go.
          </p>
        </motion.div>
      </section>

      <main className="container max-w-6xl mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-card border border-border rounded-xl p-6 glow-terminal max-h-[80vh] overflow-y-auto"
          >
            <ReadmeForm data={formData} onChange={setFormData} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="bg-card border border-border rounded-xl p-6 lg:sticky lg:top-20 lg:self-start"
          >
            <ReadmePreview data={formData} isDark={isDark} />
            {hasContent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4"
              >
                <CopyButton markdown={markdown} />
              </motion.div>
            )}
          </motion.div>
        </div>

        <SupportSection />
      </main>

      <footer className="border-t border-border py-6 text-center">
        <p className="text-muted-foreground text-xs font-mono">
          <span className="text-terminal">$</span> Built with ❤️ for developers
        </p>
      </footer>
    </div>
  );
};

export default Index;
