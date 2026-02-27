/*
  DESIGN: Cyberpunk Matrix Aesthetic
  - Product showcase with device image
  - Specs grid with animated reveals
  - Glassmorphism cards
*/

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Server, Shield, Network, Gauge, Settings, Lock } from "lucide-react";

const relayFeatures = [
  {
    icon: Server,
    title: "The Network Orchestrator",
    description: "The Relay is the orchestrator of the secure communication network, deployed in a protected segment with only a single UDP port exposed."
  },
  {
    icon: Shield,
    title: "Hardware-Only Security Engine",
    description: "Entirely hardware-based architecture with every function implemented in FPGA fabric. No OS, drivers, or software stack present."
  },
  {
    icon: Network,
    title: "Modular P2P Networking",
    description: "Establishes encrypted UDP tunnels with Clients using UDP hole punching for direct peer-to-peer connections."
  },
  {
    icon: Gauge,
    title: "Secure Throughput",
    description: "Performance scales from 10 Gb/s baseline to 100 Gb/s, 200 Gb/s, and 400 Gb/s WAN interfaces."
  },
  {
    icon: Settings,
    title: "Hardware-Enforced Network Control",
    description: "Connects to CMS via separate Ethernet link for complete management isolation and real-time monitoring."
  },
  {
    icon: Lock,
    title: "Policies Locked in Hardware",
    description: "All policy enforcement—bandwidth caps, tunnel limits, access-control rules—is carried out in FPGA hardware."
  }
];

const specs = [
  { label: "Base Throughput", value: "10 Gb/s" },
  { label: "Max Throughput", value: "400 Gb/s" },
  { label: "Base Tunnels", value: "256" },
  { label: "Max Tunnels", value: "1,000+" },
];

export function RelaySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <section id="relay" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/5 to-background" />
      
      <div className="container mx-auto relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-card text-secondary font-mono text-sm tracking-wider mb-6">
            NETWORK MANAGER
          </span>
          <h2 className="font-mono text-4xl md:text-5xl font-bold mb-6">
            <span className="text-secondary text-glow-purple">Relay</span>
            <br />
            <span className="text-foreground text-2xl md:text-3xl">Encrypted Network Manager</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            The Relay serves as the hardened broker of encrypted tunnels, exposing only a single port 
            while managing global connectivity with ultra-low latency.
          </p>
        </motion.div>
        
        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Device Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-secondary/10 blur-3xl" />
              
              <img 
                src="/images/relay-device.png" 
                alt="Relay Encrypted Network Manager Device"
                className="relative w-full h-auto rounded-xl"
              />
            </div>
            
            {/* Specs overlay */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-6 glass-card rounded-xl p-6"
            >
              <h4 className="font-mono font-semibold text-foreground mb-4">Specifications</h4>
              <div className="grid grid-cols-2 gap-4">
                {specs.map((spec, index) => (
                  <div key={index} className="text-center p-3 bg-background/50 rounded-lg">
                    <div className="font-mono text-xl font-bold text-primary">
                      {spec.value}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {spec.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
          
          {/* Feature Cards */}
          <div className="grid gap-4">
            {relayFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="glass-card rounded-xl p-5 hover:border-secondary/40 transition-all duration-300 group"
              >
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/20 transition-colors">
                    <feature.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-mono font-semibold text-foreground mb-1">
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
