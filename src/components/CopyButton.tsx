import { Copy, Lock, Check, ExternalLink } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  markdown: string;
}

const TELEGRAM_GROUP_URL = "https://t.me/+dFNkfdmi-4E0NGY9";

const CopyButton = ({ markdown }: Props) => {
  const [unlocked, setUnlocked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  const handleCopy = async () => {
    if (!unlocked) {
      setShowPrompt(true);
      return;
    }
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleJoined = () => {
    setUnlocked(true);
    setShowPrompt(false);
  };

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleCopy}
        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all font-mono text-sm ${
          copied
            ? "bg-primary text-primary-foreground"
            : unlocked
            ? "bg-primary text-primary-foreground hover:opacity-90 glow-terminal-sm"
            : "bg-secondary text-secondary-foreground hover:bg-muted border border-border"
        }`}
      >
        {copied ? (
          <>
            <Check size={16} /> Copied!
          </>
        ) : unlocked ? (
          <>
            <Copy size={16} /> Copy Markdown
          </>
        ) : (
          <>
            <Lock size={16} /> Copy Markdown
          </>
        )}
      </motion.button>

      <AnimatePresence>
        {showPrompt && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute top-full mt-3 left-0 right-0 sm:left-auto sm:right-auto sm:w-80 bg-card border border-border rounded-xl p-5 shadow-xl z-50"
          >
            <p className="text-sm text-foreground font-medium mb-1">Join our community first 🚀</p>
            <p className="text-xs text-muted-foreground mb-4">
              Join our Telegram group to unlock the copy feature. It's free!
            </p>
            <div className="flex gap-2">
              <a
                href={TELEGRAM_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 bg-[hsl(200,80%,50%)] text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <ExternalLink size={14} /> Join Telegram
              </a>
              <button
                onClick={handleJoined}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
              >
                I've Joined ✓
              </button>
            </div>
            <button
              onClick={() => setShowPrompt(false)}
              className="absolute top-2 right-3 text-muted-foreground hover:text-foreground text-lg"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CopyButton;
