/*
  DESIGN: Cyberpunk Matrix Aesthetic
  - Quantum visualization background
  - Technical specs with animated reveals
  - Glassmorphism cards
*/

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Lock, Shuffle, Key } from "lucide-react";

const cryptoFeatures = [
  {
    icon: Lock,
    title: "Proprietary Symmetric Algorithm",
    description: "Standard AES uses 14+1 rounds; our pipeline is extended to 17+1 rounds, a mathematically proven improvement that doubles the resources required for each additional round.",
    stats: [
      { value: "17+1", label: "Rounds" },
      { value: "2x", label: "Security per Round" }
    ]
  },
  {
    icon: Shuffle,
    title: "S-Box Lookup Table",
    description: "A configurable S-Box lookup table of 256 bytes allows personalization and additional resistance to cryptanalysis. Every tunnel uses independent transmit and receive keys.",
    stats: [
      { value: "256", label: "Bytes" },
      { value: "2-Way", label: "Key Isolation" }
    ]
  },
  {
    icon: Key,
    title: "Proprietary Pure TRNG (PP-TRNG)",
    description: "PP-TRNG guarantees that all keys and IVs are truly random, not predictable, and pass all required standards. This ensures every packet is unique.",
    stats: [
      { value: "100%", label: "True Random" },
      { value: "∞", label: "Entropy" }
    ]
  }
];

export function CryptoEngineSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <section id="crypto" className="py-24 relative overflow-hidden">
      {/* Background with quantum image */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "url('/images/quantum-abstract.png')",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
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
            ENCRYPTION CORE
          </span>
          <h2 className="font-mono text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Cryptographic </span>
            <span className="text-primary text-glow-cyan">Engine</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Our system employs a proprietary symmetric algorithm based on AES-GCM, 
            customized and extended for post-quantum resilience.
          </p>
        </motion.div>
        
        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {cryptoFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              className="group"
            >
              <div className="glass-card rounded-2xl p-8 h-full hover:border-primary/40 transition-all duration-300 relative overflow-hidden">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-secondary/0 group-hover:from-primary/5 group-hover:to-secondary/5 transition-all duration-500" />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-7 h-7 text-primary pulse-glow" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-mono font-semibold text-xl text-foreground mb-4">
                    {feature.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {feature.description}
                  </p>
                  
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
                    {feature.stats.map((stat, statIndex) => (
                      <div key={statIndex} className="text-center">
                        <div className="font-mono text-2xl font-bold text-primary text-glow-cyan">
                          {stat.value}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Bottom highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 glass-card rounded-full px-8 py-4">
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
            <span className="font-mono text-sm text-muted-foreground">
              Post-Quantum Resilient • Hardware-Only • Zero Software Attack Surface
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
