/*
  DESIGN: Cyberpunk Matrix Aesthetic
  - Network diagram visualization
  - Animated connection lines
  - Glassmorphism info cards
*/

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Server, Monitor, Cloud, Shield, Wifi, Lock } from "lucide-react";

const architecturePoints = [
  {
    icon: Server,
    title: "Relay (Encrypted Network Manager)",
    description: "The hardened broker of encrypted tunnels, exposing only a single port while managing global connectivity."
  },
  {
    icon: Monitor,
    title: "Client Encryption Unit",
    description: "High-performance, energy-efficient encryption at the edge, enabling secure peer-to-peer communication."
  },
  {
    icon: Shield,
    title: "FPGA Hardware",
    description: "Both devices operate entirely in FPGA hardware, eliminating software vulnerabilities and guaranteeing deterministic performance."
  },
  {
    icon: Lock,
    title: "Customized Symmetric Algorithm",
    description: "Extends beyond standard AES pipeline with additional layers of security for quantum resilience."
  },
  {
    icon: Wifi,
    title: "UDP Hole-Punching",
    description: "Direct peer-to-peer tunnels bypass NATs, VPNs, and firewalls for secure, low-latency connections."
  },
  {
    icon: Cloud,
    title: "Cross-Platform Compatible",
    description: "Runs seamlessly across all operating systems without compromising performance or security."
  }
];

export function ArchitectureSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <section id="architecture" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-card text-primary font-mono text-sm tracking-wider mb-6">
            SYSTEM DESIGN
          </span>
          <h2 className="font-mono text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">System </span>
            <span className="text-primary text-glow-cyan">Architecture</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Two core devices form the foundation of this solution, creating a communication 
            fabric that is resilient, scalable, and future-proof.
          </p>
        </motion.div>
        
        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Network Diagram */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden border-glow-cyan">
              <img 
                src="/images/network-diagram.png" 
                alt="System Architecture Network Diagram"
                className="w-full h-auto"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
            
            {/* Floating labels */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="absolute -top-4 -right-4 glass-card px-4 py-2 rounded-lg"
            >
              <span className="text-primary font-mono text-sm">P2P Encrypted</span>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 1 }}
              className="absolute -bottom-4 -left-4 glass-card px-4 py-2 rounded-lg"
            >
              <span className="text-secondary font-mono text-sm">PP-TRNG Secured</span>
            </motion.div>
          </motion.div>
          
          {/* Architecture Points */}
          <div className="space-y-4">
            {architecturePoints.map((point, index) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="glass-card rounded-xl p-5 hover:border-primary/40 transition-all duration-300 group"
              >
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <point.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-mono font-semibold text-foreground mb-1">
                      {point.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {point.description}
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
