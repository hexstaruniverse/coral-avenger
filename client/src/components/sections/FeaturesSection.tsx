/*
  DESIGN: Cyberpunk Matrix Aesthetic
  - Glassmorphism feature cards
  - Animated counters for stats
  - Glowing icons
*/

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { 
  Layers, 
  Globe, 
  Minimize2, 
  Gauge, 
  Box, 
  Timer, 
  KeyRound, 
  Key, 
  GitBranch 
} from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Layer-2 Encryption",
    description: "Encryption at Layer 2 is performed at line rate, concealing MAC addresses, IP headers, and VLAN tags.",
    highlight: "Line Rate"
  },
  {
    icon: Globe,
    title: "UDP Tunneling",
    description: "The fully encrypted Layer 2 frame is encapsulated in UDP at Layer 4, enabling it to traverse any ISP.",
    highlight: "Layer 4"
  },
  {
    icon: Minimize2,
    title: "Minimal Overhead",
    description: "Each encrypted frame adds only 96 bytes of overhead, ensuring efficient bandwidth utilization.",
    stat: "96",
    statLabel: "bytes"
  },
  {
    icon: Gauge,
    title: "Throughput",
    description: "Full duplex mode delivering simultaneous line-rate encryption and decryption.",
    stat: "400",
    statLabel: "Gb/s"
  },
  {
    icon: Box,
    title: "MTU",
    description: "Maximum Transmission Unit up to 9600 bytes, enabling efficient transfer of large volumes of data.",
    stat: "9600",
    statLabel: "bytes"
  },
  {
    icon: Timer,
    title: "Latency",
    description: "Deterministic latency below one millisecond, ensuring real-time responsiveness.",
    stat: "<1",
    statLabel: "ms"
  },
  {
    icon: KeyRound,
    title: "Encryption Algorithm",
    description: "Proprietary symmetric encryption algorithm based on AES256 GCM with hardware pipeline implementation.",
    highlight: "AES256 GCM"
  },
  {
    icon: Key,
    title: "Unique Keys",
    description: "Each cryptographic tunnel has unique keys on both transmitting and receiving sides.",
    highlight: "Per Tunnel"
  },
  {
    icon: GitBranch,
    title: "Parallel Tunnels",
    description: "Support up to 256 cryptographic tunnels operating in parallel, expandable to 1,000+.",
    stat: "256+",
    statLabel: "tunnels"
  }
];

function AnimatedCounter({ value, label }: { value: string; label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  
  const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
  const prefix = value.startsWith('<') ? '<' : '';
  const suffix = value.endsWith('+') ? '+' : '';
  
  useEffect(() => {
    if (isInView && numericValue > 0) {
      const duration = 2000;
      const steps = 60;
      const increment = numericValue / steps;
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setCount(numericValue);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      
      return () => clearInterval(timer);
    }
  }, [isInView, numericValue]);
  
  return (
    <div ref={ref} className="text-center">
      <div className="font-mono text-4xl font-bold text-primary text-glow-cyan">
        {prefix}{count}{suffix}
      </div>
      <div className="text-sm text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

export function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <section id="features" className="py-24 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/5 to-background" />
      
      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-card text-primary font-mono text-sm tracking-wider mb-6">
            CORE CAPABILITIES
          </span>
          <h2 className="font-mono text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Enterprise-Grade </span>
            <span className="text-primary text-glow-cyan">Features</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Built for performance, security, and reliability. Every feature is designed 
            to deliver maximum protection with minimal overhead.
          </p>
        </motion.div>
        
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="glass-card rounded-xl p-6 h-full transition-all duration-300 hover:scale-[1.02]">
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary pulse-glow" />
                </div>
                
                {/* Title */}
                <h3 className="font-mono text-lg font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                
                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {feature.description}
                </p>
                
                {/* Stat or Highlight */}
                {feature.stat ? (
                  <AnimatedCounter value={feature.stat} label={feature.statLabel || ''} />
                ) : feature.highlight ? (
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-mono">
                    {feature.highlight}
                  </div>
                ) : null}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
