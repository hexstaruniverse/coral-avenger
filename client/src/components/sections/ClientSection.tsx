/*
  DESIGN: Cyberpunk Matrix Aesthetic
  - Client device showcase
  - Speed tiers with animated cards
  - Technical specifications
*/

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Monitor, Timer, Box, Zap, Shuffle, Layers, Key } from "lucide-react";

const speedTiers = [
  { speed: "1 Gb/s", tunnels: "256", description: "up to 256 simultaneous tunnels in full duplex" },
  { speed: "10 Gb/s", tunnels: "256", description: "up to 256 simultaneous tunnels in full duplex" },
  { speed: "100 Gb/s", tunnels: "1000+", description: "over 1000 simultaneous tunnels in full duplex" },
  { speed: "400 Gb/s", tunnels: "1000+", description: "over 1000 simultaneous tunnels in full duplex" },
];

const clientFeatures = [
  { icon: Timer, title: "Low Latency", description: "Latency is below one millisecond, ensuring real-time responsiveness." },
  { icon: Box, title: "9600 bytes", description: "Frame size extends to 9,600 bytes, reducing overhead for bulk data transfers." },
  { icon: Zap, title: "Ultra-low Power", description: "Despite high performance, clients operate with ultra-low power consumption." },
  { icon: Shuffle, title: "PP-TRNG", description: "Every Client contains the same PP-TRNG, generating fresh IVs for every packet." },
  { icon: Layers, title: "Layer 2 Encryption", description: "Encryption operates at Layer 2, concealing MAC addresses and IP headers." },
  { icon: Key, title: "Ephemeral Keys", description: "Keys exist only within FPGA registers and are destroyed when re-keyed." },
];

export function ClientSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <section id="client" className="py-24 relative overflow-hidden">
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
            ENDPOINT DEVICE
          </span>
          <h2 className="font-mono text-4xl md:text-5xl font-bold mb-6">
            <span className="text-primary text-glow-cyan">Client</span>
            <br />
            <span className="text-foreground text-2xl md:text-3xl">Encryption Device</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            The Client is the endpoint of the secure network. It delivers line-rate encryption 
            and decryption with minimal energy consumption.
          </p>
        </motion.div>
        
        {/* Speed Tiers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {speedTiers.map((tier, index) => (
              <motion.div
                key={tier.speed}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="glass-card rounded-xl p-6 text-center hover:border-primary/40 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <Monitor className="w-6 h-6 text-primary" />
                </div>
                <div className="font-mono text-3xl font-bold text-primary text-glow-cyan mb-2">
                  {tier.speed}
                </div>
                <div className="text-sm text-muted-foreground">
                  {tier.description}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clientFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="glass-card rounded-xl p-6 hover:border-primary/40 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-mono font-semibold text-foreground mb-2">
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
    </section>
  );
}
