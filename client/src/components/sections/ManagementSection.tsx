/*
  DESIGN: Cyberpunk Matrix Aesthetic
  - Dashboard preview visualization
  - Telemetry metrics display
  - Glassmorphism styling
*/

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { LayoutDashboard, Activity, Thermometer, Zap, Shield, Gauge } from "lucide-react";

const telemetryMetrics = [
  { icon: Gauge, label: "Bandwidth Utilization", value: "98.7%", status: "optimal" },
  { icon: Activity, label: "Latency", value: "<1ms", status: "optimal" },
  { icon: Shield, label: "Tunnel Health", value: "256/256", status: "optimal" },
  { icon: Thermometer, label: "Temperature", value: "42°C", status: "normal" },
  { icon: Zap, label: "Power Draw", value: "45W", status: "efficient" },
  { icon: Activity, label: "TRNG Status", value: "Active", status: "optimal" },
];

export function ManagementSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <section id="management" className="py-24 relative overflow-hidden">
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
            UNIFIED CONTROL
          </span>
          <h2 className="font-mono text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Management & </span>
            <span className="text-primary text-glow-cyan">Telemetry</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            The CMS provides unified oversight of the Relay and all Clients. From a single dashboard, 
            administrators can configure devices, monitor tunnel states, and receive real-time telemetry.
          </p>
        </motion.div>
        
        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <div className="glass-card rounded-2xl p-6 md:p-8">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <LayoutDashboard className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-mono font-semibold text-foreground">System Dashboard</h3>
                  <p className="text-xs text-muted-foreground">Real-time monitoring</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs text-muted-foreground font-mono">All Systems Operational</span>
              </div>
            </div>
            
            {/* Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {telemetryMetrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="bg-background/50 rounded-xl p-4 text-center hover:bg-background/80 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <metric.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="font-mono text-xl font-bold text-primary mb-1">
                    {metric.value}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {metric.label}
                  </div>
                  <div className={`mt-2 text-xs font-mono px-2 py-0.5 rounded-full inline-block ${
                    metric.status === 'optimal' ? 'bg-green-500/10 text-green-400' :
                    metric.status === 'normal' ? 'bg-blue-500/10 text-blue-400' :
                    'bg-yellow-500/10 text-yellow-400'
                  }`}>
                    {metric.status}
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Features List */}
            <div className="mt-8 pt-6 border-t border-border/50">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  "Bandwidth utilization monitoring",
                  "Jitter & error rate tracking",
                  "Tunnel health status",
                  "Hardware-enforced policies"
                ].map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    className="flex items-center gap-2"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center"
        >
          <p className="text-muted-foreground mb-6">
            Each device reports bandwidth utilization, jitter, error counts, temperature, power draw, 
            TRNG health, and tunnel status. Hardware-enforced policy ensures bandwidth caps, tunnel limits, 
            and access rules are executed directly in FPGA logic.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
