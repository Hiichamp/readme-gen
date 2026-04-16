import { Heart, Copy, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const SupportSection = () => {
  const upiId = "himanshu635271@axl";
  const upiLink = `upi://pay?pa=${upiId}&pn=Himanshu%20Kumar&cu=INR`;

  // 📲 WhatsApp link (with pre-filled message)
  const whatsappNumber = "919889808476"; // country code + number
  const whatsappMessage = encodeURIComponent(
    "Hey Himanshu, I checked your tool README GEN 🚀. Wanted to connect with you."
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId);
    alert("UPI ID copied! Paste it in any UPI app 🚀");
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="text-center py-16 border-t border-border"
    >
      <p className="text-muted-foreground text-sm font-mono mb-3">
        <span className="text-terminal">{"// "}</span>If this tool helped you
      </p>

      <h3 className="text-xl font-semibold text-foreground mb-4">
        Support the Developer
      </h3>

      <p className="text-muted-foreground text-sm mb-4 max-w-md mx-auto">
        This tool is free and open. If you find it useful, you can support via UPI ❤️
      </p>

      {/* 💰 UPI ID */}
      <p className="text-xs text-muted-foreground mb-3 font-mono">
        UPI ID: <span className="text-terminal">{upiId}</span>
      </p>

      <p className="text-xs text-muted-foreground mb-6">
        Even ₹10 helps support development 🚀
      </p>

      {/* 🚀 Buttons */}
      <div className="flex justify-center gap-4 flex-wrap">
        
        {/* 💸 Pay via UPI */}
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href={upiLink}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-secondary text-secondary-foreground hover:bg-muted border border-border transition-colors font-medium text-sm"
        >
          <Heart size={16} className="text-terminal" /> Pay via UPI
        </motion.a>

        {/* 📋 Copy UPI */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border hover:bg-muted transition-colors font-medium text-sm"
        >
          <Copy size={16} /> Copy UPI ID
        </motion.button>

        {/* 📲 WhatsApp Contact */}
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border hover:bg-muted transition-colors font-medium text-sm"
        >
          <MessageCircle size={16} /> Contact on WhatsApp
        </motion.a>

      </div>
    </motion.section>
  );
};

export default SupportSection;