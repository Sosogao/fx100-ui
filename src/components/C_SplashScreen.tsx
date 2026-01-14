import { GridGlowBackground } from "@/components/ui/grid-glow-background";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import concentratorLogo from "@/assets/concentrator-logo.svg";

interface C_SplashScreenProps {
  onComplete: () => void;
}

const C_SplashScreen = ({ onComplete }: C_SplashScreenProps) => {
  return (
    <div className="fixed inset-0 z-[100]">
      <GridGlowBackground
        backgroundColor="#0a0a0a"
        gridColor="rgba(20, 184, 166, 0.1)"
        gridSize={50}
        glowColors={["#1b75ba", "#1b75ba", "#2967b2", "#2967b2", "#1b75ba", "#543d99", "#2967b2", "#652d8f"]}
        glowCount={8}
      >
        <div className="text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0, duration: 0.8 }}
            className="flex flex-col items-center justify-center mb-8"
          >
            <img src={concentratorLogo} alt="Concentrator Logo" className="w-32 h-32 mb-4" />
            <span className="text-3xl font-bold text-white">Concentrator</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-4 inline-block rounded-full border border-white/20 bg-transparent px-4 py-1.5 text-sm text-white/80"
          >
            Maximize Your Yield Farming Returns
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-3xl font-bold tracking-tight text-white sm:text-6xl"
          >
            Automated Yield Optimization
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/60"
          >
            Concentrate your DeFi rewards and maximize returns with automated compounding strategies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-10 flex flex-col items-center justify-center gap-4"
          >
            <button 
              onClick={onComplete}
              className="rounded-full bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 px-6 py-3 text-lg font-semibold shadow-lg shadow-[#60a5fa]/20 transition-transform hover:scale-105 flex flex-col items-center"
            >
              <span>Launch Concentrator</span>
              <span className="text-xs font-normal text-white">Auto-compound Your Yields</span>
            </button>
            <a 
              href="https://docs.aladdin.club/concentrator"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl font-bold text-white mt-2 hover:text-white/80 transition-colors"
            >
              Learn more →
            </a>
          </motion.div>
        </div>
      </GridGlowBackground>
    </div>
  );
};

export default C_SplashScreen;
