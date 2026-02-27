/*
  DESIGN: Cyberpunk Matrix Aesthetic
  - FPGA chip visualization
  - Animated circuit patterns
  - Info cards with glow effects
*/

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Cpu, Shield, Zap, RefreshCw } from "lucide-react";

const fpgaFeatures = [
  {
    icon: Shield,
    title: "Bitstream-Defined Protection",
    description: "Unlike CPUs or GPUs that rely on fixed architectures and software, an FPGA defines the hardware itself through a bitstream configuration file, making it function as a dedicated custom chip."
  },
  {
    icon: Cpu,
    title: "OS Less",
    description: "All core functions—packet parsing, key management, and encryption—are executed directly in hardware. With no operating system present, software vulnerabilities are eliminated."
  },
  {
    icon: RefreshCw,
    title: "Flexible Hardware, Fixed Security",
    description: "Unlike ASICs, FPGAs can be securely updated by loading cryptographically signed bitstreams, combining flexibility with security."
  },
  {
    icon: Zap,
    title: "Quantum-Resistant",
    description: "A proprietary encryption pipeline combined with PP-TRNG is embedded directly in FPGA logic, ensuring post-quantum resilience."
  }
];

export function FPGASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <section id="fpga" className="py-24 relative overflow-hidden">
      {/* Dark gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[oklch(0.06_0.02_260)] to-background" />
      
      {/* Circuit pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10h80v80H10z' stroke='%2300FFE5' stroke-width='0.5' fill='none'/%3E%3Cpath d='M30 10v80M50 10v80M70 10v80M10 30h80M10 50h80M10 70h80' stroke='%2300FFE5' stroke-width='0.3' fill='none'/%3E%3Ccircle cx='30' cy='30' r='3' fill='%2300FFE5'/%3E%3Ccircle cx='50' cy='50' r='3' fill='%2300FFE5'/%3E%3Ccircle cx='70' cy='70' r='3' fill='%2300FFE5'/%3E%3C/svg%3E")`,
          backgroundSize: '100px 100px'
        }} />
      </div>
      
      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-card text-primary font-mono text-sm tracking-wider mb-6">
            HARDWARE FOUNDATION
          </span>
          <h2 className="font-mono text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Why </span>
            <span className="text-primary text-glow-cyan">FPGA</span>
            <span className="text-foreground">?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            An FPGA (Field-Programmable Gate Array) is a reconfigurable semiconductor device 
            that can be programmed at the hardware level to perform custom digital logic.
          </p>
        </motion.div>
        
        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* FPGA Chip Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
              
              <img 
                src="/images/fpga-chip.png" 
                alt="FPGA Chip Visualization"
                className="relative w-full max-w-lg mx-auto float"
              />
              
              {/* Animated circuit lines */}
              <div className="absolute top-1/2 left-0 w-full h-0.5 circuit-line" />
              <div className="absolute top-0 left-1/2 w-0.5 h-full circuit-line" style={{ animationDelay: '1s' }} />
            </div>
            
            {/* Stats overlay */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1 }}
              className="absolute bottom-4 left-4 right-4 glass-card rounded-xl p-4"
            >
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="font-mono text-2xl font-bold text-primary">0</div>
                  <div className="text-xs text-muted-foreground">OS Vulnerabilities</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold text-primary">100%</div>
                  <div className="text-xs text-muted-foreground">Hardware Logic</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold text-primary">∞</div>
                  <div className="text-xs text-muted-foreground">Parallel Ops</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Feature Cards */}
          <div className="space-y-6 order-1 lg:order-2">
            {fpgaFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
                className="glass-card rounded-xl p-6 hover:border-primary/40 transition-all duration-300 group"
              >
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0 group-hover:from-primary/30 group-hover:to-secondary/30 transition-all">
                    <feature.icon className="w-6 h-6 text-primary pulse-glow" />
                  </div>
                  <div>
                    <h3 className="font-mono font-semibold text-lg text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
