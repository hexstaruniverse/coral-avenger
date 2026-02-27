/*
  DESIGN: Cyberpunk Matrix Aesthetic
  - Use case cards with icons
  - Industry-specific applications
  - Glassmorphism styling
*/

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Cloud, Smartphone, Monitor, Heart, Video, Factory } from "lucide-react";

const integrations = [
  {
    icon: Cloud,
    title: "Cloud & Data Centers",
    description: "With high performance of up to 400 Gb/s throughput, it enables secure local cloud storage, edge buffering, and real-time analytics.",
    useCases: ["Encrypted backups", "Multi-tenant isolation", "Secure AI workloads"]
  },
  {
    icon: Smartphone,
    title: "Portable Encryption Device",
    description: "Our standalone hardware device delivers powerful encryption in a compact design, fitting seamlessly into your pocket.",
    useCases: ["Mobile security", "Field operations", "Executive protection"]
  },
  {
    icon: Monitor,
    title: "Desktop & Workstations",
    description: "Compact PCIe solutions provide 1 Gb/s to 10 Gb/s secure links, ideal for developers, analysts, or government offices.",
    useCases: ["Secure development", "Government compliance", "Research protection"]
  },
  {
    icon: Heart,
    title: "Medical Equipment",
    description: "Custom modules safeguard patient monitoring systems, diagnostic machines, and connected surgical tools.",
    useCases: ["HIPAA compliance", "GDPR compliance", "Real-time monitoring"]
  },
  {
    icon: Video,
    title: "CCTV & Video Networks",
    description: "Encryption modules secure IP cameras and NVRs, ensuring video feeds remain confidential and tamper-proof.",
    useCases: ["Law enforcement", "Airport security", "Smart city surveillance"]
  },
  {
    icon: Factory,
    title: "Industrial Control & Edge",
    description: "Rugged and efficient hardware ensures reliable encryption at the edge, protecting sensitive industrial data in real time.",
    useCases: ["Critical infrastructure", "Automation systems", "Edge environments"]
  }
];

export function IntegrationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <section id="integration" className="py-24 relative overflow-hidden">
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
          <span className="inline-block px-4 py-2 rounded-full glass-card text-primary font-mono text-sm tracking-wider mb-6">
            DEPLOYMENT SCENARIOS
          </span>
          <h2 className="font-mono text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Client </span>
            <span className="text-primary text-glow-cyan">Integration</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            The architecture is designed to extend seamlessly across different environments, 
            from large-scale cloud deployments to specialized embedded systems.
          </p>
        </motion.div>
        
        {/* Integration Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map((integration, index) => (
            <motion.div
              key={integration.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group"
            >
              <div className="glass-card rounded-2xl p-6 h-full hover:border-primary/40 transition-all duration-300 relative overflow-hidden">
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-secondary/0 group-hover:from-primary/5 group-hover:to-secondary/5 transition-all duration-500" />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <integration.icon className="w-7 h-7 text-primary" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-mono font-semibold text-xl text-foreground mb-3">
                    {integration.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                    {integration.description}
                  </p>
                  
                  {/* Use Cases */}
                  <div className="flex flex-wrap gap-2">
                    {integration.useCases.map((useCase, ucIndex) => (
                      <span 
                        key={ucIndex}
                        className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono"
                      >
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground text-sm">
            Every implementation reuses the same <span className="text-primary">cryptographic core</span>, 
            <span className="text-primary"> Pure TRNG</span>, and 
            <span className="text-primary"> FPGA-based security pipeline</span>, 
            ensuring consistent protection and deterministic performance.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
